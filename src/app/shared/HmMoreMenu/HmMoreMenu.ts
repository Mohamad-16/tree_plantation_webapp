// Copyright 2023 HMSPL
/**
 * (HmMoreMenu - TypeScript)
 *
 * @author COE
 */
import { CommonModule } from '@angular/common';
import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import { HmIcon } from '@app/shared/HmIcon/HmIcon';
import { HmAvatar } from '@app/shared/HmAvatar/HmAvatar';
import { HmLabel } from '@app/shared/HmLabel/HmLabel';
import { HmButton } from '../HmButton/HmButton';
import { CustomPop } from '../CustomPop/CustomPop';
@Component({
  selector: 'HmMoreMenu',
  standalone: true,
  imports: [CommonModule, HmIcon, HmAvatar, HmLabel, HmButton, CustomPop],
  templateUrl: './HmMoreMenu.html',
})
export class HmMoreMenu implements OnInit {
  isOpen: boolean = false;
  logout:boolean = false;
  @Input() sourceImageAvatar: any = {}
  @Input() menuPosition: string = '' // It contains menu position
  @Input() menuSizes: string = '' // It contains menu sizes
  @Input() menuIconSizes: string = '' // It contains menu iconSizes
  @Input() menucontainerWidthData: string = '' // It contains menuContainerWidthData
  @Input() menuVariants: string = '' //It contains menu variants
  @Input() menuIconColor: string = '' // It conatins menu IconColor
  @Input() type: string = '' //button[default]/avatar/icon
  @Input() iconLeading: string = ''; // icon before text
  @Input() iconTrailing: string = ''; // icon after text
  @Input() text: string = '' //button text
  @Input() list: Array<any> = [
    //values shows in menuList
  ];
  // profile structure = {
  //   "sourceImageAvatar":"",
  //   "title":"",
  //   "subTitle":""
  // }
  @Input() profile: any = {}
  @Output() onSelect: EventEmitter<any> = new EventEmitter();

  // common object for link size
  sizes: any = {
    xs: "px-3 py-1.5  text-xs",
    sm: "px-3.5 py-2  text-sm",
    md: "px-4 py-2  text-sm",
    lg: "px-5 py-2  text-base",
    xl: "px-6 py-3  text-base",
  };
  // common object for icon size
  iconSizes: any = {
    xs: "w-5 h-5",
    sm: "w-6 h-6",
    md: "w-6 h-7",
    lg: "w-8 h-8",
    xl: "w-9 h-9",
  };

  // common object for variant
  variants: any = {
    primary: "bg-orbis-900 text-white border-transparent dark:bg-darkhmc-800 dark:text-darkhmc-300",
    secondary: "bg-hmc-100 text-hmc-700 border-transparent dark:bg-darkhmc-800 dark:text-darkhmc-300",
    plain: "bg-gray-300 text-gray-900 border-gray-300 dark:bg-darkhmc-800 dark:text-darkhmc-300",
  };
  // common object for position of the menu
  position: any = {
    topLeft: "bottom-full right-0",
    topRight: "bottom-full left-0",
    bottomLeft: "right-0",
    bottomRight: "left-0",
  };
  // common object for icon color
  iconColor: any = {
    primary: "text-hmc-300",
    secondary: "text-hmc-600",
    plain: "text-gray-900",
  };
  // common object for Menu container width
  menuContainerWidthData: any = {
    xs: "w-44",
    sm: "w-56",
    md: "w-64",
    lg: "w-72",
    xl: "w-80",
  };

  constructor(private elementRef: ElementRef) { }
  ngOnInit(): void {

  }
  /**
   * To open the menuList
   */
  openMenu() {
    this.isOpen = !this.isOpen;
  }

  menulogOut(menu:any){
    this.logout = false;
    if(menu.date){
      this.logout = true;
      return;
    }
    if(menu.isConfirmed){      
      this.isOpen = !this.isOpen;
      const menuData = {
        "date": "/login",
        "label": "Logout",
        "icon": "i-[hm--logout01]"
      }
      this.onSelect.emit(menuData)
      return;
    } 
    this.logout = false;
  }

  menuOnClick(menu: any) {
    this.isOpen = !this.isOpen;
    this.onSelect.emit(menu)
  }
  /**
   * @param event - This function used to close the menu when clicking outside
   */
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.isOpen = false;
    }
  }
}