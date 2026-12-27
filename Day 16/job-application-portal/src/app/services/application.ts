import { Injectable } from '@angular/core';
import { JobApplication } from '../models/application';

@Injectable({
  providedIn: 'root'
})
export class ApplicationService {
  private applications: JobApplication[] = [];
  private nextId = 1;

  addApplication(application: Omit<JobApplication, 'id'>): void {
    const newApplication: JobApplication = {
      id: this.nextId++,
      personalInformation: { ...application.personalInformation },
      educationalInformation: { ...application.educationalInformation },
      professionalInformation: { ...application.professionalInformation },
      accountInformation: {
        username: application.accountInformation.username,
        terms: application.accountInformation.terms
      },
      skills: application.skills.map(skill => ({ ...skill })),
      projects: application.projects.map(project => ({ ...project }))
    };

    this.applications = [...this.applications, newApplication];
  }

  getAllApplications(): JobApplication[] {
    return [...this.applications];
  }

  getApplicationById(id: number): JobApplication | undefined {
    return this.applications.find(app => app.id === id);
  }

  deleteApplication(id: number): void {
    this.applications = this.applications.filter(
      app => app.id !== id
    );
  }
}
