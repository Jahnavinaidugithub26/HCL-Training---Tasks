import { AbstractControl, ValidationErrors } from '@angular/forms';

export const passwordRules = [
  { key: 'minlength', test: (s: string) => s.length >= 6,
    message: 'At least 6 characters required.' },
  { key: 'uppercase', test: (s: string) => /[A-Z]/.test(s),
    message: 'At least one uppercase letter required.' },
  { key: 'lowercase', test: (s: string) => /[a-z]/.test(s),
    message: 'At least one lowercase letter required.' },
  { key: 'number', test: (s: string) => /[0-9]/.test(s),
    message: 'At least one number required.' },
  { key: 'special', test: (s: string) => /[^A-Za-z0-9\s]/.test(s),
    message: 'At least one special character required.' },
  { key: 'whitespace', test: (s: string) => !/\s/.test(s),
    message: 'Whitespace is not allowed.' }
];

export function passwordStrengthValidator(
  control: AbstractControl
): ValidationErrors | null {
  const value = String(control.value ?? '');
  if (!value) return null;

  const errors: ValidationErrors = {};

  for (const rule of passwordRules) {
    if (!rule.test(value)) errors[rule.key] = true;
  }

  return Object.keys(errors).length ? errors : null;
}
