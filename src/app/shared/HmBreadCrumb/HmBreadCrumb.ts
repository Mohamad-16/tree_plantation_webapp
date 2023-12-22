import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { HmIcon } from '@app/shared/HmIcon/HmIcon';

@Component({
  selector: 'HmBreadCrumb',
  templateUrl: './HmBreadCrumb.html',
  styleUrls: ['./HmBreadCrumb.css'],
  standalone: true,
  imports: [CommonModule, HmIcon]
})
export class HmBreadCrumb {
  @Input() size: string = 'sm'; // "xs" | "sm"[default] | "md" | "lg" | "xl"
  @Input() breadCrumbIcon: string = 'primary'; // "default" | "primary"
  @Input() breadCrumbList: Array<any> = []; // Breadcrumb Data
  @Input() variant: string = 'primary'; // primary[default] | secondary
  @Input() icon: string = ''; // icon preview
  @Input() isIcon: boolean = false; // check the icon is present
  @Output() onSelect: EventEmitter<any> = new EventEmitter(); // for emit the change event
  pagesData: Array<any> = [];

  constructor() { }

  ngOnInit(): void {
    if (this.breadCrumbList) {
      this.pagesData = this.breadCrumbList;
    }
  }

  /**
   * Changes link
   * @param item
   */
  selectPage(item: any) {
    this.onSelect.emit(item);
  }

  /**
   * Sizes  of hm bread crumb component
   */
  sizes: Sizes = {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-md',
    lg: 'text-lg',
    xl: 'text-xl',
  };

  /**
   * Bread crumb type of hm bread crumb component
   */
  breadCrumbType: BreadCrumbType = {
    default: 'material-symbols:chevron-right-rounded',
    primary: 'fluent:slash-forward-16-regular',
  };

  /**
   * Variant data of hm bread crumb component
   */
  variantData: VariantData = {
    primary: 'text-gray-500 hover:text-gray-700 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:text-darkhmc-300',
    secondary: 'text-blue-500 hover:text-blue-700 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:text-darkhmc-300',
  };
}

interface Sizes {
  [key: string]: string;
}
interface BreadCrumbType {
  [key: string]: string;
}
interface VariantData {
  [key: string]: string;
}
