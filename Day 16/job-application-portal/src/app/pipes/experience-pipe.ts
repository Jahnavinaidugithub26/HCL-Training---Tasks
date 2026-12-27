import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'experience',
  standalone: true
})
export class ExperiencePipe implements PipeTransform {
  transform(type: string, years: number | null): string {
    if (type === 'Fresher') return 'Fresher';

    return `${years ?? 0} ${years === 1 ? 'year' : 'years'}`;
  }
}
