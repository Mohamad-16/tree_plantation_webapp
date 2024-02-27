import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { HmIcon } from '@app/shared/HmIcon/HmIcon';
import { HmImage } from '@app/shared/HmImage/HmImage';

@Component({
  selector: 'HmBadge',
  templateUrl: './HmBadge.html',
  styleUrls: ['./HmBadge.css'],
  standalone: true,
  imports: [CommonModule, HmIcon, HmImage]
})
export class HmBadge {
  @Input() size: string = 'xs'; // it defines Badge size
  @Input() text: any = ''; // it defines Badge Text
  @Input() icon: any = {}; // Icon
  @Input() variant: string = 'primary'; // primary | secondary | plain
  @Input() isNotification: boolean = true; // Notification Icon
  @Input() action: any = {}; // Close Icon
  @Input() border: boolean = false; // Border for Badge
  @Input() image: any = ''; // Border for Badge

  /**
   * Sizes  of hm badge
   */
  sizes: sizes = {
    xs: ' px-2.5 py-0.5 text-xs ',
    sm: 'px-3 py-0.5 text-sm',
  };

  /**
   * Icon size of hm badge
   */
  iconSize: iconSize = {
    xs: ' h-3 w-3',
    sm: ' h-4 w-4',
  };

  /**
   * Notify sizes of hm badge
   */
  notifySizes: notifySizes = {
    xs: 'h-2 w-2',
    sm: 'h-2.5 w-2.5',
  };

  /**
   * Icon variants of hm badge
   */
  iconVariants: iconVariant = {
    primary: 'text-white',
    secondary: 'text-hmc-700',
    plain: 'text-gray-700'
  };

  /**
   * Variants  of hm badge
   */
  variants: variants = {
    primary: 'bg-orange-100 text-orange-500 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:hover:bg-darkhmc-900',
    secondary: 'bg-red-100 text-red-500 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:hover:bg-darkhmc-900',
    plain: 'bg-gray-100  text-gray-700 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:hover:bg-darkhmc-900',
    lightblue: 'bg-lightblue-50 text-lightblue-700',
    success: 'bg-success-50 text-success-700',
    error: 'bg-error-50 text-error-700',
    danger:'bg-red-50 text-red-700',
    noIssue : 'bg-green-50 text-green-700',
    warning:'bg-warning-50 text-warning-700'
  };

  /**
   * Set borders of hm badge
   */
  setBorders: setBorder = {
    primary: 'border border-white',
    secondary: 'border border-hmc-700',
    plain: 'border border-gray-700',
  };

  /**
   * Notify backgrounds of hm badge
   */
  notifyBackgrounds: notifyBackground = {
    primary: 'bg-white ',
    secondary: 'bg-hmc-700',
    plain: 'bg-gray-700',
  };
}

interface sizes {
  [xs: string]: string;
  sm: string;
}

interface iconSize {
  [xs: string]: string;
  sm: string;
}

interface notifySizes {
  [xs: string]: string;
  sm: string;
}

interface iconVariant {
  [primary: string]: string;
  secondary: string;
  plain: string;
}

interface variants {
  [primary: string]: string;
  secondary: string;
  plain: string;
}

interface setBorder {
  [primary: string]: string;
  secondary: string;
  plain: string;
}

interface notifyBackground {
  [primary: string]: string;
  secondary: string;
  plain: string;
}

