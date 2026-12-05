import { HttpInterceptorFn } from '@angular/common/http';
import { from, switchMap } from 'rxjs';
import { firebaseAuth } from '../firebase';

// Add the current Firebase ID token to API requests so the server can verify ownership.
export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const user = firebaseAuth.currentUser;
  if (!user) {
    return next(request);
  }

  return from(user.getIdToken()).pipe(
    switchMap((token) => next(request.clone({
      setHeaders: { Authorization: 'Bearer ' + token }
    })))
  );
};
