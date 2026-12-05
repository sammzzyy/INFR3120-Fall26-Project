import { HttpErrorResponse } from '@angular/common/http';

export function readableApiError(error: unknown, fallback: string): string {
  if (error instanceof HttpErrorResponse &&
      typeof error.error === 'object' &&
      error.error !== null &&
      'message' in error.error &&
      typeof error.error.message === 'string') {
    return error.error.message;
  }
  return fallback;
}

export function localDateInput(): string {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return today.getFullYear() + '-' + month + '-' + day;
}
