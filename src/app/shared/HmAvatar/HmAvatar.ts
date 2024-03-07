import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output, SimpleChanges, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { HmImage } from '@app/shared/HmImage/HmImage';
interface size {
  [key: string]: string;
  sm: string;
  xs: string;
  md: string;
  lg: string;
  xl: string;
}

interface variant {
  [key: string]: string;
  circle: string;
  round: string;
}

interface notifySizes {
  [key: string]: string;
  xs: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
}
interface notifyBackground {
  [key: string]: string;
  DND: string;
  active: string;
  inactive: string;
}
interface notifyPlacements {
  [key: string]: string;
  top: string;
  bottom: string;
}
@Component({
  selector: 'HmAvatar',
  templateUrl: './HmAvatar.html',
  styleUrls: ['./HmAvatar.css'],
  standalone: true,
  imports: [CommonModule, HmImage],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => HmAvatar),
      multi: true
    }
  ],
})
export class HmAvatar implements ControlValueAccessor {
  constructor() { }
  @Input() widhtImg : string = '40px'
  @Input() heightImg : string = '40px'

  @Input() sourceImage: any = {}; // for the source image
  @Input() variant: string = ''; //for the shape {ex. circle | round}
  @Input() size: string = 'md'; //for the size of {ex. xs |sm | md | lg | xl}
  @Input() isNotification: Boolean = false; // for notification boolean check {ex. true | false}
  @Input() status: string = 'active'; //for status of the avatar {ex. active || inactive || DND }
  @Input() notifyPlacement: string = 'top'; //for status position {ex. top || bottom}
  @Input() isSourceImage: boolean = true; // for source image availability check {ex. true | false}
  @Output() onClick: EventEmitter<any> = new EventEmitter(); // emit the click event

  onChange: any = () => {};
  onTouch: any = () => {};

  // Write value
  writeValue(obj: any): void {
    this.sourceImage = obj;
  }

  // Register on change
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  // Register on touched
  registerOnTouched(fn: any): void {
    this.onTouch = fn;
  }

  // Set disabled state
  setDisabledState?(isDisabled: boolean): void {
    // Implement if needed
  }

  /**
   * Sizes  of hm avatar component
   */
  sizes: size = {
    xs: 'h-6 w-6',
    sm: 'h-8 w-8',
    md: 'h-10 w-10',
    lg: 'h-12 w-12',
    xl: 'h-14 w-14',
  };

  /**
   * Variants  of hm avatar component
   */
  variants: variant = {
    circle: 'rounded-full',
    round: ' rounded-md',
  };

  /**
   * Notify sizes of hm avatar component
   */
  notifySizes: notifySizes = {
    xs: 'h-1.5 w-1.5',
    sm: 'h-2 w-2',
    md: 'h-2.5 w-2.5',
    lg: 'h-3 w-3',
    xl: 'h-3.5 w-3.5',
  };

  /**
   * Notify background of hm avatar component
   */
  notifyBackground: notifyBackground = {
    DND: 'bg-red-400',
    active: 'bg-green-400',
    inactive: 'bg-gray-300',
  };

  /**
   * Notify placements of hm avatar component
   */
  notifyPlacements: notifyPlacements = {
    top: 'top-0',
    bottom: 'bottom-0',
  };
  ngOnInit(): void {
<<<<<<< HEAD
    // console.log(this.sourceImage);
    // console.log('isSourceImage:', this.isSourceImage);
    // console.log("hameed");
    
   }
   ngOnChanges(changes: SimpleChanges): void {
    // console.log(this.sourceImage);
=======
    
   }
   ngOnChanges(changes: SimpleChanges): void {
>>>>>>> working
   }
   
  /**
   * Determines whether click on
   * @param event 
   */
  onSelect(event: any) {
    this.onClick.emit(event);
  }
}
