
var express = require('express');
var bodyParser = require('body-parser');

var app = express();

// Part 1 stores records in memory while the server is running.
// Records reset when the server restarts; persistent storage is outside this release.
var workouts = [];
var recoveryRecords = [];


// Escape user-entered values before inserting them into HTML responses.
function escapeHtml(value) {
    return String(value == null ? '' : value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// Check submitted workout values on the server before saving them.
function validWorkout(workout) {
    return Boolean(
        workout.exercise &&
        workout.muscleGroup &&
        Number.isInteger(Number(workout.sets)) && Number(workout.sets) > 0 &&
        Number.isInteger(Number(workout.repetitions)) && Number(workout.repetitions) > 0 &&
        Number.isFinite(Number(workout.weight)) && Number(workout.weight) >= 0 &&
        /^\d{4}-\d{2}-\d{2}$/.test(workout.date)
    );
}

// Check submitted recovery values on the server before saving them.
function validRecovery(record) {
    return (
        record.sleep !== '' &&
        Number.isFinite(Number(record.sleep)) &&
        Number(record.sleep) >= 0 && Number(record.sleep) <= 24 &&
        record.soreness !== '' &&
        Number.isInteger(Number(record.soreness)) &&
        Number(record.soreness) >= 1 && Number(record.soreness) <= 10 &&
        ['Ready', 'Moderate', 'Needs Rest'].includes(record.status)
    );
}

app.use(bodyParser.urlencoded({ extended: false }));

app.use(express.static('public'));

// Display saved workouts
app.get('/workouts', function(req, res) {

    var table = '';

    workouts.forEach(function(workout) {
        table += `
            <tr>
                <td>${escapeHtml(workout.exercise)}</td>
                <td>${escapeHtml(workout.muscleGroup)}</td>
                <td>${escapeHtml(workout.sets)}</td>
                <td>${escapeHtml(workout.repetitions)}</td>
                <td>${escapeHtml(workout.weight)} kg</td>
                <td>${escapeHtml(workout.date)}</td>
            </tr>
        `;
    });

    if (workouts.length === 0) {
        table = '<tr><td colspan="6">No workouts have been added yet.</td></tr>';
    }

    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Workout History | RecoveryFit</title>
            <style>
                body {
                    background: #111;
                    color: white;
                    font-family: Arial, sans-serif;
                    padding: 40px;
                }
                h1 { color: #F28C28; }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 25px;
                }
                th, td {
                    padding: 15px;
                    border: 1px solid #444;
                    text-align: left;
                }
                th {
                    background: #F28C28;
                    color: #111;
                }
                tr { background: #1c1c1c; }
                a {
                    display: inline-block;
                    margin-top: 25px;
                    color: #F28C28;
                    text-decoration: none;
                }
            </style>
        </head>
        <body>
            <h1>RecoveryFit - Workout History</h1>
            <p>Your saved workout records are displayed below.</p>
            <table>
                <tr>
                    <th>Exercise</th>
                    <th>Muscle Group</th>
                    <th>Sets</th>
                    <th>Repetitions</th>
                    <th>Weight</th>
                    <th>Date</th>
                </tr>
                ${table}
            </table>
            <a href="/">Back to Dashboard</a>
        </body>
        </html>
    `);
});

// Create a new workout
app.post('/workouts', function(req, res) {

    var workout = {
        exercise: req.body.exercise,
        muscleGroup: req.body.muscleGroup,
        sets: req.body.sets,
        repetitions: req.body.repetitions,
        weight: req.body.weight,
        date: req.body.date
    };

    if (!validWorkout(workout)) {
        return res.status(400).send('Please enter valid workout details. Use the Back button to correct the form.');
    }

    workouts.push(workout);

    console.log('New workout saved:');
    console.log(workout);

    res.redirect('/workouts');
});

// Display saved recovery records
app.get('/recovery', function(req, res) {

    var table = '';

    recoveryRecords.forEach(function(record) {
        table += `
            <tr>
                <td>${escapeHtml(record.sleep)} hours</td>
                <td>${escapeHtml(record.soreness)}/10</td>
                <td>${escapeHtml(record.status)}</td>
            </tr>
        `;
    });

    if (recoveryRecords.length === 0) {
        table = '<tr><td colspan="3">No recovery records have been added yet.</td></tr>';
    }

    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Recovery History | RecoveryFit</title>
            <style>
                body {
                    background: #111;
                    color: white;
                    font-family: Arial, sans-serif;
                    padding: 40px;
                }
                h1 { color: #F28C28; }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 25px;
                }
                th, td {
                    padding: 15px;
                    border: 1px solid #444;
                    text-align: left;
                }
                th {
                    background: #F28C28;
                    color: #111;
                }
                tr { background: #1c1c1c; }
                a {
                    display: inline-block;
                    margin-top: 25px;
                    color: #F28C28;
                    text-decoration: none;
                }
            </style>
        </head>
        <body>
            <h1>RecoveryFit - Recovery History</h1>
            <p>Your saved recovery records are displayed below.</p>
            <table>
                <tr>
                    <th>Sleep</th>
                    <th>Muscle Soreness</th>
                    <th>Recovery Status</th>
                </tr>
                ${table}
            </table>
            <a href="/">Back to Dashboard</a>
        </body>
        </html>
    `);
});

// Create a new recovery record
app.post('/recovery', function(req, res) {

    var record = {
        sleep: req.body.sleep,
        soreness: req.body.soreness,
        status: req.body.status
    };

    if (!validRecovery(record)) {
        return res.status(400).send('Please enter valid recovery details. Use the Back button to correct the form.');
    }

    recoveryRecords.push(record);

    console.log('New recovery record saved:');
    console.log(record);

    res.redirect('/recovery');
});


// Send dashboard information to the homepage
app.get('/dashboard-data', function(req, res) {

    var today = new Date();
    var startOfWeek = new Date(today);

    startOfWeek.setDate(today.getDate() - today.getDay());
    startOfWeek.setHours(0, 0, 0, 0);

    var weeklyWorkouts = workouts.filter(function(workout) {
        var workoutDate = new Date(workout.date + 'T00:00:00');
        return workoutDate >= startOfWeek && workoutDate <= today;
    });

    var latestRecovery = 'Not recorded';

    if (recoveryRecords.length > 0) {
        latestRecovery = recoveryRecords[recoveryRecords.length - 1].status;
    }

    res.json({
        totalWorkouts: workouts.length,
        recoveryStatus: latestRecovery,
        weeklyGoal: weeklyWorkouts.length,
        recentWorkouts: workouts.slice(-5).reverse()
    });
});

var port = process.env.PORT || 3000;

app.listen(port, function() {
    console.log('RecoveryFit running at port ' + port);
});
module.exports = app;
