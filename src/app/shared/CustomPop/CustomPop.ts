// Copyright 2023 HMSPL
/**
 * (HmPopover - TypeScript)
 *
 * @author COE
 */
import { CommonModule } from '@angular/common';
import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { HmButton } from '@app/shared/HmButton/HmButton';
import { HmLabel } from '../HmLabel/HmLabel';
import { HmTextarea } from '../HmTextarea/HmTextarea';
import { FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { HmIcon } from '../HmIcon/HmIcon';

@Component({
  selector: 'CustomPop',
  templateUrl: './CustomPop.html',
  standalone: true,
  imports: [CommonModule, HmButton, HmLabel, HmTextarea,HmIcon],
})
export class CustomPop implements OnInit {
  showPopup: boolean = false;
  @ViewChild('modal') modal!: ElementRef<HTMLElement>;
  // button style
  @Input() text: string = '';// string value for button
  @Input() variant: string = 'primary';// props for variant color and hover styles
  @Input() transform: string = 'normal'; //props for transformcase capitalize | uppercase | lowercase | normal
  @Input() Size: string = 'lg'; //props for font size xs | sm | base | lg | xl | xxl | xxxl | xxxxl
  @Input() logOut: boolean = false;
  @Input() icon: string = ''// props for button icon

  // pop over style
  @Input() isRound: boolean = false;// boolean value for rounded button {ex. true | false}
  @Input() popoverWidthClass: string = 'w-[500px]'; // custom width of the popover
  @Input() height: string = 'auto'; // custom height of the popover

  // title
  @Input() title: string = '';
  @Input() subText: string = '';

  @Input() butonText: string = '';
  @Input() buttonSize: string = 'lg';
  @Input() buttonVariant: string = 'primary';
  @Input() buttonIconLeading: string = '';
  @Input() menuData:any;
  @Input() remarkPlaceHolder: string = '';
  @Input() showonPopup:boolean = false;
  @Input() required: boolean = false

  @Input() fontWeight: string = '';
  @Input() textSize: string = '';

  @Input() isIcon : boolean = false

  @Output() onPopOverEvent: EventEmitter<any> = new EventEmitter(); // for emit the output event
  @Output() onPopConfirm: EventEmitter<{ isConfirmed: boolean, reason?: string }> = new EventEmitter();


  remarksForm !: FormGroup
  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.initForm()
    this.showPopup = this.showonPopup;
  }

  initForm() {
    if (this.required) {
      this.remarksForm = this.fb.group({
        reason: ['', Validators.required]
      })
    }
    else {
      this.remarksForm = this.fb.group({
        reason: []
      })
    }

  }

  /**
   * Toggles popover
   */

  togglePopover(event: any) {
    event.stopPropagation();
    this.onPopOverEvent.emit(event);
    this.remarksForm.reset();
    this.showPopup = !this.showPopup;
  
    // if (this.showPopup) {
    //   // document.body.style.overflow = 'hidden';
    //   // // this.modal.nativeElement?.classList.remove(
    //   // //   'ease-in',
    //   // //   'duration-200',
    //   // //   'opacity-0',
    //   // //   'translate-y-4',
    //   // //   'sm:scale-95'
    //   // // );
    //   // this.modal.nativeElement?.classList.add(
    //   //   'ease-out',
    //   //   'duration-300',
    //   //   'opacity-100',
    //   //   'translate-y-0',
    //   //   'sm:scale-100'
    //   // );
    // } 
    // else {
    //   // document.body.style.overflow = 'auto';
    //   // this.modal.nativeElement?.classList.remove(
    //   //   'ease-out',
    //   //   'duration-300',
    //   //   'opacity-100',
    //   //   'translate-y-0',
    //   //   'sm:scale-100'
    //   // );
    //   // this.modal.nativeElement?.classList.add(
    //   //   'ease-in',
    //   //   'duration-200',
    //   //   'opacity-0',
    //   //   'translate-y-4',
    //   //   'sm:scale-95'
    //   // );
    // }
  }
  
 

  onPopoverButtonClick(event: any) {
    event.stopPropagation()

    this.remarksForm.markAllAsTouched();
    if (this.remarksForm.valid) {
      const isConfirmed = true;
      this.onPopConfirm.emit({ isConfirmed: isConfirmed, reason: this.remarksForm.value.reason });
      this.remarksForm.reset()
      this.showPopup = !this.showPopup;
    }
  }
  onPopoverCancelButtonClick(event: any) {
    event.stopPropagation()
    this.remarksForm.markAllAsTouched();
    const isConfirmed = false;
    this.onPopConfirm.emit({ isConfirmed: isConfirmed, reason: this.remarksForm.value.reason });
    this.remarksForm.reset()
    this.showPopup = !this.showPopup;
  }
  reasonChange(event: any) {
    this.remarksForm.get('reason')?.setValue(event);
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


  // Function to check if a control has errors
  controlHasErrors(controlName: string): boolean {
    const control = this.remarksForm.get(controlName);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  // Function to get error message for a specific control
  getErrorMessageForControl(controlName: string): string {
    const control = this.remarksForm.get(controlName);
    if (!control || !control.errors) {
      return '';
    }

    const errors: ValidationErrors = control.errors;

    if (errors["required"]) {
      return 'This field is required.';
    }


    return '';
  }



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

