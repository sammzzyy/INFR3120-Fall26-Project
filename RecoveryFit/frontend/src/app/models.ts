export interface WorkoutInput {
  exercise: string;
  muscleGroup: string;
  sets: number;
  repetitions: number;
  weight: number;
  date: string;
}

export interface Workout extends WorkoutInput {
  id: string;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface RecoveryInput {
  sleep: number;
  soreness: number;
  status: string;
  date: string;
}

export interface RecoveryRecord extends RecoveryInput {
  id: string;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface DashboardData {
  totalWorkouts: number;
  recoveryStatus: string;
  weeklyWorkouts: number;
  weeklyTarget: number;
  recentWorkouts: Workout[];
}
