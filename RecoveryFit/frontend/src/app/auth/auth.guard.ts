import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth.service';

// Wait for Firebase to restore the saved session before opening a private page.
export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  return auth.initialized.then(() =>
    auth.currentUser ? true : router.createUrlTree(['/login'])
  );
};

// Keep signed-in users on the private dashboard instead of the public auth pages.
export const publicOnlyGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  return auth.initialized.then(() =>
    auth.currentUser ? router.createUrlTree(['/dashboard']) : true
  );
};
