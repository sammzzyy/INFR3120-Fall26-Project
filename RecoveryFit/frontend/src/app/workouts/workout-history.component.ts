import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../api.service';
import { readableApiError } from '../api-error';
import { Workout } from '../models';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './workout-history.component.html'
})
export class WorkoutHistoryComponent implements OnInit {
  private readonly changeDetector = inject(ChangeDetectorRef);
  private readonly api = inject(ApiService);

  workouts: Workout[] = [];
  loading = true;
  error = '';

  async ngOnInit(): Promise<void> {
    await this.loadWorkouts();
  }

  async deleteWorkout(workout: Workout): Promise<void> {
    const confirmed = window.confirm('Delete the ' + workout.exercise + ' workout?');
    if (!confirmed) {
      return;
    }

    this.error = '';
    try {
      await this.api.deleteWorkout(workout.id);
      this.workouts = this.workouts.filter((item) => item.id !== workout.id);
    } catch (error: unknown) {
      this.error = readableApiError(error, 'The workout could not be deleted. Please try again.');
    } finally {
      this.changeDetector.markForCheck();
    }
  }

  private async loadWorkouts(): Promise<void> {
    this.loading = true;
    this.error = '';
    try {
      this.workouts = await this.api.getWorkouts();
    } catch (error: unknown) {
      this.error = readableApiError(error, 'Your workout history could not be loaded.');
    } finally {
      this.loading = false;
      this.changeDetector.markForCheck();
    }
  }
}
