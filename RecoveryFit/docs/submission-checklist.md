# RecoveryFit Project 2 - Submission Checklist

The team reports that the slide details are complete. Use this list for the remaining work, then check the slide deck one last time before submission.

## 1. Connect Firebase and the cloud database

- [ ] Create or choose the team Firebase project.
- [ ] Enable Email/Password sign-in in Firebase Authentication.
- [ ] Create the Cloud Firestore database.
- [ ] Copy the Firebase Web App settings into both Angular environment files.
- [ ] Deploy `firestore.rules`.
- [ ] Configure the backend with the project ID and a service identity that can use Firestore. Keep private keys out of the project folder and GitHub.
- [ ] Add the deployed front-end domain to Firebase Authentication's authorized domains.

## 2. Deploy and check the application

- [ ] Deploy the backend container to Cloud Run and set `FIREBASE_PROJECT_ID`.
- [ ] Make the API reachable by the front end. Its personal-data endpoints still require a valid Firebase ID token.
- [ ] Deploy the Angular container separately and set `BACKEND_URL` to the API service address.
- [ ] Check registration and login with a demo account.
- [ ] Check Login/Logout navigation, the dashboard, workout history, and recovery history.
- [ ] Check add, edit, and delete for both workout and recovery records.
- [ ] Sign out and back in to confirm the demo records remain saved.
- [ ] Fix any problems before recording the demo.

## 3. Update the Project 1 GitHub repository

- [ ] Add the Project 2 files to the same GitHub repository used for Project 1.
- [ ] Make sure every member contributes their own commits under their own account. Do not create commits on another member's behalf.
- [ ] Check the repository for service-account files, real passwords, or other private settings before pushing.
- [ ] Review the external-code table in the README against the team's full repository and commit history. Cite any copied code as the brief requires.

## 4. Record the demo and code explanation

- [ ] Use `docs/video-script.md` as the speaking script.
- [ ] Make sure all three members explain their own contribution and code/configuration.
- [ ] Record the deployed app so the cloud features can be shown.
- [ ] Keep the video under 30 minutes; the script is planned for about 14-16 minutes.
- [ ] Check the audio, screen readability, and video link permissions.
- [ ] Submit the video link in the required place.

## 5. Finish the individual peer evaluation

- [ ] Each member submits their own peer evaluation. The brief says the project submission will not be accepted without it.

## 6. Final package review

- [ ] Confirm the three slides have the team name, logo, full names, student IDs, current photos, and confirmed Project 2 contributions.
- [ ] Confirm the README explains setup and cloud deployment.
- [ ] Confirm the app is deployed and the video link opens for the instructor.
- [ ] Submit everything before **December 7, 2026 at 11:59 PM EST**.

## Items that need the team's accounts or participation

Firebase credentials and Cloud Run access are not in the source files, so a team member with access to the project must connect and deploy the cloud services. GitHub commits must come from the individual members. The team must record the video together, and peer evaluations are individual submissions.

