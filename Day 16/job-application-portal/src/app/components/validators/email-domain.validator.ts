import { AbstractControl, ValidatorFn } from '@angular/forms';

export function emailDomainValidator(
  allowedDomains: string[]
): ValidatorFn {
  return (control: AbstractControl) => {
    if (!control.value) return null;

    const domain = String(control.value)
      .split('@')[1]?.toLowerCase();

    return domain && allowedDomains.includes(domain)
      ? null
      : { invalidDomain: true };
  };
}
