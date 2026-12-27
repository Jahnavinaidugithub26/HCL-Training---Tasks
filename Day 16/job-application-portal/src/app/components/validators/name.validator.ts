import { AbstractControl, ValidationErrors } from '@angular/forms';

export function nameValidator(
  control: AbstractControl
): ValidationErrors | null {
  const value = control.value;

  if (!value) return null;

  return /^[A-Za-z ]+$/.test(value) && value.trim().length > 0
    ? null
    : { invalidName: true };
}
