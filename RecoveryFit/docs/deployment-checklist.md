# RecoveryFit Deployment Checklist

- [ ] Open the [Render frontend](https://recoveryfit-frontend.onrender.com).
- [ ] Confirm the [API health endpoint](https://recoveryfit-backend.onrender.com/api/health) reports `status: ok`.
- [ ] Confirm the deployed frontend hostname is an authorized domain in Firebase Authentication.
- [ ] Verify registration, sign-in, and sign-out with a demo account.
- [ ] Follow the [demo walkthrough](demo-walkthrough.md) to check the dashboard, workout history, and recovery history.
- [ ] Confirm a signed-out request to the dashboard API returns HTTP 401.
