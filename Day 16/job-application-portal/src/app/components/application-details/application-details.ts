import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ApplicationService } from '../../services/application';
import { JobApplication } from '../../models/application';
import { ExperiencePipe } from '../../pipes/experience-pipe';

@Component({
  selector: 'app-application-details',
  standalone: true,
  imports: [CommonModule, RouterLink, ExperiencePipe],
  templateUrl: './application-details.html'
})
export class ApplicationDetails {
  private route = inject(ActivatedRoute);
  private service = inject(ApplicationService);

  get application(): JobApplication | undefined {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    return this.service.getApplicationById(id);
  }
}
