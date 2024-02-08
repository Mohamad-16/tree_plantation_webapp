import { Component,ElementRef, HostListener } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router } from "@angular/router";

 
@Component({
  selector: "layout-component, LayoutComponent",
  templateUrl:'./Layout.component.html',styleUrls: ['./Layout.component.css']})
export class LayoutComponent {
  
closePopover() {
  this.ispopoveropen = false;
}
  ispopoveropen = false;
iconEvent($event: Event) {
this.ispopoveropen=!this.ispopoveropen;
}
public logoutPage : boolean = false;
  constructor(public router:Router,private elRef: ElementRef){}
 
  selectedNavItem: string = '';
  navList = [
    {
      name: "Dashboard",
      icon: "i-[hm--grid01]",
      expanded: false,
      routerLink: '/dashboard',
      children: [],
    },
    {
      name: "Sapling Management",
      icon: "i-[hm--boldtree]",
      expanded: false,
      routerLink: '/saplingmanagement',
      children: [],
    },
    {
      name: "Nursery Management",
      icon: "i-[hm--container]",
      routerLink: '/nurserymanagement',
      expanded: false,
      children: [],
    },
    {
      name: "User Management",
      icon: "i-[hm--users01]",
      routerLink: '/usermanagementuser',
      expanded: false,
      children: [],
    },
    {
      name: "Schemes",
      icon: "i-[hm--beziercurve01]",
      routerLink: '/schemes',
      expanded: false,
      children: [],
    },
    {
      name: "Advance Request",
      icon: "i-[hm--beziercurve01]",
      routerLink: '/advancerequest',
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
    console.log(event);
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
