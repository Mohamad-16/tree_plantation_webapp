// // import {
// //   Directive,
// //   ElementRef,
// //   HostListener,
// //   Renderer2,
// //   OnInit,
// // } from "@angular/core";

// // @Directive({
// //   selector: "[dynamicMaxWidth]",
// // })
// // export class DynamicMaxWidthDirective implements OnInit {
// //   constructor(private elementRef: ElementRef, private renderer: Renderer2) {}

// //   ngOnInit() {
// //     this.setDynamicMaxWidth();
// //   }

// //   @HostListener("window:resize", ["$event"])
// //   onResize(event: Event) {
// //     this.setDynamicMaxWidth();
// //   }

// //   private setDynamicMaxWidth() {
// //     const screenWidth = window.innerWidth;
// //     let maxWidth: number;

// //     if (screenWidth >= 1980) {
// //       maxWidth = 1147;
// //     } else if (screenWidth >= 1440) {
// //       maxWidth = 644 + (screenWidth - 1440) * ((1147 - 644) / (1980 - 1440));
// //     } else if (screenWidth >= 1140) {
// //       maxWidth = 484 + 6 + (screenWidth - 1280) * ((644 - 484) / (1440 - 1280));
// //     } else {
// //       maxWidth = 404 + (screenWidth - 1200) * ((484 - 404) / (1280 - 1200));
// //     }

// //     this.renderer.setStyle(
// //       this.elementRef.nativeElement,
// //       "max-width",
// //       `${maxWidth}px`
// //     );
// //   }
// // }

// import { Directive, ElementRef, HostListener, Renderer2, OnInit } from "@angular/core";

// @Directive({
//   selector: "[dynamicMaxWidth]",
// })
// export class DynamicMaxWidthDirective implements OnInit {
//   constructor(private elementRef: ElementRef, private renderer: Renderer2) {}

//   ngOnInit() {
//     this.setDynamicMaxWidth();
//   }

//   @HostListener("window:resize", ["$event"])
//   onResize(event: Event) {
//     this.setDynamicMaxWidth();
//   }

//   private setDynamicMaxWidth() {
//     const screenWidth = window.innerWidth;
//     let maxWidth: number;

//     if (screenWidth >= 2196) {
//       maxWidth = 1402;
//     } else if (screenWidth >= 1980) {
//       // Gradually increase max-width linearly for screen sizes up to 1980
//       const increment = (1402 - 1147) / (1980 - 2196); // Calculate the increment
//       maxWidth = 1147 + (screenWidth - 2196) * increment;
//     } else if (screenWidth >= 1800) {
//       // Gradually increase max-width linearly for screen sizes up to 1800
//       const increment = (1147 - 900) / (1980 - 1800); // Calculate the increment
//       maxWidth = 900 + (screenWidth - 1800) * increment;
//     } else if (screenWidth >= 1440) {
//       maxWidth = 644 + (screenWidth - 1440) * ((900 - 644) / (1800 - 1440));
//     } else if (screenWidth >= 1140) {
//       maxWidth = 484 + 6 + (screenWidth - 1280) * ((644 - 484) / (1440 - 1280));
//     } else {
//       maxWidth = 404 + (screenWidth - 1200) * ((484 - 404) / (1280 - 1200));
//     }

//     this.renderer.setStyle(
//       this.elementRef.nativeElement,
//       "max-width",
//       `${maxWidth}px`
//     );
//   }
// }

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
    }else if (screenWidth >= 1980) {
      // Calculate the increment for the new range (1402 - 1190)
      const newIncrement = (1402 - 1190) / (2196 - 1980);
      // Calculate the new maxWidth in the range of 1190 to 1402
      maxWidth = 1190 + (screenWidth - 1980) * newIncrement;
    } else if (screenWidth >= 1650) {
      // Calculate the increment for the new range (1190 - 860)
      const newIncrement = (1190 - 860) / (1980 - 1650);
      // Calculate the new maxWidth in the range of 860 to 1190
      maxWidth = 860 + (screenWidth - 1650) * newIncrement;
    }else if (screenWidth >= 1440) {
      // Calculate the increment for the new range (860 - 644)
      const newIncrement = (860 - 644) / (1650 - 1440);
      // Calculate the new maxWidth in the range of 644 to 860
      maxWidth = 644 + (screenWidth - 1440) * newIncrement;
    } else if (screenWidth >= 1140) {
      maxWidth = 484 + 6 + (screenWidth - 1280) * ((644 - 484) / (1440 - 1280));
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
