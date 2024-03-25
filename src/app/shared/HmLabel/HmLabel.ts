// Copyright 2023 HMSPL
/**
 * (HmLabel - TypeScript)
 *
 * @author COE
  */
  import { Component, EventEmitter, Input, OnInit, Output, forwardRef } from '@angular/core';
  import { CommonModule } from '@angular/common';
  import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

  @Component({
    selector: 'HmLabel',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './HmLabel.html',
    providers: [
      {
        provide: NG_VALUE_ACCESSOR,
        useExisting: forwardRef(() => HmLabel),
        multi: true
      }
    ]
  })


  export class HmLabel implements ControlValueAccessor, OnInit {
    @Input() text: string = ''; // Label text
    @Input() mandatory:boolean = false;
    @Input() transform: string = 'normal'; // Textstyle of Label => capitalize | uppercase | lowercase | normal
    @Input() fontSize: string = 'sm'; // Fontsize of the Lable => xs | sm | base | lg | xl | xxl | xxxl | xxxxl | xxxxxl | xxxxxxl | xxxxxxxl | xxxxxxxxl | xxxxxxxxxl
    @Input() textColor: string = ''; // Color of Label Text
    @Input() fontStyle: string = ''; // Style containing Italic | non-Italic
    @Input() fontWeight: string = '500'; // 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900
    @Output() onClick: EventEmitter<any> = new EventEmitter();


    constructor() {


    }

    writeValue(value: any): void {
      this.text = value;
    }

    registerOnChange(fn: any): void {
      this.onChange = fn;
    }

    registerOnTouched(fn: any): void {
      this.onTouched = fn;
    }

    setDisabledState(isDisabled: boolean): void {
      // Implement if needed
    }
    
    onChange: any = () => { };
    onTouched: any = () => { };

    ngOnInit(): void {

    }
    /**
     * Transform types of hm label
     */
    transformTypes: transformTypes = {
      capitalize: "capitalize",
      uppercase: "uppercase",
      lowercase: "lowercase",
      normal: "normal-case",
    };

    /**
     * Font sizes of hm label
     */
    fontSizes: fontSizes = {
      xs: "text-xs",
      sm: "text-sm",
      base: "text-base",
      lg: "text-lg",
      xl: "text-xl",
      xxl: "text-2xl",
      xxxl: "text-3xl",
      xxxxl: "text-4xl",
      xxxxxl: "text-5xl",
      xxxxxxl: "text-6xl",
      xxxxxxxl: "text-7xl",
      xxxxxxxxl: "text-8xl",
      xxxxxxxxxl: "text-9xl"
    };

    /**
     * Font weights of hm label
     */
    fontWeights: any = {
      100: "font-thin",
      200: "font-extralight",
      300: "font-light",
      400: "font-normal",
      500: "font-medium",
      600: "font-semibold",
      700: "font-bold",
      800: "font-extrabold",
      900: "font-black",
    };

    /**
     * Emits data
     * @param event 
     */
    emitData(event: Event): void {
      this.onClick.emit(event);
    }
  }

  interface transformTypes {
    [capitalize: string]: string;
    uppercase: string;
    lowercase: string;
    normal: string;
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

  interface fontWeights {
    [key: string]: string;
    100: string;
    200: string;
    300: string;
    400: string;
    500: string;
    600: string;
    700: string;
    800: string;
    900: string;
  }
