import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {
  hospitalName = 'LifeCare Hospital';
  email = 'appointments@lifecare.example';
  phone = '+91 98765 43210';
  currentYear = new Date().getFullYear();
}
