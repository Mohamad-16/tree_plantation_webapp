// Copyright 2023 HMSPL
/**
 * (HmInputBox - TypeScript)
 *
 * @author COE
 */
import { CommonModule } from "@angular/common";
import { ChangeDetectorRef, Component, forwardRef } from "@angular/core";
import { EventEmitter, Input, OnInit, Output } from "@angular/core";
import { HmIcon } from "@app/shared/HmIcon/HmIcon";
import { HmLabel } from "@app/shared/HmLabel/HmLabel";
import {
  ControlValueAccessor,
  FormsModule,
  NG_VALUE_ACCESSOR,
} from "@angular/forms";
import { HmDropdown } from "../HmDropdown/HmDropdown";

@Component({
  selector: "HmInputBox",
  templateUrl: "./HmInputBox.html",
  standalone: true,
  imports: [CommonModule, HmLabel, HmIcon, FormsModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => HmInputBox),
      multi: true,
    },
  ],
})
export class HmInputBox implements OnInit, ControlValueAccessor {
  writeValue(value: any) {
    this.value = value;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouch = fn;
  }

  @Input() inputType = "text"; // text | date | number | email | password -its defines input type
  @Input() label: string = "";
  @Input() requiredLabel: string = "";
  @Input() color: string = "text-gray-700"; // It contains a lable text
  @Input() borderColor: string = ""; // Border color
  @Input() placeHolder: string = ""; // It contains a placeholder text
  @Input() helpText: string = ""; // It contains extra details about onKeyup
  @Input() leadingIcon: string = ""; // It contains a icon
  @Input() trailingIcon: string = ""; // It contains a icon
  @Input() value: any;
  @Input() isRequired: boolean = false;
  @Input() mandatory: boolean = false;
  @Input() requiredMsg: any = "";
  @Input() minLength!: any;
  @Input() maxLength!: any  ;
  @Input() restrictNumberInput: boolean = false;
  @Input() restrictFirstNumber: boolean= false
  @Input() autoComplete: string = "off";
  @Input() disable: boolean = false;
  @Output() onKeyup = new EventEmitter();
  @Output() onKeychange = new EventEmitter();
  @Output() onFocus = new EventEmitter();
  @Output() onBlur = new EventEmitter();
  @Output() onKeyInput = new EventEmitter();
  @Output() onInputvalueChange = new EventEmitter();
  @Output() onIconClicked = new EventEmitter();

  onChange: (newValue: Object | string) => void = () => {};
  onTouch: (newValue: Object | string) => void = () => {};

  constructor(private cdr: ChangeDetectorRef) {}

  showPassword: boolean = false;

  ngOnInit() {}

  /**
   * Determines whether value change on

   */

  // onValueChange(newValue: any) {

  //   if (newValue === undefined) {
  //     this.onChange(this.value);
  //   } else {
  //     this.onChange(newValue);
  //     this.value = newValue;
  //   }
  //   this.onInputvalueChange.emit(newValue);
  // }

  onValueChange(newValue: any) {
    let convertedValue: number | null;

    if (this.inputType === "number") {
      if (typeof newValue === "string" && !isNaN(parseFloat(newValue))) {
        convertedValue = parseFloat(newValue);
      } else {
        convertedValue = null; // Invalid input for number type
      }
    } else {
      convertedValue = newValue;
    }

    this.onChange(convertedValue as string | Object);
    this.value = convertedValue;
    this.onInputvalueChange.emit(convertedValue as string | Object);
  }

 

  onKeyDown(event: KeyboardEvent) {
    if (this.restrictNumberInput || this.restrictFirstNumber) {
      // Allow backspace, delete, and arrow keys
      if (
        event.key === 'Backspace' ||
        event.key === 'Delete' ||
        event.key === 'ArrowLeft' ||
        event.key === 'ArrowRight'
      ) {
        return;
      }
  
      // Get the current input value and the new character being entered
      const inputElement = event.target as HTMLInputElement;
      const currentValue = inputElement.value;
      const newValue = currentValue + event.key;
  
      // Check if the newValue is a valid number
      const isValidNumber = /^[0-9]$/.test(event.key);
  
      // Check the conditions to restrict the input
      const isFirstDigitInRange = /^[0-5]$/.test(newValue[0]);
      const isSecondDigitInRange = isFirstDigitInRange && /^[0-9]$/.test(newValue[1]);
  
      // Prevent input if maximum length is reached
      if (newValue.length > this.maxLength) {
        event.preventDefault();
        return;
      }
  
      // If the conditions are not met, prevent the default action (input)
      if (this.restrictNumberInput && isValidNumber) {
        event.preventDefault();
      }
  
      if (this.restrictFirstNumber && isFirstDigitInRange) {
        event.preventDefault();
      }
    }
  }
  
  
  

  onKeyupChange(events: any) {
    this.onKeyup.emit(events);
    this.cdr.detectChanges();
  }
  onBlurChange(events: any) {
    this.onBlur.emit(events);
  }
  onFocusChange(events: any) {
    this.onFocus.emit(events);
  }
  onInputChange(event: any) {
    this.onKeyInput.emit(event);
  }

  iconClick(event: Event) {
    event.stopPropagation();
    this.onIconClicked.emit(event);
    this.showPassword = !this.showPassword;
  }
  onClickIcon(event: Event): void {
    this.showPassword = !this.showPassword;
  }
}
