import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router } from "@angular/router";

 
@Component({
  selector: "layout-component, LayoutComponent",
  templateUrl:'./Layout.component.html',styleUrls: ['./Layout.component.css']})
export class LayoutComponent {

  constructor(private router:Router){}
 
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
      icon: "",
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
  ];
  dropdownData = ([
    { name: 'Edit Profile', icon: 'i-[hm--user01]', routerLink: '/editprofile', current: true },
    { name: 'Logout', icon: '', routerLink: '#', current: false },
  ]);

  showOptions(ev: any) {
    console.log(ev);
  }
 
  menuOnclick(event:any){
    console.log(event);
    this.router.navigate([event.routerLink])
    
  }
  chevronOnClick(event: any) {
    const editProfileRoute = '/editprofile';
    this.router.navigate([editProfileRoute]);
  }
  notifiClick(event: any) {}
  profileIconClick(event: any) {}
}
