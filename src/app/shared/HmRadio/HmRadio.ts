// Copyright 2023 HMSPL
/**
 * (HmRadio - TypeScript)
 *
 * @author COE
 */

import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { HmLabel } from '../HmLabel/HmLabel';
@Component({
  standalone: true,
  imports: [CommonModule, HmLabel],
  selector: 'HmRadio',
templateUrl:'HmRadio.html',
styleUrls:['./HmRadio.css']
})
export class HmRadio implements OnInit {
  @Input() label!: string;
  @Input() description!: string;
  @Input() direction: string='row';
  @Input() inputList: Array<{ title: string; description: string; checked: boolean }> = [];
  @Output() onSelect: EventEmitter<any> = new EventEmitter();
  @Input() variant: string='primary';
  @Input() disable:boolean = false;
  @Input() uniqueIdentifier:string = 'radio';

  constructor() { }
  ngOnInit(): void { }

  /**
   * Gets radio event
   * @param event 
   */
  getRadioEvent(event: any) {
    this.onSelect.emit(event);
  }

  /**
   * Varients  of hm radio
   */
  varients: Varient = {
    primary: 'text-grey-100 border-transparent dark:border-darkhmc-600 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:focus:ring-slate-600',
    secondary: 'text-hmc-700 border-transparent dark:border-darkhmc-600 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:focus:ring-slate-600',
    plain: 'bg-white text-hmc-500 hover:text-gray-500 dark:border-darkhmc-600 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:focus:ring-slate-600',
    secondary_color: 'text-green-300 border-transparent dark:border-darkhmc-600 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:focus:ring-slate-600',
  };
}

interface Varient {
  [key: string]: string;
  primary: string;
  secondary: string;
  plain: string;
  secondary_color: string;
}
