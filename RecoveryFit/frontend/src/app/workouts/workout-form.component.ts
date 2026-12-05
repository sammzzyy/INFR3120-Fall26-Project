import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ApiService } from '../api.service';
import { localDateInput, readableApiError } from '../api-error';
import { WorkoutInput } from '../models';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './workout-form.component.html'
})
export class WorkoutFormComponent implements OnInit {
  private readonly changeDetector = inject(ChangeDetectorRef);
  private readonly api = inject(ApiService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly muscleGroups = ['Chest', 'Back', 'Shoulders', 'Arms', 'Legs', 'Core', 'Full body'];
  readonly recordId = this.route.snapshot.paramMap.get('id');
  workout: WorkoutInput = {
    exercise: '',
    muscleGroup: '',
    sets: 3,
    repetitions: 10,
    weight: 0,
    date: localDateInput()
  };
  loading = Boolean(this.recordId);
  busy = false;
  error = '';

  get isEditing(): boolean {
    return Boolean(this.recordId);
  }

  async ngOnInit(): Promise<void> {
    if (!this.recordId) {
      return;
    }

    try {
      const saved = await this.api.getWorkout(this.recordId);
      this.workout = {
        exercise: saved.exercise,
        muscleGroup: saved.muscleGroup,
        sets: saved.sets,
        repetitions: saved.repetitions,
        weight: saved.weight,
        date: saved.date
      };
    } catch (error: unknown) {
      this.error = readableApiError(error, 'The workout could not be loaded.');
    } finally {
      this.loading = false;
      this.changeDetector.markForCheck();
    }
  }

  async submit(form: NgForm): Promise<void> {
    if (form.invalid || this.busy) {
      return;
    }

    this.busy = true;
    this.error = '';
    try {
      if (this.recordId) {
        await this.api.updateWorkout(this.recordId, this.workout);
      } else {
        await this.api.createWorkout(this.workout);
      }
      await this.router.navigateByUrl('/workouts');
    } catch (error: unknown) {
      this.error = readableApiError(error, 'The workout could not be saved.');
    } finally {
      this.busy = false;
      this.changeDetector.markForCheck();
    }
  }
}
