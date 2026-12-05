import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../api.service';
import { DashboardData } from '../models';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html'
})
export class DashboardComponent implements OnInit {
  private readonly api = inject(ApiService);
  private readonly changeDetector = inject(ChangeDetectorRef);

  data: DashboardData | null = null;
  loading = true;
  error = '';

  async ngOnInit(): Promise<void> {
    try {
      this.data = await this.api.getDashboard();
    } catch {
      this.error = 'We could not load your dashboard. Check the API connection and refresh the page.';
    } finally {
      this.loading = false;
      this.changeDetector.markForCheck();
    }
  }
}
