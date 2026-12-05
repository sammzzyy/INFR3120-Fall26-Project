const MUSCLE_GROUPS = new Set([
  'Chest',
  'Back',
  'Shoulders',
  'Arms',
  'Legs',
  'Core',
  'Full body'
]);

const RECOVERY_STATUSES = new Set(['Ready', 'Moderate', 'Needs Rest']);

function isValidDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const parsed = new Date(value + 'T00:00:00.000Z');
  return !Number.isNaN(parsed.getTime()) &&
    parsed.toISOString().slice(0, 10) === value;
}

// Normalize and validate workout fields on the server before writing to Firestore.
function validateWorkout(input) {
  const workout = {
    exercise: typeof input.exercise === 'string' ? input.exercise.trim() : '',
    muscleGroup: typeof input.muscleGroup === 'string'
      ? input.muscleGroup.trim()
      : '',
    sets: Number(input.sets),
    repetitions: Number(input.repetitions),
    weight: Number(input.weight),
    date: typeof input.date === 'string' ? input.date : ''
  };

  if (!workout.exercise || workout.exercise.length > 80) {
    return { error: 'Enter an exercise name between 1 and 80 characters.' };
  }
  if (!MUSCLE_GROUPS.has(workout.muscleGroup)) {
    return { error: 'Choose a valid muscle group.' };
  }
  if (!Number.isInteger(workout.sets) || workout.sets < 1 || workout.sets > 100) {
    return { error: 'Sets must be a whole number from 1 to 100.' };
  }
  if (!Number.isInteger(workout.repetitions) ||
      workout.repetitions < 1 || workout.repetitions > 500) {
    return { error: 'Repetitions must be a whole number from 1 to 500.' };
  }
  if (!Number.isFinite(workout.weight) || workout.weight < 0 || workout.weight > 1000) {
    return { error: 'Weight must be between 0 and 1000 kg.' };
  }
  if (!isValidDate(workout.date)) {
    return { error: 'Enter a valid workout date.' };
  }

  return { value: workout };
}

// Normalize and validate recovery fields on the server before writing to Firestore.
function validateRecovery(input) {
  const recovery = {
    sleep: Number(input.sleep),
    soreness: Number(input.soreness),
    status: typeof input.status === 'string' ? input.status : '',
    date: typeof input.date === 'string' ? input.date : ''
  };

  if (!Number.isFinite(recovery.sleep) || recovery.sleep < 0 || recovery.sleep > 24) {
    return { error: 'Sleep must be between 0 and 24 hours.' };
  }
  if (!Number.isInteger(recovery.soreness) ||
      recovery.soreness < 1 || recovery.soreness > 10) {
    return { error: 'Soreness must be a whole number from 1 to 10.' };
  }
  if (!RECOVERY_STATUSES.has(recovery.status)) {
    return { error: 'Choose a valid recovery status.' };
  }
  if (!isValidDate(recovery.date)) {
    return { error: 'Enter a valid recovery date.' };
  }

  return { value: recovery };
}

module.exports = {
  isValidDate,
  validateRecovery,
  validateWorkout
};
