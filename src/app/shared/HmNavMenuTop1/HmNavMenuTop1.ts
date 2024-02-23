// Copyright 2023 HMSPL
/**
 * (HmNavMenuTop1 - TypeScript)
 *
 * @author COE
 */
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HmInputBox } from '../HmInputBox/HmInputBox';
import { HmIcon } from '../HmIcon/HmIcon';
export interface IprofileDetails {
  profileImage: string;
  name: string;
  email: string;
  profileOptions: [
      {
          name: string;
          routerLink: string;
      },
      {
          name: string;
          routerLink: string;
      },
      {
          name: string;
          routerLink: string;
      }
  ];
}
export interface ImenuItems {
  name: string;
  icon: string;
  routerLink: string;
  current: boolean;
}

@Component({
    selector: 'HmNavMenuTop1',
  templateUrl:'./HmNavMenuTop1.html',
  standalone:true,
  imports:[CommonModule,HmInputBox]
})
export class HmNavMenuTop1 implements OnInit {
    showMenuItems: boolean = false;
    menulistData: any;
    profileData: any;
    @Input() brandLogo!: string; //Image src path
    @Input() menuList!: string; //nav menulist
    @Input() profileDetails!: string; //<IprofileDetails>{} //profile details for topnav
    @Input() isNotify!: boolean; //isNotify : true | false
    @Input() searchAlign!: string; //left |right

    @Input() searchInput!: any// //its contain a menu search input props
    @Input() menuIcons!: any; // its contain a menu icon list  like '{icon :'iconamoon:profile-fill'}'
    @Output() menuEvent: EventEmitter<any> = new EventEmitter();
    @Output() onSelect: EventEmitter<any> = new EventEmitter();

    constructor() { }

    ngOnInit(): void {
        this.menulistData = this.menuList;
        this.profileData = this.profileDetails;
        this.menuIcons = this.menuIcons;
    }

    /**
     * Shows menu fun
     * @param event 
     */
    showMenuFun(event: any) {
        this.showMenuItems = !this.showMenuItems;
    }

    /**
     * Gets menu data
     * @param event 
     */
    getMenuData(event: any) {
        this.onSelect.emit(event)
    }

    /**
     * Gets menu icon
     * @param event 
     */
    getMenuIcon(event: any) {
        // console.log('event', event)
    }
    logoutModal(){
        
    }
}
