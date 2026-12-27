import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { ApplicationService } from '../../services/application';
import { FieldError } from '../field-error/field-error';

const nameValidator: ValidatorFn = (
  control: AbstractControl
): ValidationErrors | null => {
  const value = control.value as string;
  return !value || /^[a-zA-Z ]+$/.test(value)
    ? null : { invalidName: true };
};

function emailDomainValidator(domains: string[]): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = String(control.value || '').toLowerCase();
    if (!value) return null;
    return domains.includes(value.split('@')[1])
      ? null : { invalidDomain: true };
  };
}

function minimumAgeValidator(minimum: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;
    const dob = new Date(control.value + 'T00:00:00');
    const now = new Date();
    let age = now.getFullYear() - dob.getFullYear();
    const month = now.getMonth() - dob.getMonth();
    if (month < 0 ||
        (month === 0 && now.getDate() < dob.getDate())) {
      age--;
    }
    return !Number.isNaN(dob.getTime()) && age >= minimum
      ? null : { minimumAge: true };
  };
}

const usernameValidator: ValidatorFn = (
  control: AbstractControl
): ValidationErrors | null => {
  const value = String(control.value || '');
  return !value || /^[a-zA-Z][a-zA-Z0-9_]*$/.test(value)
    ? null : { invalidUsername: true };
};

const passwordRules = [
  { label: 'At least 6 characters', test: (s: string) => s.length >= 6 },
  { label: 'Uppercase letter', test: (s: string) => /[A-Z]/.test(s) },
  { label: 'Lowercase letter', test: (s: string) => /[a-z]/.test(s) },
  { label: 'Number', test: (s: string) => /\d/.test(s) },
  { label: 'Special character', test: (s: string) => /[^a-zA-Z0-9\s]/.test(s) }
];

const passwordStrengthValidator: ValidatorFn = (
  control: AbstractControl
): ValidationErrors | null => {
  const value = String(control.value || '');
  if (!value) return null;
  return passwordRules.every(rule => rule.test(value))
    ? null : { weakPassword: true };
};

const passwordMatchValidator: ValidatorFn = (
  group: AbstractControl
): ValidationErrors | null => {
  const password = group.get('password')?.value;
  const confirm = group.get('confirmPassword')?.value;
  return password === confirm ? null : { passwordMismatch: true };
};

const githubValidator: ValidatorFn = (
  control: AbstractControl
): ValidationErrors | null => {
  const value = String(control.value || '').trim();
  if (!value) return null;
  return /^https:\/\/github\.com\/[\w-]+\/[\w.-]+\/?$/.test(value)
    ? null : { invalidGithub: true };
};

const uniqueSkillsValidator: ValidatorFn = (
  control: AbstractControl
): ValidationErrors | null => {
  if (!(control instanceof FormArray)) return null;
  const names = control.controls
    .map(item => String(item.get('name')?.value || '').trim().toLowerCase())
    .filter(Boolean);
  return new Set(names).size === names.length
    ? null : { duplicateSkills: true };
};

@Component({
  selector: 'app-job-application-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    FieldError
  ],
  templateUrl: './job-application-form.html'
})
export class JobApplicationForm {
  private fb = inject(FormBuilder).nonNullable;
  private service = inject(ApplicationService);

  success = false;
  passwordRules = passwordRules;

  qualifications = [
    'B.Tech', 'B.E', 'B.Sc', 'BCA', 'MCA', 'M.Tech', 'MBA'
  ];

  roles = [
    'Frontend Developer', 'Backend Developer',
    'Full Stack Developer', 'Software Tester',
    'Data Analyst', 'UI/UX Designer'
  ];

  levels = ['Beginner', 'Intermediate', 'Advanced'];
  currentYear = new Date().getFullYear();

  today = this.localDate();

  private localDate(): string {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  form = this.fb.group({
    personalInformation: this.fb.group({
      fullName: ['', [
        Validators.required, Validators.minLength(3), nameValidator
      ]],
      email: ['', [
        Validators.required, Validators.email,
        emailDomainValidator(['gmail.com', 'outlook.com', 'yahoo.com'])
      ]],
      phone: ['', [
        Validators.required, Validators.pattern(/^\d{10}$/)
      ]],
      dob: ['', [Validators.required, minimumAgeValidator(18)]],
      gender: ['', Validators.required],
      address: ['', [Validators.required, Validators.minLength(10)]],
      city: ['', Validators.required],
      pin: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]]
    }),

    educationalInformation: this.fb.group({
      qualification: ['', Validators.required],
      specialization: ['', Validators.required],
      college: ['', Validators.required],
      graduationYear: this.fb.control<number | null>(null, [
        Validators.required,
        Validators.min(1900),
        Validators.max(this.currentYear)
      ]),
      percentage: this.fb.control<number | null>(null, [
        Validators.required, Validators.min(0), Validators.max(100)
      ])
    }),

    professionalInformation: this.fb.group({
      jobRole: ['', Validators.required],
      experienceType: ['Fresher', Validators.required],
      years: this.fb.control<number | null>(null),
      previousCompany: [''],
      salary: this.fb.control<number | null>(null, [
        Validators.required, Validators.min(15000)
      ]),
      location: ['', Validators.required],
      noticePeriod: ['']
    }),

    accountInformation: this.fb.group({
      username: ['', [
        Validators.required, Validators.minLength(5), usernameValidator
      ]],
      password: ['', [
        Validators.required, Validators.minLength(6),
        passwordStrengthValidator
      ]],
      confirmPassword: ['', Validators.required],
      terms: [false, Validators.requiredTrue]
    }, { validators: passwordMatchValidator }),

    skills: this.fb.array([this.createSkill()], uniqueSkillsValidator),
    projects: this.fb.array<ReturnType<typeof this.createProject>>([])
  });

  constructor() {
    this.professional.controls.experienceType.valueChanges
      .pipe(takeUntilDestroyed())
      .subscribe(type => this.updateExperience(type));

    this.updateExperience('Fresher');
  }

  get personal() {
    return this.form.controls.personalInformation;
  }

  get education() {
    return this.form.controls.educationalInformation;
  }

  get professional() {
    return this.form.controls.professionalInformation;
  }

  get account() {
    return this.form.controls.accountInformation;
  }

  get skills() {
    return this.form.controls.skills;
  }

  get projects() {
    return this.form.controls.projects;
  }

  get experienced(): boolean {
    return this.professional.controls.experienceType.value === 'Experienced';
  }

  private updateExperience(type: string | null): void {
    const { years, previousCompany, noticePeriod } =
      this.professional.controls;

    if (type === 'Experienced') {
      years.setValidators([Validators.required, Validators.min(1)]);
      previousCompany.setValidators(Validators.required);
      noticePeriod.setValidators(Validators.required);
    } else {
      years.clearValidators();
      previousCompany.clearValidators();
      noticePeriod.clearValidators();

      years.reset(null, { emitEvent: false });
      previousCompany.reset('', { emitEvent: false });
      noticePeriod.reset('', { emitEvent: false });
    }

    for (const control of [years, previousCompany, noticePeriod]) {
      control.updateValueAndValidity({ emitEvent: false });
    }
  }

  createSkill() {
    return this.fb.group({
      name: ['', [Validators.required, Validators.pattern(/\S/)]],
      level: ['', Validators.required]
    });
  }

  createProject() {
    return this.fb.group({
      title: ['', Validators.required],
      technologies: ['', Validators.required],
      description: ['', [
        Validators.required, Validators.minLength(20)
      ]],
      github: ['', githubValidator]
    });
  }

  addSkill(): void {
    if (this.skills.length < 10) {
      this.skills.push(this.createSkill());
    }
  }

  removeSkill(index: number): void {
    if (this.skills.length > 1) this.skills.removeAt(index);
  }

  addProject(): void {
    this.projects.push(this.createProject());
  }

  removeProject(index: number): void {
    this.projects.removeAt(index);
  }

  showError(control: AbstractControl | null): boolean {
    return !!control && control.invalid &&
      (control.touched || control.dirty);
  }

  validField(control: AbstractControl | null): boolean {
    return !!control && control.valid &&
      (control.touched || control.dirty);
  }

  errorMessage(control: AbstractControl | null): string {
    const e = control?.errors;
    if (!e) return '';
    if (e['required']) return 'This field is required.';
    if (e['invalidName']) return 'Enter letters and spaces only.';
    if (e['email']) return 'Enter a valid email address.';
    if (e['invalidDomain']) return 'Use Gmail, Outlook or Yahoo.';
    if (e['minimumAge']) return 'Applicant must be at least 18.';
    if (e['invalidUsername']) return 'Enter a valid username.';
    if (e['invalidGithub']) return 'Enter a valid GitHub repository URL.';
    if (e['weakPassword']) return 'Password must meet all requirements.';
    if (e['passwordMismatch']) return 'Passwords do not match.';
    if (e['duplicateSkills']) return 'Skills must be unique.';
    if (e['minlength']) {
      return `Minimum ${e['minlength'].requiredLength} characters required.`;
    }
    if (e['maxlength']) {
      return `Maximum ${e['maxlength'].requiredLength} characters allowed.`;
    }
    if (e['min']) return `Minimum value is ${e['min'].min}.`;
    if (e['max']) return `Maximum value is ${e['max'].max}.`;
    if (e['pattern']) return 'Enter a value in the required format.';
    return 'Invalid value.';
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const raw = this.form.getRawValue();

    this.service.addApplication({
      personalInformation: {
        ...raw.personalInformation,
        fullName: raw.personalInformation.fullName.trim()
      },
      educationalInformation: {
        ...raw.educationalInformation,
        graduationYear: raw.educationalInformation.graduationYear!,
        percentage: raw.educationalInformation.percentage!
      },
      professionalInformation: {
        ...raw.professionalInformation,
        salary: raw.professionalInformation.salary!
      },
      accountInformation: {
        username: raw.accountInformation.username,
        terms: raw.accountInformation.terms
      },
      skills: raw.skills,
      projects: raw.projects
    });

    this.reset();
    this.success = true;
  }

  reset(): void {
    this.skills.clear();
    this.skills.push(this.createSkill());
    this.projects.clear();

    this.form.reset({
      personalInformation: {
        fullName: '', email: '', phone: '', dob: '',
        gender: '', address: '', city: '', pin: ''
      },
      educationalInformation: {
        qualification: '', specialization: '', college: '',
        graduationYear: null, percentage: null
      },
      professionalInformation: {
        jobRole: '', experienceType: 'Fresher', years: null,
        previousCompany: '', salary: null, location: '',
        noticePeriod: ''
      },
      accountInformation: {
        username: '', password: '', confirmPassword: '', terms: false
      }
    });

    this.updateExperience('Fresher');
    this.success = false;
  }

  loadSample(): void {
    this.reset();
    this.addSkill();
    this.addProject();

    this.form.setValue({
      personalInformation: {
        fullName: 'Ananya Rao',
        email: 'ananya@gmail.com',
        phone: '9876543210',
        dob: '2003-05-15',
        gender: 'Female',
        address: 'College Road, Gudlavalleru',
        city: 'Gudlavalleru',
        pin: '521356'
      },
      educationalInformation: {
        qualification: 'B.Tech',
        specialization: 'Computer Science',
        college: 'Engineering College',
        graduationYear: Math.min(2026, this.currentYear),
        percentage: 90
      },
      professionalInformation: {
        jobRole: 'Full Stack Developer',
        experienceType: 'Fresher',
        years: null,
        previousCompany: '',
        salary: 35000,
        location: 'Hyderabad',
        noticePeriod: ''
      },
      accountInformation: {
        username: 'ananya_01',
        password: 'Job@123',
        confirmPassword: 'Job@123',
        terms: true
      },
      skills: [
        { name: 'Angular', level: 'Intermediate' },
        { name: 'C#', level: 'Beginner' }
      ],
      projects: [{
        title: 'Hospital Appointment Portal',
        technologies: 'Angular, TypeScript, Bootstrap',
        description: 'An application for booking and managing hospital appointments.',
        github: ''
      }]
    });
  }

  patchPersonal(): void {
    this.personal.patchValue({
      fullName: 'Ananya Rao',
      city: 'Hyderabad'
    });
  }
}
