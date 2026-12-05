const {
  applicationDefault,
  cert,
  getApps,
  initializeApp
} = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');
const { FieldValue, getFirestore } = require('firebase-admin/firestore');

// Read credentials from the hosting environment or through Application Default Credentials.
function createFirebaseApp() {
  if (getApps().length > 0) {
    return getApps()[0];
  }

  const projectId =
    process.env.FIREBASE_PROJECT_ID ||
    process.env.GCLOUD_PROJECT ||
    process.env.GCP_PROJECT;

  if (process.env.FIREBASE_SERVICE_ACCOUNT_JSON) {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_JSON);
    return initializeApp({
      credential: cert(serviceAccount),
      projectId: projectId || serviceAccount.project_id
    });
  }

  return initializeApp({
    credential: applicationDefault(),
    projectId
  });
}

const firebaseApp = createFirebaseApp();

module.exports = {
  adminAuth: getAuth(firebaseApp),
  db: getFirestore(firebaseApp),
  FieldValue
};
