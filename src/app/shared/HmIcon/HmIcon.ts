// Copyright 2023 HMSPL
/**
 * (HmIcon - TypeScript)
 *
 * @author COE
 */
import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import 'iconify-icon';
@Component({
  selector: 'HmIcon',
  templateUrl: './HmIcon.html',
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  standalone: true,
})
export class HmIcon implements OnInit {
  @Input() icon: string = ''; // icon name 
  @Input() size: string = 'base';  //it's for icon size  {ex. xs | sm | base | lg | xl | xxl | xxxl upto xxxxxxl}
  @Input() color: string = ''; // icon color {ex. primary | secondary | plain}
  @Output() onClick: EventEmitter<any> = new EventEmitter();

  isIconify:boolean = true;

  
  ngOnInit() {
<<<<<<< HEAD
    // console.log(this.icon);
    let iconIdentify = this.icon.substring(3,5);
    if(iconIdentify == 'hm'){
      this.isIconify = false
=======
    if (typeof this.icon === 'string' && this.icon.length >= 5) {
      let iconIdentify = this.icon.substring(3, 5);
      if (iconIdentify === 'hm') {
        this.isIconify = false;
      }
>>>>>>> working
    }
  }
  
  /**
   * Icon list of hm icon component
   */
  IconList: IconList = {
    user: 'material-symbols:emergency-home'
  };

  /**
   * Icon sizes of hm icon component
   */
  iconSizes: iconSizes = {
    xs: "text-xs",
    sm: "text-sm",
    base: "text-base",
    lg: "text-lg",
    xl: "text-xl",
    xxl: "text-2xl",
    xxxl: "text-3xl",
    xxxxl: "text-4xl",
    xxxxxl: "text-5xl",
    xxxxxxl: "text-6xl"
  };

  /**
   * Variants  of hm icon component
   */
  variants: variant = {
    primary: 'text-hmc-700 border-transparent',
    secondary: 'text-gray-600 border-transparent',
    plain: 'bg-transparent text-gray-400',
  };

  /**
   * Icons click
   * @param event 
   */
  iconClick(event: any) {
    this.onClick.emit(event);
  }
}

interface IconList {
  [key: string]: string;
}

interface iconSizes {
  [key: string]: string;
}

interface variant {
  [key: string]: string;
}