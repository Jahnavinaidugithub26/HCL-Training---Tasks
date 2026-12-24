import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'runtimeFormat',
  standalone: true
})
export class RuntimeFormatPipe implements PipeTransform {
  transform(minutes: number | null | undefined): string {
    if (minutes == null || minutes < 0) return 'Unknown';

    const total = Math.floor(minutes);
    const hours = Math.floor(total / 60);
    const remaining = total % 60;

    const hourText = hours
      ? `${hours} ${hours === 1 ? 'hr' : 'hrs'}`
      : '';

    const minuteText = remaining ? `${remaining} mins` : '';

    return [hourText, minuteText].filter(Boolean).join(' ') || '0 mins';
  }
}
