import {
  Component,
  Input,
  Output,
  EventEmitter
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Appointment, DEPARTMENTS } from '../../models/appointment';
import { AppointmentCard } from '../appointment-card/appointment-card';

@Component({
  selector: 'app-appointment-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    AppointmentCard
  ],
  templateUrl: './appointment-list.html',
  styleUrl: './appointment-list.css'
})
export class AppointmentList {
  @Input() appointments: Appointment[] = [];

  @Output() appointmentCancelled = new EventEmitter<number>();

  searchText = '';
  selectedDepartment = '';
  departments = DEPARTMENTS;

  get filteredAppointments(): Appointment[] {
    const search = this.searchText.trim().toLowerCase();

    return this.appointments.filter(appointment => {
      const matchesName =
        appointment.patientName.toLowerCase().includes(search);

      const matchesDepartment =
        !this.selectedDepartment ||
        appointment.department === this.selectedDepartment;

      return matchesName && matchesDepartment;
    });
  }

  onCancelAppointment(id: number): void {
    this.appointmentCancelled.emit(id);
  }
}
