import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AbstractControl } from '@angular/forms';

@Component({
  selector: 'app-field-error',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './field-error.html'
})
export class FieldError {
  @Input() control: AbstractControl | null = null;
  @Input() message = '';

  get visible(): boolean {
    return !!this.control && this.control.invalid &&
      (this.control.touched || this.control.dirty);
  }
}
