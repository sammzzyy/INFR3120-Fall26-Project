const {
  applicationDefault,
  cert,
  getApps,
  initializeApp
} = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');
const { FieldValue, getFirestore } = require('firebase-admin/firestore');

// Use a private service account file locally and the attached Cloud Run service
// identity in production. A service-account key is never stored in this project.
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
