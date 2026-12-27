import { AbstractControl, ValidationErrors } from '@angular/forms';

export function usernameValidator(
  control: AbstractControl
): ValidationErrors | null {
  if (!control.value) return null;

  return /^[A-Za-z][A-Za-z0-9_]*$/.test(control.value)
    ? null
    : { invalidUsername: true };
}
