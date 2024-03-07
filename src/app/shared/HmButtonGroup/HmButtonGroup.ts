// Copyright 2023 HMSPL
/**
 * (HmButtongroup - TypeScript)
 *
 * @author COE
 */
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { HmIcon } from '../HmIcon/HmIcon';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

interface Sizes {
  [key: string]: string;
  sm: string;
  xs: string;
  md: string;
  lg: string;
  xl: string;
}
interface Variant {
  [key: string]: string;
  primary: string;
  secondary: string;
  plain: string;
}

@Component({
  selector: 'HmButtonGroup',
  standalone: true,
  imports: [CommonModule, HmIcon],
  templateUrl: './HmButtonGroup.html',
})
export class HmButtonGroup implements OnInit {
  @Input() size: string = ''; //for the size of {ex. xs |sm | md | lg | xl}
  @Input() variant: string = ''; //for the button variation {ex. plain | primary | secondary}
  @Input() buttonGroupData: Array<any> = [];// for assign a array value
  @Output() onClick: EventEmitter<any> = new EventEmitter<any>(); // emit the click event
  @Input() type :string='' //false -'text only'|| leading-'text with icon' || only-'icon only'
  constructor() { }
  
  isRtl:any
  private unsubscribe$ = new Subject();

  ngOnInit(): void {    
<<<<<<< HEAD
    // console.log('isRtl',this.isRtl)    
    
    // console.log(this.buttonGroupData);
=======

>>>>>>> working
  }

  /**
   * Sizes  of hm button group component
   */
  sizes: Sizes = {
    xs: 'px-3 py-1.5  text-xs',
    sm: 'px-3.5 py-2  text-sm',
    md: 'px-4 py-2  text-sm',
    lg: 'px-5 py-2  text-base',
    xl: 'px-6 py-3  text-base',
  };

  /**
   * Variants  of hm button group component
   */
  variants: Variant = {
    primary: "bg-hmc-600 text-white  border border-hmc-300 hover:bg-hmc-700  focus:border-hmc-500 focus:outline-none focus:ring-1 focus:ring-hmc-500",
    secondary: "bg-hmc-100 text-hmc-700  border border-hmc-600 hover:bg-hmc-300 focus:border-hmc-500 focus:outline-none focus:ring-1 focus:ring-hmc-500",
    plain: "bg-gray-100  text-gray-700 border border-gray-300 hover:bg-gray-50 focus:border-gray-500 focus:outline-none focus:ring-1 focus:ring-gray-500",
  };

  /**
   * Buttonclicks event
   * @param event
   */
  buttonclickEvent(event: any, item: any) {
    this.onClick.emit({ event, item });
  }
}
