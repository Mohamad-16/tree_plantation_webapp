// Copyright 2023 HMSPL
/**
 * (HmCircularButton - TypeScript)
 *
 * @author COE
 */
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { HmImage } from '../HmImage/HmImage';
import { HmIcon } from '../HmIcon/HmIcon';
interface sizes {
  [key: string]: string;
  xs: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
}
interface variant {
  [key: string]: string;
  primary: string;
  secondary: string;
  plain: string;
}
interface iconPlacements {
  [key: string]: string;
  xs: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
}
interface iconBg {
  [key: string]: string;
  primary: string;
  secondary: string;
  plain: string;
}
@Component({
  selector: 'HmCircularButton',
  standalone: true,
  imports: [CommonModule, HmImage, HmIcon],
  templateUrl: './HmCircularButton.html',
})
export class HmCircularButton implements OnInit {
  name: string = 'HmCircularButton';
  @Input() size: string = ''; //for the size of {ex. xs |sm | md | lg | xl}
  @Input() variant: string = ''; //for the button variation {ex. plain | primary | secondary}
  @Input() isIcon: boolean = false; // boolean check icon{ex. true | false}
  @Input() icon: string = ''; // for getting source icon
  @Output() onButtonAction: EventEmitter<any> = new EventEmitter(); // emit the button action event


  ngOnInit(): void {
  }


  /**
   * Buttons click
   * @param event
  */
  buttonClick(event: any) {
    this.onButtonAction.emit(event);
  }

  /**
   * Icon list of hm circular button
   */
  IconList: any = {
    home: 'material-symbols:emergency-home'
  }

  /**
   * Sizes  of hm circular button component
   */
  sizes: sizes = {
    xs: 'p-1',
    sm: 'p-1.5',
    md: 'p-2',
    lg: 'p-2',
    xl: 'p-3',
  };
  /**
   * Variants  of hm circular button component
   */
  variants: variant = {
    primary: 'bg-hmc-600 border-transparent',
    secondary: 'bg-hmc-100 border-transparent',
    plain: 'bg-white border-gray-300',
  };
  /**
   * Icon placements of hm circular button component
   */
  iconPlacements: iconPlacements = {
    xs: 'h-4 w-4',
    sm: 'h-5 w-5',
    md: 'h-5 w-5',
    lg: 'h-5 w-5',
    xl: 'h-5 w-5',
  };
  /**
   * Icon bg of hm circular button component
   */
  iconBg: iconBg = {
    primary: 'text-white dark:text-darkhmc-300 dark:text-darkhmc-300',
    secondary: 'text-hmc-700 dark:text-darkhmc-300 dark:text-darkhmc-300',
    plain: 'text-gray-700 dark:text-darkhmc-300 dark:text-darkhmc-300',
  };

}
