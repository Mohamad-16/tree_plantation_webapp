// Copyright 2023 HMSPL
/**
 * (HmTextarea - TypeScript)
 *
 * @author COE
 */
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output, forwardRef } from '@angular/core';
import { ControlValueAccessor, FormControl, FormsModule, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { HmLabel } from '../HmLabel/HmLabel';

@Component({
  selector: 'HmTextarea',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, HmLabel],
  templateUrl: './HmTextarea.html',
  styleUrls: ['./HmTextarea.css'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => HmTextarea),
      multi: true
    }
  ]

})
export class HmTextarea implements OnInit,ControlValueAccessor  {
  
  @Input() isRequired : boolean = false
  @Input() requiredMsg : any = ''
  @Input() disable: boolean = true;
  @Input() value: any =''; // input value for textarea
  @Input() rows: string = '3'; // number of rows for text-area
  @Input() column: string = ''; // number of columns for text-area
  @Input() label: string = ''; // label for text-area
  @Input() placeHolder: string = ''; // placeholder for the text-area
  @Input() control: FormControl = new FormControl(''); // formControl for Textarea
  @Output() onEmittedFormControl: EventEmitter<any> = new EventEmitter(); // textarea value to be emitted
  onChange: (newValue: Object | string) => void = () => { };
  @Output() onTextChange: EventEmitter<any> = new EventEmitter();
  @Output() onBlur: EventEmitter<any> = new EventEmitter();
  @Output() onFocus: EventEmitter<any> = new EventEmitter();
  @Output() onKeyup = new EventEmitter();
  @Input() textareaHeight: number=100;
  @Input() isDisabled: boolean = false; 
  onTouched: any = () => { };

  constructor(private cdr: ChangeDetectorRef) { }
  /**
   * Determines whether value change on
   * @param [newValue] 
   */
  writeValue(obj: any): void {
    if (obj !== undefined && obj !== null) {
      this.control.setValue(obj);
    } else {
      this.control.setValue('');
    }
  }
  
  
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled = isDisabled;
    if (this.control) {
      if (isDisabled) {
        this.control.disable();
      } else {
        this.control.enable();
      }
    }
    
    this.cdr.detectChanges(); // Trigger change detection
  }

  ngOnInit(): void {
    this.control = new FormControl({ value: this.value, disabled: this.isDisabled });
  
    this.onEmittedFormControl.emit(this.control);
  }

  
  onValueChange(newValue: any) {
    if (newValue !== undefined && newValue !== null) {
      if (this.value === undefined || this.value === null) {
        this.value = newValue;
      } else if (newValue.length <= 6) {
        this.value = newValue;
      }
      this.onChange(this.value);

      this.onTextChange.emit(newValue);
    }
  }
  

  onKeyupChange(events: any) {
    this.onKeyup.emit(events);
  }
  onBlurChange(events: any) {
    this.onBlur.emit(events);
  }
  onFocusChange(events: any) {
    this.onFocus.emit(events)
  }
}