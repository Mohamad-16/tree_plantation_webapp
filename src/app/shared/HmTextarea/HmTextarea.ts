// Copyright 2023 HMSPL
/**
 * (HmTextarea - TypeScript)
 *
 * @author COE
 */
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HmLabel } from '../HmLabel/HmLabel';

@Component({
  selector: 'HmTextarea',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, HmLabel],
  templateUrl: './HmTextarea.html',
  styleUrls: ['./HmTextarea.css']
})
export class HmTextarea implements OnInit {
  @Input() value: any; // input value for textarea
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
  /**
   * Determines whether value change on
   * @param [newValue] 
   */

  ngOnInit(): void {
    this.onEmittedFormControl.emit(this.control);
    // console.log();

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