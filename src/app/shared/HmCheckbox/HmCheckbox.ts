// Copyright 2023 HMSPL

/**
 * (HmCheckbox - TypeScript)
 *
 * @author COE
 */

import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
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
  imports: [CommonModule, HmLabel]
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

  /**
   * Determines emit the checkbox event
   * @param event
   */
  checkBoXEvnt(event: any) {
    this.onChange.emit(event);
  }
  varients: Varient = {
    primary: 'text-gray-100 dark:border-darkhmc-600 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:focus:bg-slate-600 dark:focus:ring-slate-600',
    secondary: 'text-green-700 border border-green-700 dark:border-darkhmc-600 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:focus:bg-slate-600 dark:focus:ring-slate-600',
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
