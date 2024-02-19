import { ChangeDetectorRef, Component,ElementRef, HostListener, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router } from "@angular/router";
import { ApiService } from "@app/api.service";

 
@Component({
  selector: "layout-component, LayoutComponent",
  templateUrl:'./Layout.component.html',styleUrls: ['./Layout.component.css']})
export class LayoutComponent implements OnInit {
  saplingManagementIcon = `<svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
  <g clip-path="url(#clip0_45_44192)">
  <path fill-rule="evenodd" clip-rule="evenodd" d="M2.75093 19.4198C2.52537 19.4198 2.375 19.5702 2.375 19.7957V23.6678C2.375 23.8934 2.52537 24.0438 2.75093 24.0438H20.9461C21.1716 24.0438 21.322 23.8934 21.322 23.6678V19.7957C21.322 19.5702 21.1716 19.4198 20.9461 19.4198H12.2244V9.64553L13.1643 9.60793C16.7356 9.49515 19.6303 6.60047 19.7055 3.0667L19.7431 1.75093C19.7431 1.63815 19.7055 1.56297 19.6303 1.48778C19.5551 1.41259 19.4424 1.375 19.3672 1.375L18.0514 1.41259C14.48 1.52537 11.5854 4.42006 11.5102 7.95383L11.4726 9.26959V10.9613C10.3824 8.78088 8.20196 7.27715 5.60802 7.20196L4.29226 7.16437C4.17948 7.16437 4.10429 7.20196 4.02911 7.27715C3.95392 7.35233 3.91633 7.46511 3.91633 7.5403L3.95392 8.85607C4.0667 12.4274 6.96138 15.3221 10.4952 15.3973L11.435 15.4349V19.3822H2.75093V19.4198ZM18.089 2.12687C14.9312 2.23965 12.3748 4.79599 12.262 7.95383L12.2244 8.89366L13.1643 8.85607C16.3221 8.74329 18.8785 6.18694 18.9912 3.02911L19.0288 2.08927L18.089 2.12687ZM10.5327 14.683C7.37491 14.5702 4.81856 12.0139 4.70578 8.85607L4.66819 7.91623L5.60802 7.95383C8.76586 8.06661 11.3222 10.623 11.435 13.7808L11.4726 14.7206L10.5327 14.683ZM3.12687 23.2919H20.5326V20.1716H3.12687V23.2919Z" fill="black"/>
  <path fill-rule="evenodd" clip-rule="evenodd" d="M19.3672 1C19.5351 1 19.7454 1.07251 19.8955 1.22261C19.9552 1.28234 20.0149 1.35698 20.0576 1.45295C20.101 1.55056 20.1181 1.65078 20.1181 1.75093V1.76165L20.0804 3.07468L20.0804 3.07598C20.0002 6.81152 16.9437 9.86292 13.1777 9.98269L13.1761 9.98275L12.5994 10.0058V19.0448H20.9461C21.1441 19.0448 21.3382 19.1124 21.4838 19.258C21.6294 19.4036 21.697 19.5977 21.697 19.7957V23.6678C21.697 23.8658 21.6294 24.06 21.4838 24.2055C21.3382 24.3511 21.1441 24.4188 20.9461 24.4188H2.75093C2.55293 24.4188 2.3588 24.3511 2.21322 24.2055C2.06764 24.06 2 23.8658 2 23.6678V19.7957C2 19.5977 2.06764 19.4036 2.21322 19.258C2.26247 19.2087 2.31729 19.1684 2.37593 19.1366V19.0072H11.06V15.7952L10.4836 15.7721C6.74856 15.6908 3.69803 12.6338 3.57911 8.8679L3.57907 8.86678L3.54117 7.5403C3.54117 7.37235 3.61383 7.16209 3.76394 7.01198C3.82367 6.95225 3.8983 6.89254 3.99428 6.84988C4.09189 6.8065 4.19211 6.78937 4.29226 6.78937H4.30297L5.61873 6.82711C7.87495 6.89251 9.83474 7.98266 11.0976 9.64978V9.25888L11.1353 7.94585L11.1353 7.94441C11.2155 4.20839 14.2729 1.15673 18.0396 1.03778L18.0407 1.03775L19.3672 1ZM3.12593 19.7572V19.7948H2.75093L2.75 19.7957V23.6678L2.75093 23.6688H20.9461L20.947 23.6678V19.7957L20.9461 19.7948H11.8494V15.111L11.81 15.1094V19.7572H3.12593ZM6.67252 13.5948C5.29753 12.4609 4.39907 10.7681 4.33105 8.87024L4.32554 8.73242L4.32873 8.84423C4.38928 10.7565 5.29397 12.4626 6.67252 13.5948ZM5.4844 7.57358L5.62141 7.57907C8.97513 7.69928 11.6894 10.4127 11.8097 13.7664L11.8494 14.7598V9.28523L13.1524 9.23311C15.0648 9.17271 16.7706 8.26809 17.9029 6.88951C16.769 8.26439 15.0763 9.16277 13.1785 9.2308L11.8476 9.28403V10.9613L11.1372 11.129C10.1058 9.06621 8.04652 7.6478 5.59716 7.5768L5.4844 7.57358ZM11.8818 8.07745L11.8873 7.94044C11.9488 6.22451 12.6893 4.67524 13.8469 3.55613C12.6683 4.67907 11.9217 6.24119 11.8851 7.9618L11.885 7.96454L11.8818 8.07745ZM18.6379 2.48021L18.104 2.50157L18.1024 2.50163C15.1411 2.60739 12.7426 5.00598 12.6368 7.96721L12.6367 7.96882L12.6154 8.50272L13.1493 8.48137L13.1509 8.48131C16.1121 8.37555 18.5107 5.97696 18.6165 3.01572L18.6165 3.01412L18.6379 2.48021ZM5.05913 8.30717L5.08055 8.84268C5.1863 11.8039 7.58489 14.2025 10.5461 14.3083L10.5477 14.3083L11.0816 14.3297L11.0603 13.7958L11.0602 13.7942C10.9545 10.8329 8.55588 8.43435 5.59464 8.32859L5.59304 8.32853L5.05913 8.30717ZM2.75187 19.7966H20.9076V23.2919H20.5702V23.6669H2.75187V19.7966ZM3.50187 22.9169H20.1576V20.5466H3.50187V22.9169Z" fill="black"/>
  </g>
  <defs>
  <clipPath id="clip0_45_44192">
  <rect width="24" height="24" fill="white" transform="translate(0.3125 0.5)"/>
  </clipPath>
  </defs>
  </svg>`
  
closePopover() {
  this.ispopoveropen = false;
}
  ispopoveropen = false;
iconEvent($event: Event) {
this.ispopoveropen=!this.ispopoveropen;
}
public logoutPage : boolean = false;
  constructor(public router:Router,private elRef: ElementRef, public apiService: ApiService, private cdr: ChangeDetectorRef){}
  currentTitle:any;
  selectedNavItem: string = '';

  ngOnInit(): void {
    this.apiService.getCurrentTitle().subscribe(title => {
      this.currentTitle = title;
      this.cdr.detectChanges();

    });
  }
  navList = [
    {
      name: "Dashboard",
      icon: "i-[hm--grid01]",
      expanded: false,
      routerLink: '/layout/dashboard',
      children: [],
    },
    {
      name: "Sapling Management",
      icon: "i-[hm--saplingmanagement]",
      expanded: false,
      routerLink: '/layout/saplingmanagement',
      children: [],
    },
    {
      name: "Nursery Management",
      icon: "i-[hm--container]",
      routerLink: '/layout/nurserymanagement',
      expanded: false,
      children: [],
    },
    {
      name: "User Management",
      icon: "i-[hm--users01]",
      routerLink: '/layout/usermanagementuser',
      expanded: false,
      children: [],
    },
    {
      name: "Schemes",
      icon: "i-[hm--beziercurve01]",
      routerLink: '/layout/schemes',
      expanded: false,
      children: [],
    },
    {
      name: "Advance Request",
      icon: "i-[hm--advancerequest]",
      routerLink: '/layout/advancerequest',
      expanded: false,
      children: [],
    },
  ];
  notifications = [
    {
      name: 'Blog',
      description: 'Learn about tips, product updates and company culture',
      href: '#',
    },
    {
      name: 'Help center',
      description:
        'Get all of your questions answered in our forums of contact support',
      href: '#',
    },
    {
      name: 'Guides',
      description:
        'Learn how to maximize our platform to get the most out of it',
      href: '#',
    },
    {
      name: 'Events',
      description:
        'Check out webinars with experts and learn about our annual conference',
      href: '#',
    },
    {
      name: 'Security',
      description: 'Understand how we take your privacy seriously',
      href: '#',
    },
    {
      name: 'Blog',
      description: 'Learn about tips, product updates and company culture',
      href: '#',
    },
    {
      name: 'Help center',
      description:
        'Get all of your questions answered in our forums of contact support',
      href: '#',
    },
    {
      name: 'Guides',
      description:
        'Learn how to maximize our platform to get the most out of it',
      href: '#',
    },
    {
      name: 'Events',
      description:
        'Check out webinars with experts and learn about our annual conference',
      href: '#',
    },
    {
      name: 'Security',
      description: 'Understand how we take your privacy seriously',
      href: '#',
    },
  ];
  dropdownData = ([
    {
      href: "/editprofile",
      label: "Edit Profile",
      icon: "i-[hm--user01]",
      
    },
    {
      href: "/login",
      label: "Logout",
      icon: "i-[hm--logout01]",
    }  
  ]);
 
 
  showOptions(ev: any) {
    console.log(ev);
  }
 
  menuOnclick(event:any){
    this.router.navigate([event.routerLink])    
  }
  getMenuData(event: any) {
    console.log(event,"editttttt");
    if (event.label === "Edit Profile") {
      this.router.navigate(['/editprofile']);
    }
    if (event.label === "Logout") {

      this.logoutPage = true;
      // window.location.reload();
    }
  }
  showDashboard(value: boolean){
this.logoutPage = value;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (!this.elRef.nativeElement.contains(event.target)) {
      this.closePopover();
      console.log("close");
      
    }
  }
  
  notifiClick(event: any) {}
  profileIconClick(event: any) {}
}
