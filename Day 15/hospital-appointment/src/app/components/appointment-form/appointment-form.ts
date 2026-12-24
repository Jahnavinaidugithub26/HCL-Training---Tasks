import {
  Component,
  EventEmitter,
  Output,
  ViewChild,
  ElementRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

import {
  Appointment,
  DEPARTMENTS,
  DOCTORS,
  createEmptyAppointment
} from '../../models/appointment';

@Component({
  selector: 'app-appointment-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './appointment-form.html',
  styleUrl: './appointment-form.css'
})
export class AppointmentForm {
  @Output() appointmentBooked = new EventEmitter<Appointment>();

  @ViewChild('bookingForm') bookingForm!: NgForm;

  @ViewChild('patientInput')
  patientInput!: ElementRef<HTMLInputElement>;

  appointment: Appointment = createEmptyAppointment();

  departments = DEPARTMENTS;
  doctors = DOCTORS;

  availableDoctors: string[] = [];

  genders = ['Male', 'Female', 'Other'];

  minDate = this.getToday();

  private getToday(): string {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  onDepartmentChange(department: string): void {
    this.appointment.department = department;
    this.appointment.doctorName = '';
    this.availableDoctors = this.doctors[department] ?? [];
  }

  submitAppointment(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    if (this.appointment.date < this.getToday()) {
      return;
    }

    this.appointmentBooked.emit({
      ...this.appointment,
      patientName: this.appointment.patientName.trim(),
      status: 'Confirmed'
    });

    this.resetAppointmentForm();
  }

  public resetAppointmentForm(): void {
    this.appointment = createEmptyAppointment();
    this.availableDoctors = [];

    if (this.bookingForm) {
      this.bookingForm.resetForm(this.appointment);
    }
  }

  public focusPatientName(): void {
    this.patientInput.nativeElement.focus();
    this.patientInput.nativeElement.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  }
}
