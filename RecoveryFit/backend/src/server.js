const express = require('express');
const { adminAuth, db, FieldValue } = require('./firebase');
const { validateRecovery, validateWorkout } = require('./validation');

const app = express();

app.disable('x-powered-by');
app.use(express.json({ limit: '20kb' }));

// Add basic browser security headers to every response.
app.use(function securityHeaders(req, res, next) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'DENY');
  next();
});

// Let the hosted frontend call the API from its own origin.
const frontendOrigin = process.env.FRONTEND_ORIGIN || 'https://recoveryfit-frontend.onrender.com';

app.use('/api', function allowFrontendOrigin(req, res, next) {
  res.vary('Origin');
  if (req.get('Origin') !== frontendOrigin) {
    return next();
  }

  res.setHeader('Access-Control-Allow-Origin', frontendOrigin);
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type');
    return res.sendStatus(204);
  }

  return next();
});

function userCollection(uid, name) {
  return db.collection('users').doc(uid).collection(name);
}

function asIsoDate(value) {
  if (!value || typeof value.toDate !== 'function') {
    return value || null;
  }
  return value.toDate().toISOString();
}

function recordFromSnapshot(snapshot) {
  const data = snapshot.data();
  return {
    id: snapshot.id,
    ...data,
    createdAt: asIsoDate(data.createdAt),
    updatedAt: asIsoDate(data.updatedAt)
  };
}

function safeDocumentId(value) {
  return typeof value === 'string' && /^[A-Za-z0-9_-]{1,150}$/.test(value);
}

// Verify each API request with Firebase Auth before any personal data is read or changed.
async function requireUser(req, res, next) {
  const authorization = req.get('authorization') || '';
  const token = authorization.startsWith('Bearer ')
    ? authorization.slice(7)
    : '';

  if (!token) {
    return res.status(401).json({ message: 'Please sign in to continue.' });
  }

  try {
    const decoded = await adminAuth.verifyIdToken(token);
    req.user = {
      uid: decoded.uid,
      email: decoded.email || '',
      name: decoded.name || ''
    };
    return next();
  } catch (error) {
    return res.status(401).json({ message: 'Your session is invalid. Please sign in again.' });
  }
}

function requireDocumentId(req, res, next) {
  if (!safeDocumentId(req.params.id)) {
    return res.status(400).json({ message: 'The record ID is not valid.' });
  }
  return next();
}

function handleDatabaseError(res, error) {
  console.error('RecoveryFit database request failed:', error.message);
  return res.status(500).json({
    message: 'The request could not be completed. Please try again.'
  });
}

function getRecord(collection, notFoundMessage) {
  return async function readRecord(req, res) {
    try {
      const snapshot = await userCollection(req.user.uid, collection).doc(req.params.id).get();
      if (!snapshot.exists) {
        return res.status(404).json({ message: notFoundMessage });
      }
      return res.json(recordFromSnapshot(snapshot));
    } catch (error) {
      return handleDatabaseError(res, error);
    }
  };
}

app.get('/api/health', function health(req, res) {
  res.json({ status: 'ok', service: 'RecoveryFit API' });
});

// Save the authenticated account profile in Firestore. Passwords remain in Firebase
// Authentication and are never copied into the application database.
app.post('/api/auth/profile', requireUser, async function saveProfile(req, res) {
  try {
    const profileRef = db.collection('users').doc(req.user.uid);
    const profileSnapshot = await profileRef.get();
    const displayName = typeof req.body.displayName === 'string'
      ? req.body.displayName.trim().slice(0, 80)
      : req.user.name;
    const profile = {
      uid: req.user.uid,
      email: req.user.email,
      updatedAt: FieldValue.serverTimestamp()
    };

    if (displayName) {
      profile.displayName = displayName;
    }
    if (!profileSnapshot.exists) {
      profile.createdAt = FieldValue.serverTimestamp();
    }

    await profileRef.set(profile, { merge: true });
    const savedProfile = await profileRef.get();
    return res.status(profileSnapshot.exists ? 200 : 201)
      .json(recordFromSnapshot(savedProfile));
  } catch (error) {
    return handleDatabaseError(res, error);
  }
});

// Return the account's own dashboard totals and latest records.
app.get('/api/dashboard', requireUser, async function getDashboard(req, res) {
  try {
    const [workoutSnapshot, recoverySnapshot] = await Promise.all([
      userCollection(req.user.uid, 'workouts').get(),
      userCollection(req.user.uid, 'recoveryRecords').get()
    ]);

    const workouts = workoutSnapshot.docs.map(recordFromSnapshot)
      .sort(function newestWorkout(first, second) {
        return second.date.localeCompare(first.date) ||
          String(second.createdAt).localeCompare(String(first.createdAt));
      });
    const recoveries = recoverySnapshot.docs.map(recordFromSnapshot)
      .sort(function newestRecovery(first, second) {
        return second.date.localeCompare(first.date) ||
          String(second.createdAt).localeCompare(String(first.createdAt));
      });

    const today = new Date();
    const startOfWeek = new Date(today);
    startOfWeek.setUTCHours(0, 0, 0, 0);
    startOfWeek.setUTCDate(startOfWeek.getUTCDate() - startOfWeek.getUTCDay());
    const weeklyWorkouts = workouts.filter(function thisWeek(workout) {
      const workoutDate = new Date(workout.date + 'T00:00:00.000Z');
      return workoutDate >= startOfWeek && workoutDate <= today;
    });

    return res.json({
      totalWorkouts: workouts.length,
      recoveryStatus: recoveries.length ? recoveries[0].status : 'Not recorded',
      weeklyWorkouts: weeklyWorkouts.length,
      weeklyTarget: 4,
      recentWorkouts: workouts.slice(0, 5)
    });
  } catch (error) {
    return handleDatabaseError(res, error);
  }
});

// List, create, update, and delete workout records under the signed-in user's account.
app.get('/api/workouts', requireUser, async function listWorkouts(req, res) {
  try {
    const snapshot = await userCollection(req.user.uid, 'workouts').get();
    const workouts = snapshot.docs.map(recordFromSnapshot)
      .sort(function newestFirst(first, second) {
        return second.date.localeCompare(first.date) ||
          String(second.createdAt).localeCompare(String(first.createdAt));
      });
    return res.json(workouts);
  } catch (error) {
    return handleDatabaseError(res, error);
  }
});

app.post('/api/workouts', requireUser, async function createWorkout(req, res) {
  const result = validateWorkout(req.body || {});
  if (result.error) {
    return res.status(400).json({ message: result.error });
  }

  try {
    const now = FieldValue.serverTimestamp();
    const saved = await userCollection(req.user.uid, 'workouts').add({
      ...result.value,
      createdAt: now,
      updatedAt: now
    });
    const snapshot = await saved.get();
    return res.status(201).json(recordFromSnapshot(snapshot));
  } catch (error) {
    return handleDatabaseError(res, error);
  }
});

app.get('/api/workouts/:id', requireUser, requireDocumentId,
  getRecord('workouts', 'Workout record not found.'));

app.put('/api/workouts/:id', requireUser, requireDocumentId, async function updateWorkout(req, res) {
  const result = validateWorkout(req.body || {});
  if (result.error) {
    return res.status(400).json({ message: result.error });
  }

  try {
    const reference = userCollection(req.user.uid, 'workouts').doc(req.params.id);
    const existing = await reference.get();
    if (!existing.exists) {
      return res.status(404).json({ message: 'Workout record not found.' });
    }

    await reference.set({
      ...result.value,
      updatedAt: FieldValue.serverTimestamp()
    }, { merge: true });
    return res.json(recordFromSnapshot(await reference.get()));
  } catch (error) {
    return handleDatabaseError(res, error);
  }
});

app.delete('/api/workouts/:id', requireUser, requireDocumentId, async function deleteWorkout(req, res) {
  try {
    const reference = userCollection(req.user.uid, 'workouts').doc(req.params.id);
    const existing = await reference.get();
    if (!existing.exists) {
      return res.status(404).json({ message: 'Workout record not found.' });
    }
    await reference.delete();
    return res.status(204).send();
  } catch (error) {
    return handleDatabaseError(res, error);
  }
});

// Keep recovery records private to the signed-in user and provide full CRUD actions.
app.get('/api/recovery', requireUser, async function listRecovery(req, res) {
  try {
    const snapshot = await userCollection(req.user.uid, 'recoveryRecords').get();
    const recoveries = snapshot.docs.map(recordFromSnapshot)
      .sort(function newestFirst(first, second) {
        return second.date.localeCompare(first.date) ||
          String(second.createdAt).localeCompare(String(first.createdAt));
      });
    return res.json(recoveries);
  } catch (error) {
    return handleDatabaseError(res, error);
  }
});

app.post('/api/recovery', requireUser, async function createRecovery(req, res) {
  const result = validateRecovery(req.body || {});
  if (result.error) {
    return res.status(400).json({ message: result.error });
  }

  try {
    const now = FieldValue.serverTimestamp();
    const saved = await userCollection(req.user.uid, 'recoveryRecords').add({
      ...result.value,
      createdAt: now,
      updatedAt: now
    });
    return res.status(201).json(recordFromSnapshot(await saved.get()));
  } catch (error) {
    return handleDatabaseError(res, error);
  }
});

app.get('/api/recovery/:id', requireUser, requireDocumentId,
  getRecord('recoveryRecords', 'Recovery record not found.'));

app.put('/api/recovery/:id', requireUser, requireDocumentId, async function updateRecovery(req, res) {
  const result = validateRecovery(req.body || {});
  if (result.error) {
    return res.status(400).json({ message: result.error });
  }

  try {
    const reference = userCollection(req.user.uid, 'recoveryRecords').doc(req.params.id);
    const existing = await reference.get();
    if (!existing.exists) {
      return res.status(404).json({ message: 'Recovery record not found.' });
    }

    await reference.set({
      ...result.value,
      updatedAt: FieldValue.serverTimestamp()
    }, { merge: true });
    return res.json(recordFromSnapshot(await reference.get()));
  } catch (error) {
    return handleDatabaseError(res, error);
  }
});

app.delete('/api/recovery/:id', requireUser, requireDocumentId, async function deleteRecovery(req, res) {
  try {
    const reference = userCollection(req.user.uid, 'recoveryRecords').doc(req.params.id);
    const existing = await reference.get();
    if (!existing.exists) {
      return res.status(404).json({ message: 'Recovery record not found.' });
    }
    await reference.delete();
    return res.status(204).send();
  } catch (error) {
    return handleDatabaseError(res, error);
  }
});

app.use('/api', function missingApiRoute(req, res) {
  res.status(404).json({ message: 'The requested API page was not found.' });
});

app.use(function handleUnexpectedError(error, req, res, next) {
  console.error('Unexpected RecoveryFit API error:', error);
  if (res.headersSent) {
    return next(error);
  }
  return res.status(500).json({ message: 'Something went wrong. Please try again.' });
});

const port = process.env.PORT || 8080;
app.listen(port, function serverStarted() {
  console.log('RecoveryFit API listening on port ' + port);
});
