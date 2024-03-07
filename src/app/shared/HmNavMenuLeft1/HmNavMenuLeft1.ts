// Copyright 2023 HMSPL
/**
 * (HmNavMenuLeft1 - TypeScript)
 *
 * @author COE
 */
import { Component, Input, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Output, EventEmitter } from "@angular/core";
import { Router } from "@angular/router";
import { HmIcon } from "@app/shared/HmIcon/HmIcon";
import { HmMoreMenu } from "@app/shared/HmMoreMenu/HmMoreMenu";
import { ApiService } from "@app/api.service";
import CryptoJS from 'crypto-js';
interface MenuItem {
  name: string;
  link: string;
}

interface ExpandableItem {
  name: string;
  icon: string;
  children: MenuItem[];
  expanded: boolean;
}

@Component({
  selector: "HmNavMenuLeft1",
  standalone: true,
  imports: [CommonModule, HmIcon, HmMoreMenu],
  templateUrl: "./HmNavMenuLeft1.html",
})
export class HmNavMenuLeft1 implements OnInit {
  //common object for variant
  variantData: any = {
    plain: {
      root: "border-gray-300 bg-white",
      menu: {
        default:
          "text-gray-500  hover:text-gray-900 dark:bg-darkhmc-800 dark:text-darkhmc-300",
        current:
          " text-secondary-50 bg-green-500 font-semibold dark:bg-darkhmc-900 dark:text-darkhmc-300",
      },
      icon: {
        default:
          "text-gray-500 group-hover:text-gray-900 dark:group-hover:text-slate-300 dark:bg-darkhmc-800 dark:text-darkhmc-300",
        current: "text-secondary-50 dark:bg-darkhmc-800 dark:text-darkhmc-300",
      },
      badge: {
        default:
          "bg-gray-100 group-hover:bg-gray-200 dark:group-hover:text-slate-700 dark:bg-darkhmc-600 dark:text-darkhmc-300",
        current: "bg-white dark:bg-darkhmc-800 dark:text-darkhmc-300",
      },
      subMenu: {
        default:
          "text-gray-600  hover:text-gray-900 dark:bg-darkhmc-800 dark:text-darkhmc-300",
      },
    },
    primary: {
      root: "bg-hmc-700",
      menu: {
        default:
          "text-gray-600 hover:bg-hmc-300 hover:bg-opacity-75 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:hover:bg-darkhmc-800",
        current:
          "bg-green-500 text-grey-900 dark:bg-darkhmc-900 dark:text-darkhmc-300",
      },
      icon: {
        default:
          "text-gray-600 group-hover:text-hmc-400 dark:group-hover:text-slate-300 dark:bg-darkhmc-800 dark:text-darkhmc-300",
        current: "text-white-400 dark:bg-darkhmc-800 dark:text-darkhmc-300",
      },
      badge: {
        default:
          "bg-hmc-800 group-hover:bg-hmc-900 dark:group-hover:bg-slate-700 dark:bg-darkhmc-600 dark:text-darkhmc-300",
        current: "bg-hmc-600 dark:bg-darkhmc-800 dark:text-darkhmc-300 ",
      },
      subMenu: {
        default:
          "text-white hover:bg-hmc-500 hover:bg-opacity-75 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:hover:bg-darkhmc-500",
      },
    },
    secondary: {
      root: "bg-gray-800",
      menu: {
        default:
          "text-gray-300 hover:bg-gray-700 hover:text-white dark:bg-darkhmc-800 dark:text-darkhmc-300",
        current:
          "bg-gray-900 text-white dark:bg-darkhmc-900 dark:text-darkhmc-300",
      },
      icon: {
        default:
          "text-gray-400 group-hover:text-gray-300 dark:bg-darkhmc-800 dark:text-darkhmc-300",
        current: "text-gray-300 dark:bg-darkhmc-800 dark:text-darkhmc-300",
      },
      badge: {
        default:
          "bg-gray-900 group-hover:bg-gray-800 dark:group-hover:bg-slate-700 dark:bg-darkhmc-600 dark:text-darkhmc-300",
        current: "bg-gray-800 dark:bg-darkhmc-800 dark:text-darkhmc-300",
      },
      subMenu: {
        default:
          "text-gray-300 hover:bg-gray-700 hover:text-white dark:bg-darkhmc-800 dark:text-darkhmc-300",
      },
    },
  };
  @Input() menuList: any; //menu list in array format
  @Input() variant: string = "primary"; // primary | secondary | plain
  @Input() brandLogo: string = ""; // brand logo data in string
  @Input() profileName: string = ""; // profile name data in string
  @Input() profileEmail: string = ""; // profile email data in string
  @Input() profileImage: string =
    "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"; // profile image data in string

  @Input() isDarkMode: boolean = false;
  @Input() navVariant: string = "sidebar";
  @Input() navMoreMenu: any = [];
  @Output() onClick = new EventEmitter<any>(); // EventEmitter from parent

  currentTitle = ""; //Current menu indication variable

  currentMenuDataNarrow: any;
  currentMenuDataNarrowShow: any = false;
  constMenuList: any;
  menuListVary: any = [];
  firstData: any;
  // constructor(private router: Router) { }
  /**
   * expand row function if children exists
   * @param item
   */
  toggleExpandableItem(item: any, i: number) {
    if (item?.children.length == 0) {
      this.routingPage(item);
    } else {
      this.menuListVary[i].expanded = true;
      this.currentTitle = item.name;
      this.menuOnClickEvent(item);
    }
  }

  /**
   * this below function will excute for the routing purpose
   * @param item
   */
  routingPage(item: any) {
    this.router.navigateByUrl(item.href);
  }

  /**
   * this below function will exceute in first time
   */
  constructor(private router: Router, private apiService: ApiService) {}
  ngOnInit(): void {
    this.menuListVary = JSON.parse(JSON.stringify(Array.from(this.menuList)));
  
<<<<<<< HEAD
    const encryptedTitle = localStorage.getItem('activeMenu');
=======
    const encryptedTitle = sessionStorage.getItem('activeMenu');
>>>>>>> working
    let decryptedTitle = '';
  
    if (encryptedTitle) {
      const bytes = CryptoJS.AES.decrypt(encryptedTitle, 'secret passphrase');
      decryptedTitle = bytes.toString(CryptoJS.enc.Utf8);
    }
      
    // If decryptedTitle is not empty and it's a valid menu name, set it as currentTitle
    this.currentTitle = decryptedTitle && this.menuListVary.some((item:any) => item.name === decryptedTitle) 
                            ? decryptedTitle 
                            : this.menuListVary[0]["name"]; 
  
    // Set the currentTitle in the ApiService
    this.apiService.setCurrentTitle(this.currentTitle);
  
    // Other initialization code
    this.firstData = true;
    this.constMenuList = JSON.parse(JSON.stringify(Array.from(this.menuList)));
    this.currentMenuDataNarrow = this.menuListVary[0];
  }

  /**
   * menu onclick event
   * @param item
   */
  menuOnClickEvent(item: any) {
    this.onClick.emit(item);
    this.routingPage(item);
  }

  /**
   * Menus on click event emit
   * @param menu
   */
  menuOnClickEventEmit(menu: any) {
      this.currentTitle = menu.name;
      this.apiService.setCurrentTitle(this.currentTitle);
    this.onClick.emit(menu);
    menu.expanded = !menu.expanded;
  }

  menuOpen(menu: any) {
    if (menu.name == this.currentMenuDataNarrow.name) {
      if (this.currentMenuDataNarrowShow == true) {
        this.currentMenuDataNarrowShow=false;
        return
      }
      else{
        this.currentMenuDataNarrowShow=true;
        return
      }
      
    }
    this.menuListVary = this.constMenuList;
    this.currentTitle = menu["name"];

    if (menu.name == this.currentMenuDataNarrow.name) {
      if (this.firstData == true) {
        this.currentMenuDataNarrowShow = true;
        this.firstData = false;
      } else {
        if (this.currentMenuDataNarrowShow == true) {
          this.currentMenuDataNarrowShow = false;
        } else {
          this.currentMenuDataNarrowShow = true;
        }
      }
    } else {
      this.currentMenuDataNarrowShow = true;
      this.firstData = false;
    }

    
    if (menu.children.length == 0) {
      this.currentMenuDataNarrow = menu;


      this.router.navigateByUrl(menu.href);
    } else {
      this.currentMenuDataNarrow = menu;


      this.router.navigateByUrl(menu.children[0].href);
    }

  }

  subMenuClick(children: any) {

    const latestChildren = this.currentMenuDataNarrow.children.map(
      (data: any) => {
        if (data.name == children.name) {
          return { ...data, current: true };
        } else {
          return { ...data, current: false };
        }
      }
    );
    this.currentMenuDataNarrow.children = latestChildren;

    this.router.navigateByUrl(children.href);
  }
}
