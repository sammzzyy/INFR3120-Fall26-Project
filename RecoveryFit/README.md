# RecoveryFit - Project 2

RecoveryFit is a workout and recovery tracking app that our group started working on in Project 1. For Project 2, we added new features like user accounts, Firebase, a dashboard, and the ability to edit and delete saved records.

The original Project 1 version is saved in `part1-release/`. The updated version is in the `frontend/` and `backend/` folders.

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

For local development, open **Project settings > Service accounts** for RecoveryFit. If the previous key file is missing, use **Generate new private key** and save the JSON in Downloads under its original name. Keep the JSON outside this project folder. For Cloud Run, use an attached service account through Application Default Credentials.

## Running the app locally

You will need Node.js version 22.22.3 or newer. Open the extracted `RecoveryFit` folder in VS Code. Run these commands from that folder:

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
npm install
npm start
```

After both are running, open the app here:

[http://localhost:4200](http://localhost:4200)

The Angular app runs on port 4200 and sends API requests to the backend on port 8080.

## Deploying the app

For Project 2, the app is designed to use Firebase for cloud storage and Google Cloud Run for deployment. The front end and backend can be deployed separately. Dockerfiles for both are included in the project.

The main steps are:

1. Set up Firebase Authentication and Firestore.
2. Deploy the `backend/` folder as a Cloud Run service. Add the Firebase project ID and give the service access to Firestore.
3. Deploy the `frontend/` folder as a separate Cloud Run service and set `BACKEND_URL` to the backend service address.
4. Add the front-end domain to Firebase Authentication's authorized domains.
5. Check that `frontend/src/environments/firebase-web-config.ts` points to the Firebase project you are deploying.

Verify the Firebase services and configure both Cloud Run services before deploying.

## Team contributions

Here is how we have divided the work for Project 2 based on our contributions so far.

| Team member     | Contribution                                                                                                               |
| --------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Samuel Atuhiire | Worked on the Angular interface, login and registration pages, navigation, dashboard, and front-end integration.           |
| Mustafa Omar    | Worked on the backend, Express API, Firebase Admin setup, user authentication checks, Firestore records, and cloud setup.  |
| Naymath Syed    | Worked on the workout and recovery features, forms, record history, editing and deleting records, validation, and styling. |

These contributions should be reviewed and updated if anything changes before submission.

## Before submitting

The Project 2 deadline is **December 7, 2026 at 11:59 PM EST**.

Before submitting, we still need to make sure everything is ready:

- Review the finished three-slide presentation. The team reports that the team name, logo, full names, student IDs, photos, and contributions have been added.
- Record a video showing how the app works and explaining the code. Everyone in the group needs to speak, and the video cannot be longer than 30 minutes.
- Use `docs/video-script.md` for the full speaking script and `docs/submission-checklist.md` to track the remaining steps.
- Make sure all Project 2 work is uploaded to the same GitHub repository used for Project 1.
- Make sure each group member has their own commits.
- Complete the peer evaluation individually. It is required for the project submission.
- Go through the code together so everyone understands the parts they are presenting.

## External code and references

The assignment allows up to 20% externally copied code. Any copied code needs to include its source and author, and copied sections should have comments. Code from course lectures does not count toward this limit.

We should review the repository and commit history before submitting and list any externally copied code below.

These are the official websites we used for some of the setup information:

- [Angular version compatibility](https://angular.dev/reference/versions)
- [Firebase web app setup](https://firebase.google.com/docs/web/setup)
- [Firebase email and password sign-in](https://firebase.google.com/docs/auth/web/password-auth)
- [Firebase Admin SDK setup](https://firebase.google.com/docs/admin/setup)
- [Firestore security rules](https://firebase.google.com/docs/firestore/security/rules-conditions)

## Current status

The front end and backend are prepared. Firebase and the cloud services still need to be connected. The team reports that the slide details are complete; review the final saved deck before submitting.
