// Copyright 2023 HMSPL
/**
 * (HmPopover - TypeScript)
 *
 * @author COE
 */
import { CommonModule } from '@angular/common';
import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { HmButton } from '@app/shared/HmButton/HmButton';

@Component({
  selector: 'HmPopover',
  templateUrl: './HmPopover.html',
  standalone: true,
  imports: [CommonModule, HmButton],
})
export class HmPopover implements OnInit {
  showPopup: boolean = false;
  @ViewChild('modal') modal!: ElementRef<HTMLElement>;
  @Input() text: string = '';// string value for button
  @Input() variant: string = 'primary';// props for variant color and hover styles
  @Input() transform: string = 'normal'; //props for transformcase capitalize | uppercase | lowercase | normal
  @Input() fontSize: string = 'lg'; //props for font size xs | sm | base | lg | xl | xxl | xxxl | xxxxl
  @Input() color: string = '';// props for icon button color
  @Input() icon: string = ''// props for button icon
  isRound: boolean = false;// boolean value for rounded button {ex. true | false}
  @Output() onPopOverEvent: EventEmitter<any> = new EventEmitter(); // for emit the output event
  constructor() { }

  ngOnInit(): void { }

  /**
   * Toggles popover
   */
  togglePopover(event: any) {
    this.onPopOverEvent.emit(event);
    this.showPopup = !this.showPopup;
    if (this.showPopup) {
      document.body.style.setProperty('overflow', 'hidden');
      this.modal.nativeElement?.classList.add(
        'ease-out',
        'duration-300',
        'opacity-0',
        'translate-y-4',
        'sm:translate-y-0',
        'sm:scale-95'
      );
      setTimeout(() => {
        this.modal.nativeElement?.classList.remove(
          'opacity-0',
          'translate-y-4',
          'sm:scale-95'
        );
        this.modal.nativeElement?.classList.add(
          'opacity-100',
          'translate-y-0',
          'sm:scale-100'
        );
      }, 0);
    } else {
      document.body.style.setProperty('overflow', 'auto');
      this.modal.nativeElement?.classList.add(
        'ease-in',
        'duration-200',
        'opacity-100',
        'translate-y-0',
        'sm:scale-100'
      );
      this.modal.nativeElement?.classList.remove(
        'opacity-100',
        'translate-y-0',
        'sm:scale-100'
      );
      this.modal.nativeElement?.classList.add(
        'opacity-0',
        'translate-y-4',
        'sm:translate-y-0',
        'sm:scale-95'
      );
    }
  }

  /**
   * Sizes  of hm filter popup component
   */
  sizes: Sizes = {
    xs: 'px-3 py-1.5  text-xs',
    sm: 'px-3.5 py-2  text-sm',
    md: 'px-4 py-2  text-sm',
    lg: 'px-5 py-2  text-base',
    xl: 'px-6 py-3  text-base'
  };

  /**
   * Variants  of hm filter popup
   */
  variants: variant = {
    primary: 'text-hmc-600 hover:text-gray-500 border-transparent',
    plain: 'text-gray-400 hover:text-gray-500',
    secondary_color: 'text-hmc-700 border-transparent',
    link_color: 'text-hmc-700 border-transparent'
  }

  /**
   * Transform types of hm filter popup component
   */
  transformTypes: transformTypes = {
    capitalize: 'capitalize',
    uppercase: 'uppercase',
    lowercase: 'lowercase',
    normal: 'normal-case',
  };

  /**
   * Font sizes of hm filter popup component
   */
  fontSizes: fontSizes = {
    xs: 'text-xs',
    sm: 'text-sm',
    base: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl',
    xxl: 'text-2xl',
    xxxl: 'text-3xl',
    xxxxl: 'text-4xl',
    xxxxxl: 'text-5xl',
    xxxxxxl: 'text-6xl',
  };

}

interface transformTypes {
  [capitalize: string]: string;
  uppercase: string;
  lowercase: string;
  normal: string;
}

interface Sizes {
  [key: string]: string,
  sm: string,
  xs: string,
  md: string,
  lg: string,
  xl: string
}
interface variant {
  [key: string]: string,
}
interface fontSizes {
  [xs: string]: string;
  sm: string;
  base: string;
  lg: string;
  xl: string;
  xxl: string;
  xxxl: string;
  xxxxl: string;
}

