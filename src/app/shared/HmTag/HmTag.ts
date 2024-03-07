// Copyright 2023 HMSPL
/**
 * (HmTag - TypeScript)
 *
 * @author COE
 */
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { HmIcon } from '../HmIcon/HmIcon';

@Component({
  selector: 'HmTag',
  standalone: true,
  imports: [CommonModule, HmIcon],
  templateUrl: './HmTag.html',
  styleUrls: ['./HmTag.css']
})
export class HmTag implements OnInit {
  isRemoved: boolean = false;
  @Input() border: boolean = false;  // it defines a badge border
  @Input() text: string = ''; // it contain badge text
  @Input() size: string = 'xs'; // it defines size
  @Input() variant: string = 'primary'; // it defines tagVariant
  @Input() iconVariant: string = 'primary'; // it defines iconVariant
  @Input() isNotification: boolean = false; // shows and hide a notification
  @Input() setBorder: boolean = false;
  @Output() onRemove: EventEmitter<any> = new EventEmitter();

  /**
   * Sizes  of hm tag component
   */
  sizes: sizes = {
    xs: " px-2.5 py-0.5 text-xs ",
    sm: "px-3 py-0.5 text-sm",
  }
  /**
   * Icon size of hm tag component
   */
  iconSize: iconSize = {
    xs: " h-3 w-3",
    sm: " h-4 w-4",
  }

  /**
   * Notify sizes of hm tag component
   */
  notifySizes: notifySizes = {
    xs: "h-2 w-2",
    sm: "h-2.5 w-2.5",
  }

  /**
   * Icon variants of hm tag component
   */
  iconVariants: iconVariant = {
    primary: "text-white",
    secondary: "text-hmc-700",
    plain: "text-gray-700",
  }

  /**
   * Variants  of hm tag component
   */
  variants: variants = {
    primary: "bg-hmc-600 text-white dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:hover:bg-darkhmc-900",
    secondary: "bg-hmc-100 text-hmc-700 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:hover:bg-darkhmc-900",
    plain: "bg-gray-100  text-gray-700 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:hover:bg-darkhmc-900",
  }

  /**
   * Set borders of hm tag component
   */
  setBorders: setBorder = {
    primary: "border border-white",
    secondary: "border border-hmc-700",
    plain: "border border-gray-700",
  }

  /**
   * Notify backgrounds of hm tag component
   */
  notifyBackgrounds: notifyBackground = {
    primary: "bg-white ",
    secondary: "bg-hmc-700",
    plain: "bg-gray-700",
  }
  constructor() { }

  ngOnInit(): void {
  }

  /**
   * Removes badge
   */
  removeBadge() {
    this.text = '';
<<<<<<< HEAD
    // console.log('removeActionBtnBatch', this.text);
=======
>>>>>>> working
    this.onRemove.emit(this.isRemoved);
  }

}
interface sizes {
  [xs: string]: string;
  sm: string,
}

interface iconSize {
  [xs: string]: string;
  sm: string,
}

interface notifySizes {
  [xs: string]: string;
  sm: string,
}

interface iconVariant {
  [primary: string]: string;
  secondary: string,
  plain: string
}

interface variants {
  [primary: string]: string;
  secondary: string,
  plain: string
}

interface setBorder {
  [primary: string]: string;
  secondary: string,
  plain: string
}

interface notifyBackground {
  [primary: string]: string;
  secondary: string,
  plain: string
}
