import {
  AbstractControl, ValidationErrors
} from '@angular/forms';

export function uniqueSkillsValidator(
  control: AbstractControl
): ValidationErrors | null {
  const names = (control.value ?? [])
    .map((skill: { name: string }) =>
      String(skill.name ?? '').trim().toLowerCase())
    .filter((name: string) => name.length > 0);

  return new Set(names).size === names.length
    ? null : { duplicateSkills: true };
}

export function githubValidator(
  control: AbstractControl
): ValidationErrors | null {
  if (!control.value) return null;

  try {
    const url = new URL(control.value);
    return ['https:', 'http:'].includes(url.protocol) &&
      url.hostname === 'github.com' &&
      url.pathname.split('/').filter(Boolean).length >= 2
      ? null : { invalidGithub: true };
  } catch {
    return { invalidGithub: true };
  }
}
