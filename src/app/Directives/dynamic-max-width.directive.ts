import { Directive, ElementRef, HostListener, Renderer2, OnInit } from '@angular/core';

@Directive({
  selector: '[dynamicMaxWidth]'
})
export class DynamicMaxWidthDirective implements OnInit {

  constructor(private elementRef: ElementRef, private renderer: Renderer2) { }

  ngOnInit() {
    this.setDynamicMaxWidth();
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    this.setDynamicMaxWidth();
  }

  private setDynamicMaxWidth() {
    const screenWidth = window.innerWidth;
    let maxWidth: number;

    if (screenWidth >= 1980) {
      // Gradually increase max-width for screen sizes up to 1980
      const increasePercentage = (screenWidth - 1980) / 1000; // Adjust the factor as needed
      maxWidth = 1190 + 1190 * increasePercentage;
    } else if (screenWidth >= 1440) {
      maxWidth = 644 + (screenWidth - 1440) * ((1190 - 644) / (1980 - 1440));
    } else if (screenWidth >= 1280) {
      maxWidth = 484 + (screenWidth - 1280) * ((644 - 484) / (1440 - 1280));
    } else {
      maxWidth = 404 + (screenWidth - 1200) * ((484 - 404) / (1280 - 1200));
    }

    this.renderer.setStyle(this.elementRef.nativeElement, 'max-width', `${maxWidth}px`);
  }
}
