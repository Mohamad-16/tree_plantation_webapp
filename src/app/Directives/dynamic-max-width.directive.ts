 
import {
  Directive,
  ElementRef,
  HostListener,
  Renderer2,
  OnInit,
} from "@angular/core";

@Directive({
  selector: "[dynamicMaxWidth]",
})
export class DynamicMaxWidthDirective implements OnInit {
  constructor(private elementRef: ElementRef, private renderer: Renderer2) {}

  ngOnInit() {
    this.setDynamicMaxWidth();
  }

  @HostListener("window:resize", ["$event"])
  onResize(event: Event) {
    this.setDynamicMaxWidth();
  }

  private setDynamicMaxWidth() {
    const screenWidth = window.innerWidth;
    let maxWidth: number;
  
    if (screenWidth >= 2196) {
      maxWidth = 1402;
    } else if (screenWidth >= 1980) {
      maxWidth = 1190 + ((screenWidth - 1980) * (1402 - 1190)) / (2196 - 1980);
    } else if (screenWidth >= 1920) { // Adjusted condition for 1920 screen width
      maxWidth = 1120 + ((screenWidth - 1920) * (1190 - 1120)) / (1980 - 1920);
    } else if (screenWidth >= 1650) {
      maxWidth = 860 + ((screenWidth - 1650) * (1190 - 860)) / (1980 - 1650);
    } else if (screenWidth >= 1440) {
      maxWidth = 644 + ((screenWidth - 1440) * (860 - 644)) / (1650 - 1440);
    } else if (screenWidth >= 1140) {
      maxWidth = 484 + (screenWidth - 1280) * ((644 - 484) / (1440 - 1280));
    } else {
      maxWidth = 404 + (screenWidth - 1200) * ((484 - 404) / (1280 - 1200));
    }
  
  

    this.renderer.setStyle(
      this.elementRef.nativeElement,
      "max-width",
      `${maxWidth}px`
    );
  }
}
