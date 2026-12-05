import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { environment } from '../environments/environment';

// Firebase Authentication creates accounts and supplies the ID tokens used by the API.
const firebaseApp = getApps().length
  ? getApp()
  : initializeApp(environment.firebase);

export const firebaseAuth = getAuth(firebaseApp);
