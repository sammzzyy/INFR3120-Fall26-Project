# RecoveryFit

**INFR3120 – Project Part 1: First Release**

RecoveryFit is a workout and recovery tracking web application. It allows users to record workout sessions, record basic recovery information, and review their recent activity from a dashboard.

## Project description

RecoveryFit helps users keep track of their workout sessions and monitor basic recovery information in one place. Users can record exercise details such as the exercise name, muscle group, number of sets and repetitions, weight used, and workout date. The application provides a straightforward way to enter and review workout records so users can keep a consistent history of their training activity.

The application also includes a recovery tracker where users can record their hours of sleep, muscle soreness level, and general recovery status. Its landing page provides a dashboard with the total number of recorded workouts, the latest recovery status, the number of workouts recorded during the current week, and a table of recent workout records. Users can also open separate pages to view their full workout and recovery histories.

## Part 1 features

- Landing page with the RecoveryFit name and team logo
- Hero link that takes the user to the workout creation form
- Workout creation form
- Recovery record creation form
- Dashboard summary
- Recent workouts table on the landing page
- Separate workout and recovery history tables
- Responsive layout for smaller screens
- Server-side validation of submitted form values
- Escaping of user-entered values before displaying them in history pages

## Technologies used

- HTML5 for page structure and forms
- CSS for page styling and responsive layout
- JavaScript for browser interaction and dashboard updates
- Node.js for server-side JavaScript
- Express.js for routes and HTTP responses
- body-parser for processing URL-encoded form submissions

## Project structure

```text
RecoveryFit/
├── app.js
├── package.json
├── package-lock.json
├── README.md
├── RecoveryFit Project Idea and Group Contributions.docx
└── public/
    ├── index.html
    └── logo.png
```

## Run locally

1. Install Node.js.
2. Open a terminal in the `RecoveryFit` folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the server:

   ```bash
   npm start
   ```

5. Open `http://localhost:3000` in a browser.

The application uses the `PORT` environment variable when the hosting platform provides one. Otherwise, it listens on port `3000`.

## Data storage limitation

This is the first project release. Workout and recovery records are held in application memory while the server is running. They are cleared when the server restarts. The current release does not claim permanent database storage.

## Team members

- Samuel Atuhiire
- Mustafa Omar
- Naymath Syed

The Word document in this repository contains the project idea and the group's Part 1 responsibility summary. The group must ensure the contribution table accurately reflects the work completed by each member. Each member must also make their own identifiable GitHub commits.

## Code sources and external material

The project is intended to use the concepts covered in the supplied INFR3120 course materials. The application uses Express and body-parser as software dependencies. No external API integration is included.

If the team has incorporated any code from an external source, that source and its author must be identified here, and the code must be explained with comments as required by the project instructions. Do not claim that external code is absent unless all group members have checked the complete project history and source files.
