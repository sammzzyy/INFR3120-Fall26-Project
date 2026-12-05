import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ApiService } from '../api.service';
import { localDateInput, readableApiError } from '../api-error';
import { RecoveryInput } from '../models';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './recovery-form.component.html'
})
export class RecoveryFormComponent implements OnInit {
  private readonly changeDetector = inject(ChangeDetectorRef);
  private readonly api = inject(ApiService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly statuses = ['Ready', 'Moderate', 'Needs Rest'];
  readonly recordId = this.route.snapshot.paramMap.get('id');
  record: RecoveryInput = {
    sleep: 8,
    soreness: 3,
    status: '',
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
      const saved = await this.api.getRecoveryRecord(this.recordId);
      this.record = {
        sleep: saved.sleep,
        soreness: saved.soreness,
        status: saved.status,
        date: saved.date
      };
    } catch (error: unknown) {
      this.error = readableApiError(error, 'The recovery record could not be loaded.');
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
        await this.api.updateRecovery(this.recordId, this.record);
      } else {
        await this.api.createRecovery(this.record);
      }
      await this.router.navigateByUrl('/recovery');
    } catch (error: unknown) {
      this.error = readableApiError(error, 'The recovery record could not be saved.');
    } finally {
      this.busy = false;
      this.changeDetector.markForCheck();
    }
  }
}
