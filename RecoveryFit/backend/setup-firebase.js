const { existsSync, readFileSync, readdirSync, statSync, writeFileSync } = require('node:fs');
const { homedir } = require('node:os');
const { join, resolve, sep } = require('node:path');

const projectId = 'recoveryfit-9096d';
const envFile = join(__dirname, '.env');
const keyName = /^(?:recoveryfit-9096d-firebase-adminsdk.+|service-account)(?:\.json)$/i;

function isRecoveryFitKey(path) {
  try {
    const key = JSON.parse(readFileSync(path, 'utf8').replace(/^\uFEFF/, ''));
    return key.type === 'service_account' &&
      key.project_id === projectId &&
      Boolean(key.client_email && key.private_key);
  } catch {
    return false;
  }
}

function findDownloadedKey() {
  const folders = [join(homedir(), 'Downloads'), join(homedir(), 'Documents')];
  const candidates = folders
    .filter(folder => existsSync(folder))
    .flatMap(folder => readdirSync(folder, { withFileTypes: true })
      .filter(file => file.isFile() && keyName.test(file.name))
      .map(file => {
        const path = join(folder, file.name);
        return { path, modified: statSync(path).mtimeMs };
      }));
  candidates.sort((a, b) => b.modified - a.modified);
  return candidates.find(file => isRecoveryFitKey(file.path))?.path;
}

const keyPath = process.argv[2] ? resolve(process.argv[2]) : findDownloadedKey();

if (!keyPath || !isRecoveryFitKey(keyPath)) {
  console.error('No RecoveryFit private key was found. Download the JSON from Firebase Project settings > Service accounts, then rerun this command.');
  console.error('If you saved it somewhere else, run: node setup-firebase.js "full path to the downloaded JSON"');
  process.exit(1);
}

const credentialPath = keyPath.split(sep).join('/');
if (/["\r\n]/.test(credentialPath)) {
  console.error('Move the key to a folder whose path has no quotes or line breaks, then rerun setup.');
  process.exit(1);
}

const currentEnv = existsSync(envFile) ? readFileSync(envFile, 'utf8') : '';
const lines = currentEnv.split(/\r?\n/).filter(line =>
  !/^\s*(?:export\s+)?(?:FIREBASE_PROJECT_ID|GOOGLE_APPLICATION_CREDENTIALS|FIREBASE_SERVICE_ACCOUNT_JSON)\s*=/.test(line)
);
const preservedEnv = lines.join('\n').trimEnd();
const firebaseEnv = [
  `FIREBASE_PROJECT_ID=${projectId}`,
  `GOOGLE_APPLICATION_CREDENTIALS="${credentialPath}"`
].join('\n');

writeFileSync(envFile, [preservedEnv, firebaseEnv].filter(Boolean).join('\n') + '\n', { mode: 0o600 });
console.log('RecoveryFit Firebase settings saved. Run npm start in the backend folder.');
