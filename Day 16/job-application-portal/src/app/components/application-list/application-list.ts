import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule, FormControl
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ApplicationService } from '../../services/application';
import { JobApplication } from '../../models/application';
import { ExperiencePipe } from '../../pipes/experience-pipe';

@Component({
  selector: 'app-application-list',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, RouterLink, ExperiencePipe
  ],
  templateUrl: './application-list.html'
})
export class ApplicationList {
  private service = inject(ApplicationService);

  search = new FormControl('', { nonNullable: true });
  role = new FormControl('', { nonNullable: true });

  roles = [
    'Frontend Developer', 'Backend Developer',
    'Full Stack Developer', 'Software Tester',
    'Data Analyst', 'UI/UX Designer'
  ];

  message = '';

  get filtered(): JobApplication[] {
    const name = this.search.value.trim().toLowerCase();

    return this.service.getAllApplications().filter(app =>
      app.personalInformation.fullName.toLowerCase().includes(name) &&
      (!this.role.value ||
       app.professionalInformation.jobRole === this.role.value)
    );
  }

  delete(id: number): void {
    if (confirm('Delete this application?')) {
      this.service.deleteApplication(id);
      this.message = 'Application deleted successfully.';
    }
  }
}
