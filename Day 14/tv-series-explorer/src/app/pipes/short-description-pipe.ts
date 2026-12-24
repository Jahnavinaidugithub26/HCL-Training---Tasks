import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'shortDescription',
  standalone: true
})
export class ShortDescriptionPipe implements PipeTransform {
  transform(
    description: string | null | undefined,
    maxLength: number = 100
  ): string {
    if (!description) return 'No description available.';

    const doc = new DOMParser().parseFromString(description, 'text/html');
    const plainText = (doc.body.textContent ?? '')
      .replace(/\s+/g, ' ')
      .trim();

    const limit = Math.max(0, maxLength);

    return plainText.length > limit
      ? plainText.slice(0, limit).trimEnd() + '...'
      : plainText;
  }
}
