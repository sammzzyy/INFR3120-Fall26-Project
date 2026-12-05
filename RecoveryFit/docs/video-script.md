# RecoveryFit Project 2 - Video Script

This script follows the proposed roles in the README and is designed for a video of about 14-16 minutes, under the brief's 30-minute limit. Bracketed notes are directions; do not read them aloud. Each member should change any line that does not accurately describe their own work.

## Before recording

- Use the deployed version of the app after Firebase and Firestore are connected.
- Create a demo account and sample records before recording. Use demo data, not personal information.
- Make sure the dashboard has something to show.
- Check that the latest three-slide deck contains the team details and photos.
- Close or hide service-account files, private keys, and account passwords.
- Make the browser and code text large enough to read. Check the microphone and screen recording before the full take.
- Make sure the shared video link will open for the instructor.

## 0:00-0:45 - Introduction (Samuel, slide 1)

[Show slide 1.]

"Hi, we are [team name]. I'm Samuel Atuhiire, and I'm presenting with Mustafa Omar and Naymath Syed. This is RecoveryFit, our workout and recovery tracker. We started the project in Project 1 and expanded it for Project 2 with account sign-in, cloud storage, workout and recovery record management, and a dashboard. We will show the app first, then explain how our code and cloud data work."

## 0:45-2:30 - Register, sign in, and sign out (Samuel)

[Open the deployed app while signed out.]

"Here is the app before sign-in. The navigation shows Login. I'll register a demo account now."

[Open Register. Enter a demo name, email, and password without displaying or reading out the password. Submit.]

"After registration, the app opens the signed-in area, and the navigation now shows Logout. Firebase Authentication handles the account password. RecoveryFit saves the profile separately in Firestore."

[Click Logout.]

"After signing out, the navigation goes back to Login. I'll sign in again with the demo account."

[Sign in.]

"This shows that the account can log in again and reach its saved information."

## 2:30-5:00 - Workout records (Naymath)

[Open workout history.]

"Now I'll show the workout tracker. This page lists the workouts saved to this account. I'll add a workout with an exercise, muscle group, sets, repetitions, weight, and date."

[Add a sample workout and save it. Show it in history.]

"The new record appears in the history. I'll edit it to change one value."

[Edit the record and save.]

"That change is saved. I'll remove this demo record now."

[Delete the demo record and confirm if the app asks.]

"Workout records can be added, viewed, edited, and deleted. The form checks the entries before saving, and the API validates them again."

## 5:00-7:30 - Recovery records (Naymath)

[Open recovery history.]

"The recovery tracker records sleep, soreness, a recovery status, and a date. I'll add a sample check-in."

[Add and save a check-in.]

"It now appears in the recovery history. I'll edit the status, save it, and then remove this demo entry."

[Edit, save, then delete the demo entry.]

"The same add, view, edit, and delete actions are available for recovery records."

## 7:30-8:30 - Dashboard (Samuel)

[Open the dashboard.]

"The dashboard summarizes this account's activity. It shows the total number of workouts, workouts this week, the latest recovery status, and recent workouts. The links take us to workout history and the recovery tracker."

## 8:30-9:15 - Cloud data and account protection (Mustafa)

[Show a signed-in account's saved data in the deployed app. If showing the Firebase console, do not show credentials.]

"The app sends a Firebase ID token with requests to the API. The API verifies that token before reading or changing a user's records. It uses the UID from the verified token to choose the Firestore collections, so it doesn't trust an owner ID sent from the browser. The Firestore rules block direct browser access, and the API uses the Firebase Admin SDK on the server."

[Optional: sign out and back in, then show that saved demo records remain.]

"The records remain in the cloud after signing out and back in. We keep service credentials outside the source code and do not include private keys in the presentation."

## 9:15-10:35 - Samuel's code contribution

[Show slide 2, then open the Angular auth and dashboard files in VS Code.]

"My Project 2 role focused on the Angular interface and account experience. The authentication service connects the login and registration screens to Firebase Authentication. The route guard waits for Firebase to restore the signed-in session before opening protected pages. The app header switches between Login and Logout, and the dashboard shows a summary of the user's activity. The main files I can explain are in `frontend/src/app/auth/`, `frontend/src/app/app.component.html`, and `frontend/src/app/dashboard/`."

## 10:35-11:55 - Mustafa's code contribution

[Show the API and Firebase connection files in VS Code.]

"My Project 2 role focused on the API and cloud data. The server defines the account, workout, and recovery endpoints. The authentication middleware verifies the Firebase ID token, and the Firestore paths are selected using the verified user's UID. The Firebase Admin connection is in `backend/src/firebase.js`; the API routes are in `backend/src/server.js`. The Firestore rules are in `firestore.rules`. I can explain how these pieces work together to keep each account's records separate."

## 11:55-13:15 - Naymath's code contribution

[Show the workout and recovery pages and the validation file in VS Code.]

"My Project 2 role focused on the workout and recovery features. The Angular pages include the forms and history views for creating, editing, and deleting records. The server checks the values again in `backend/src/validation.js` before saving them. The main front-end files are in `frontend/src/app/workouts/` and `frontend/src/app/recovery/`. I can explain the fields, the validation, and how each page uses the API."

## 13:15-13:45 - Closing (all members, slide 3)

[Show slide 3 with the current team photo and confirmed roles.]

"That was our RecoveryFit Project 2 demonstration. We showed account registration and sign-in, the dashboard, workout and recovery records, and how the API saves each user's data securely in the cloud. Thank you for watching."

## Last recording check

- Every member speaks and explains code or configuration they understand.
- The demo covers all app pages and the add, view, edit, and delete actions.
- The video is clear, readable, accessible by link, and shorter than 30 minutes.
- The final video link is ready to share with the instructor.

