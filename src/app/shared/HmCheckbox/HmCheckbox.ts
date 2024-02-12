// Copyright 2023 HMSPL

/**
 * (HmCheckbox - TypeScript)
 *
 * @author COE
 */

import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output, forwardRef } from '@angular/core';
import { FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import { HmLabel } from '@app/shared/HmLabel/HmLabel';
interface IdirectionsType {
  [row: string]: string;
  column: string;
}
interface IalignmentType {
  [left: string]: string;
  right: string;
}

@Component({
  selector: 'HmCheckbox',
  templateUrl: './HmCheckbox.html',
  standalone: true,
  imports: [CommonModule, HmLabel, FormsModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => HmCheckbox),
      multi: true
    }
  ]
})
export class HmCheckbox implements OnInit {
  @Input() description!: string; //for getting the checkbox for description
  @Input() direction!: string; // direction : 'row | 'column'
  @Input() inputList!: Array<any>; //for getting the checkbox data
  @Input() alignment!: string; //alignment : 'right | left'
  @Input() label: any = {}; //for getting the label for checkbox
  @Input() topLabel: any = {};
  @Input() variant: any = 'primary';
  @Input() postion: any = 'right';
  @Input() value: boolean = false;
  @Output() onChange:EventEmitter<any> = new EventEmitter();
  inputData: any;
  alignmentsType: IalignmentType = {
    right: 'right',
    left: 'left',
  };
  directionsType: IdirectionsType = {
    row: 'row',
    column: 'column',
  };
  onTouch: (newValue: Object | string) => void = () => { };

  writeValue(value: any) {
    this.value = value;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouch = fn;
  }


  /**
   * Determines emit the checkbox event
   * @param event
   */
  checkBoXEvnt(event: any) {

    // const target = event.target as HTMLInputElement;
    // this.value = target.checked;

    this.value= event
    console.log("Checkbox",this.value,event)


    this.onChange.emit(this.value);
  }
  varients: Varient = {
    primary: 'text-grey-100 dark:border-darkhmc-600 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:focus:bg-slate-600 dark:focus:ring-slate-600',
    secondary: 'text-primary-700 dark:border-darkhmc-600 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:focus:bg-slate-600 dark:focus:ring-slate-600',
    plain: 'bg-white text-gray-400 hover:text-gray-500 dark:border-darkhmc-600 dark:bg-darkhmc-800 dark:focus:bg-slate-600 dark:text-darkhmc-300 dark:focus:ring-slate-600',
    secondary_color: 'text-green-300 dark:border-darkhmc-600 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:focus:bg-slate-600 dark:focus:ring-slate-600',
  };
  constructor() {}

  ngOnInit(): void {
    if (this.inputList) {
      this.inputData = this.inputList;
    }
    console.log(this.label);
  }
}
interface Varient {
  [key: string]: string;
  primary: string;
  secondary: string;
  plain: string;
  secondary_color: string;
}