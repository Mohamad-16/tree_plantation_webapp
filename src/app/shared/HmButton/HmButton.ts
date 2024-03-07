import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output, forwardRef } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { fileUploadDownload } from '@app/Interface/Common/fileUploadDownload';
import { HmIcon } from '@app/shared/HmIcon/HmIcon';

@Component({
  selector: 'HmButton',
  templateUrl: './HmButton.html',
  styleUrls: ['./HmButton.css'],
  standalone: true,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => HmButton),
      multi: true
    }
  ],
  imports: [CommonModule, HmIcon]
})
export class HmButton implements OnInit {

  @Input() isButton: boolean = true

  @Input() text: string = ''; // button title text
  @Input() size: string = 'md'; // xs | sm | md | lg | xl
  @Input() variant: string = 'primary'; // primary | secondary | plain
  @Input() iconLeading: string = ''; // icon before text
  @Input() iconTrailing: string = ''; // icon after text
  @Input() fontWeight: string = '';
  @Input() textSize: string = '';

  @Input() disable: boolean = false;
  @Input() isRoundButton: Boolean = false;// it's for button shape rounded {ex. true | false}
  @Input() isFullWidth: Boolean = true;// it's for full width button {ex. true | false}
  @Output() onClick: EventEmitter<any> = new EventEmitter(); // for emit the output event


  @Input() gap: string = '[8px]'
  @Input() customWidth: string = ''
  @Input() justifyContent: string = 'justify-center';
  @Input() fileData: fileUploadDownload[] = [];
  @Output() filePathClicked: EventEmitter<fileUploadDownload> = new EventEmitter<fileUploadDownload>();





  ngOnInit() {
<<<<<<< HEAD
    // console.log(this.iconTrailing);
    // console.log(this.iconLeading);
    // console.log("----disable",this.disable)
=======

>>>>>>> working
  }

  onChange: any = () => {};
  onTouch: any = () => {};

  writeValue(value: any): void {
    if (value !== undefined) {
      this.fileData = value;
    }
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouch = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disable = isDisabled;
  }

  /**
   * Handles click
   * @param event 
   */
  handleClick(event: any) {
    if (!this.disable)
      this.onClick.emit(event);
  }

  handleFileClick(file: fileUploadDownload) {
    
    if (!this.disable)
      this.filePathClicked.emit(file);
      this.onTouch();
  }
  /**
   * Sizes  of hm button component
   */
  sizes: Sizes = {
    xs: 'px-3 py-1.5  text-xs',
    sm: 'px-3.5 py-2  text-sm',
    md: 'px-4 py-2  text-sm',
    lg: 'px-5 py-2  text-base',
    xl: 'px-8 py-2  text-base',
    xxl: 'px-16 py-2  text-base',
    xxxl: 'px-32 py-2  text-base',
    file: 'py-2 text-md'
  };
  /**
   * Varients  of hm button component
   */
  variants: Variant = {
    primary: 'bg-white  text-black ',
    secondary: ' text-gray-800 border border-gray-300 bg-white',
    plain: 'bg-white border-orbis-900 border text-orbis-900',
    secondary_color: 'bg-hmc-100 text-hmc-700 border-transparent',
    link_color: 'text-green-500 border-transparent dark:border-transparent shadow-none',
    link_gray: 'text-blue-700',
    link_lightgray: 'text-gray-500',
    danger: 'text-red-700',
    transparent: 'text-gray-900 border-transparent dark:border-transparent shadow-none',
    error: "text-red-700 bg-error-300 border border-red-800",
    success: "text-grey-900 bg-green-500",
    transfertoro: "text-blue-600 bg-error-300 border border-blue-700",


    green: 'text-green-500 border border-green-500 dark:border-green-500 shadow-none hover:shadow hover:text-black',
    secondary1: ' text-black border border-gray-300 bg-white',
    secondary2: ' text-black border border-gray-300 bg-gray-300',
    fileVariant: 'text-blue-500 bg-white underline border-transparent dark:border-transparent shadow-none'


  };
  /**
   * Prefix icon placement of hm button component
   */
  prefixIconPlacement: prefixIconPlace = {
    xs: "-ml-0.5 mr-2 h-4 w-4",
    sm: "-ml-1 mr-2 h-5 w-5",
    md: "-ml-1 mr-3 h-5 w-5",
    lg: "-ml-1 mr-3 h-5 w-5",
    xl: "-ml-1 mr-3 h-5 w-5",
  };
  /**
   * Suffix icon placement of hm button component
   */
  suffixIconPlacement: suffixIconPlace = {
    xs: "ml-2 -mr-0.5 h-4 w-4",
    sm: "ml-2 -mr-1 h-5 w-5",
    md: "ml-3 -mr-1 h-5 w-5",
    lg: "ml-3 -mr-1 h-5 w-5",
    xl: "ml-3 -mr-1 h-5 w-5",
  };
  /**
   * Icon bg of hm button component
   */
  iconBg: iconBg = {
    primary: 'text-white',
    secondary: 'text-gray-800',
    plain: 'text-gray-700',
    transparent: 'text-gray-700',
    error: "text-red-800",
    danger: 'text-red-700',
    success: "text-grey-900",
    fileVariant:"text-blue-500"

  };



}


interface Sizes {
  [key: string]: string,
  sm: string,
  xs: string,
  md: string,
  lg: string,
  xl: string
}
interface Variant {
  [key: string]: string,
  primary: string,
  secondary: string,
  plain: string,
  secondary_color: string
}
interface prefixIconPlace {
  [key: string]: string,
  xs: string,
  sm: string,
  md: string,
  lg: string,
  xl: string
}
interface suffixIconPlace {
  [key: string]: string,
  xs: string,
  sm: string,
  md: string,
  lg: string,
  xl: string
}
interface iconBg {
  [key: string]: string,
  primary: string,
  secondary: string,
  plain: string,
  danger: string,
}


