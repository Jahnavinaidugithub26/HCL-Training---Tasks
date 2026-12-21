
import {
  Directive,
  ElementRef,
  HostListener,
  Renderer2
} from '@angular/core';

@Directive({
  selector: '[appMovieHighlight]',
  standalone: true
})
export class MovieHighlight {

  private originalColor = '';

  constructor(
    private element: ElementRef,
    private renderer: Renderer2
  ) {}

  @HostListener('mouseenter')
  onMouseEnter() {

    this.originalColor =
      this.element.nativeElement.style.backgroundColor;

    this.renderer.setStyle(
      this.element.nativeElement,
      'background-color',
      '#e8f4ff'
    );

  }

  @HostListener('mouseleave')
  onMouseLeave() {

    this.renderer.setStyle(
      this.element.nativeElement,
      'background-color',
      this.originalColor
    );

  }

}
