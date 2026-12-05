export function readableAuthError(error: unknown): string {
  const code = typeof error === 'object' && error !== null && 'code' in error
    ? String((error as { code: unknown }).code)
    : '';

  if (code.includes('email-already-in-use')) {
    return 'An account already uses that email address. Try signing in instead.';
  }
  if (code.includes('invalid-credential') || code.includes('wrong-password')) {
    return 'The email or password is incorrect.';
  }
  if (code.includes('invalid-email')) {
    return 'Enter a valid email address.';
  }
  if (code.includes('weak-password')) {
    return 'Choose a stronger password with at least 8 characters.';
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }
  return 'We could not complete that request. Please try again.';
}
