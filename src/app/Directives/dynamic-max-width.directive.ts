import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[dynamicMaxWidth]'
})
export class DynamicMaxWidthDirective {

  constructor(private elementRef: ElementRef, private renderer: Renderer2) { }

  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    const screenWidth = window.innerWidth;
    let maxWidth: number;

    if (screenWidth >= 1980) {
      maxWidth = 1147;
    } else if (screenWidth >= 1440) {
      maxWidth = 644 + (screenWidth - 1440) * ((1147 - 644) / (1980 - 1440));
    } else if (screenWidth >= 1280) {
      maxWidth = 484 + (screenWidth - 1280) * ((644 - 484) / (1440 - 1280));
    } else {
      maxWidth = 404 + (screenWidth - 1200) * ((484 - 404) / (1280 - 1200));
    }

    this.renderer.setStyle(this.elementRef.nativeElement, 'max-width', `${maxWidth}px`);
  }
}
