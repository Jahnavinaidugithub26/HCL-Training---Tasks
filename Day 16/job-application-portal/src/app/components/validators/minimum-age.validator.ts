import { AbstractControl, ValidatorFn } from '@angular/forms';

export function minimumAgeValidator(minAge: number): ValidatorFn {
  return (control: AbstractControl) => {
    if (!control.value) return null;

    const [year, month, day] = String(control.value)
      .split('-').map(Number);

    const today = new Date();
    const birth = new Date(year, month - 1, day);

    if (!year || !month || !day || isNaN(birth.getTime()) ||
        birth.getFullYear() !== year ||
        birth.getMonth() !== month - 1 ||
        birth.getDate() !== day || birth > today) {
      return { minimumAge: true };
    }

    let age = today.getFullYear() - year;

    if (today.getMonth() < month - 1 ||
        (today.getMonth() === month - 1 &&
         today.getDate() < day)) {
      age--;
    }

    return age >= minAge ? null : { minimumAge: true };
  };
}
