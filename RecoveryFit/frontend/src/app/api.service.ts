import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '../environments/environment';
import {
  DashboardData,
  RecoveryInput,
  RecoveryRecord,
  Workout,
  WorkoutInput
} from './models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl;

  getDashboard(): Promise<DashboardData> {
    return firstValueFrom(this.http.get<DashboardData>(this.baseUrl + '/dashboard'));
  }

  getWorkouts(): Promise<Workout[]> {
    return firstValueFrom(this.http.get<Workout[]>(this.baseUrl + '/workouts'));
  }

  getWorkout(id: string): Promise<Workout> {
    return firstValueFrom(this.http.get<Workout>(this.baseUrl + '/workouts/' + encodeURIComponent(id)));
  }

  createWorkout(workout: WorkoutInput): Promise<Workout> {
    return firstValueFrom(this.http.post<Workout>(this.baseUrl + '/workouts', workout));
  }

  updateWorkout(id: string, workout: WorkoutInput): Promise<Workout> {
    return firstValueFrom(this.http.put<Workout>(
      this.baseUrl + '/workouts/' + encodeURIComponent(id),
      workout
    ));
  }

  deleteWorkout(id: string): Promise<void> {
    return firstValueFrom(this.http.delete<void>(
      this.baseUrl + '/workouts/' + encodeURIComponent(id)
    ));
  }

  getRecovery(): Promise<RecoveryRecord[]> {
    return firstValueFrom(this.http.get<RecoveryRecord[]>(this.baseUrl + '/recovery'));
  }

  getRecoveryRecord(id: string): Promise<RecoveryRecord> {
    return firstValueFrom(this.http.get<RecoveryRecord>(
      this.baseUrl + '/recovery/' + encodeURIComponent(id)
    ));
  }

  createRecovery(record: RecoveryInput): Promise<RecoveryRecord> {
    return firstValueFrom(this.http.post<RecoveryRecord>(this.baseUrl + '/recovery', record));
  }

  updateRecovery(id: string, record: RecoveryInput): Promise<RecoveryRecord> {
    return firstValueFrom(this.http.put<RecoveryRecord>(
      this.baseUrl + '/recovery/' + encodeURIComponent(id),
      record
    ));
  }

  deleteRecovery(id: string): Promise<void> {
    return firstValueFrom(this.http.delete<void>(
      this.baseUrl + '/recovery/' + encodeURIComponent(id)
    ));
  }
}
