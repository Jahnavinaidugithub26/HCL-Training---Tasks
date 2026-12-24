import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  hospitalName = 'LifeCare Hospital';

  hospitalDescription =
    'Providing quality healthcare and expert medical consultations across multiple specialties.';

  hospitalImage =
    'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1200&q=85';

  constructor(private router: Router) {}

  bookAppointment(): void {
    this.router.navigate(['/appointments']);
  }
}
