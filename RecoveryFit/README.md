# RecoveryFit - Project 2

RecoveryFit is a workout and recovery tracking app that our group started working on in Project 1. For Project 2, we added new features like user accounts, Firebase, a dashboard, and the ability to edit and delete saved records.

The original Project 1 version is at the [repository root](../README.md). The updated version is in the `frontend/` and `backend/` folders.

[Open RecoveryFit](https://recoveryfit-frontend.onrender.com)

## What the app can do

- Create an account and log in using an email and password.
- Add workouts and recovery check-ins.
- View, edit, and delete saved records.
- Check workout totals and recent activity on the dashboard.
- Keep each user's information separate and private.

When a user is logged out, they will see the Login option. After signing in, they will see the Logout option instead.

## How it works

1. The Angular front end handles registration and login using Firebase Authentication.
2. After logging in, the app sends a Firebase ID token when making requests to the backend.
3. The Express API checks the token before accessing the user's Firestore records.
4. Users must be logged in to add, edit, or delete their records.

Passwords are handled by Firebase Authentication and are not stored in Firestore.

## Setting up Firebase

The frontend uses the registered RecoveryFit-Web app in Firebase project `recoveryfit-9096d`. Its browser configuration is in `frontend/src/environments/firebase-web-config.ts` and applies to both local and production builds.

In the Firebase console, confirm Email/Password is enabled under Authentication and the default Cloud Firestore database exists. Use the rules in `firestore.rules` for client access. The backend verifies each user's ID token before reading or writing their records.

For local development, download a service account key from **Project settings → Service accounts** in Firebase and keep the JSON outside the repository.

## Running the app locally

You will need Node.js version 22.22.3 or newer. Open the `RecoveryFit` folder in VS Code. Run these commands from that folder:

```powershell
cd backend
node setup-firebase.js
npm ci
```

Setup looks for a matching key in Downloads or Documents and writes the credential path to `backend/.env`. If your key is somewhere else, run `node setup-firebase.js "C:/path/to/your-key.json"` from the backend folder.

Once that is done, start the backend:

```powershell
npm start
```

Open another terminal in VS Code and install the front-end packages:

```powershell
cd frontend
npm ci
npm start
```

After both are running, open the app here:

[http://localhost:4200](http://localhost:4200)

The Angular app runs on port 4200 and sends API requests to the backend on port 8080.

## Deployment

The Angular frontend and Express API run as separate Render services. The production frontend uses the RecoveryFit API. The [API health endpoint](https://recoveryfit-backend.onrender.com/api/health) reports whether the backend is responding. Firebase Authentication handles sign-in, and Cloud Firestore stores workout and recovery records.

## Team contributions

| Team member     | Contribution                                                                                                               |
| --------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Samuel Atuhiire | Worked on the Angular interface, login and registration pages, navigation, dashboard, and front-end integration.           |
| Mustafa Omar    | Worked on the backend, Express API, Firebase Admin setup, user authentication checks, Firestore records, and cloud setup.  |
| Naymath Syed    | Worked on the workout and recovery features, forms, record history, editing and deleting records, validation, and styling. |

## References

- [Angular version compatibility](https://angular.dev/reference/versions)
- [Firebase web app setup](https://firebase.google.com/docs/web/setup)
- [Firebase email and password sign-in](https://firebase.google.com/docs/auth/web/password-auth)
- [Firebase Admin SDK setup](https://firebase.google.com/docs/admin/setup)
- [Firestore security rules](https://firebase.google.com/docs/firestore/security/rules-conditions)
