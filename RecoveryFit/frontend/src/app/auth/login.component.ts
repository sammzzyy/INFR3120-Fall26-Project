import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from './auth.service';
import { readableAuthError } from './auth.helpers';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  private readonly changeDetector = inject(ChangeDetectorRef);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  busy = false;
  error = '';

  async submit(form: NgForm): Promise<void> {
    if (form.invalid || this.busy) {
      return;
    }

    this.busy = true;
    this.error = '';
    try {
      await this.auth.login(form.value.email, form.value.password);
      await this.router.navigateByUrl('/dashboard');
    } catch (error: unknown) {
      this.error = readableAuthError(error);
    } finally {
      this.busy = false;
      this.changeDetector.markForCheck();
    }
  }
}
