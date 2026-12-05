import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../api.service';
import { readableApiError } from '../api-error';
import { RecoveryRecord } from '../models';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './recovery-history.component.html'
})
export class RecoveryHistoryComponent implements OnInit {
  private readonly changeDetector = inject(ChangeDetectorRef);
  private readonly api = inject(ApiService);

  records: RecoveryRecord[] = [];
  loading = true;
  error = '';

  async ngOnInit(): Promise<void> {
    try {
      this.records = await this.api.getRecovery();
    } catch (error: unknown) {
      this.error = readableApiError(error, 'Your recovery history could not be loaded.');
    } finally {
      this.loading = false;
      this.changeDetector.markForCheck();
    }
  }

  async deleteRecord(record: RecoveryRecord): Promise<void> {
    if (!window.confirm('Delete the recovery check-in from ' + record.date + '?')) {
      return;
    }

    this.error = '';
    try {
      await this.api.deleteRecovery(record.id);
      this.records = this.records.filter((item) => item.id !== record.id);
    } catch (error: unknown) {
      this.error = readableApiError(error, 'The recovery record could not be deleted.');
    } finally {
      this.changeDetector.markForCheck();
    }
  }
}
