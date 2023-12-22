import { Component,EventEmitter,Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router, NavigationEnd } from '@angular/router';


 
@Component({
  selector: "user-management-user-component, UserManagementUserComponent",
  templateUrl:'./UserManagementUser.component.html',styleUrls: ['./UserManagementUser.component.css']})
export class UserManagementUserComponent {
  @Output() onSelectTabs: EventEmitter<any> = new EventEmitter();
  constructor(private router: Router) {}
  
 
  tableOnSearch(event: any) {}
  editIconClick(event: any) {}
  deleteIconClick(event: any) {}
  pageOnChange(event: any) {}
 
  tablist = [
    {
      name: "User",
      routerLink: "/usermanagementuser",
      current: true,
    },
    {
      name: "Range Officer",
      routerLink: "/usermanagementro",
      current: false,
    },
    {
      name: "Admin",
      routerLink: "/usermanagementadmin",
      current: false,
    },
  ];
  columnList = [
    {
      type: "checkbox",
      columnName: "Checkbox",
      dataField: "checkbox",
      isSorting: true,
    },
    {
      columnName: "Id",
      dataField: "id",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "User Name",
      dataField: "name",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "Location",
      dataField: "location",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "Mobile No",
      dataField: "mobileNo",
      type: "number",
      isSorting: false,
    },
    {
      type: "email",
      columnName: "Email",
      dataField: "email",
      isSorting: true,
    },
    {
      columnName: "Type",
      dataField: "type",
      type: "text",
      isSorting: false,
    },
    {
      type: "Action",
      columnName: "Action",
      dataField: "multiIcon",
      columnIcon: "",
      isSorting: true,
    },
  ];
  dataList = [
    {
      id: "CU01",
      name: "Denise Adams",
      location:"chennai",
      mobileNo: "+91 - 98765 43210",
      email: "Deniseadams@gmail.com",
      type: "Farmer",
      multiIcon: "[i-[hm--edit05], i-[hm--trash01]]",
    },
    {
      id: "CU02",
      name: "Nick Pierce",
      location:"chennai",
      mobileNo: "+91 - 98765 43210",
      email: "Nickpierce@gmail.com",
      type: "Individual",
      multiIcon: "[i-[hm--edit05], i-[hm--trash01]]",
    },
    {
      id: "CU03",
      name: "Brandon Baker",
      location:"chennai",
      mobileNo: "+91 - 98765 43210",
      email: "Brandonbaker@gmail.com",
      type: "Farmer",
      multiIcon: "[i-[hm--edit05], i-[hm--trash01]]",
    },
    {
      id: "CU04",
      name: "Craig Wood",
      location:"chennai",
      mobileNo: "+91 - 98765 43210",
      email: "Craigwood@gmail.com",
      type: "Individual",
      multiIcon: "",
    },
    {
      id: "CU05",
      name: "Ethan Lawson",
      location:"chennai",
      mobileNo: "+91 - 98765 43210",
      email: "Ethanlawson@gmail.com",
      type: "Individual",
      multiIcon: "[i-[hm--edit05], i-[hm--trash01]]",
    },
    {
      id: "CU06",
      name: "Carol Guerrero",
      location:"chennai",
      mobileNo: "+91 - 98765 43210",
      email: "Carolguerrero@gmail.com",
      type: "Volunteer",
      multiIcon: "[i-[hm--edit05], i-[hm--trash01]]",
    },
    {
      id: "CU07",
      name: "Bruce Valdez",
      location:"chennai",
      mobileNo: "+91 - 98765 43210",
      email: "Brucevaldez@gmail.com",
      type: "Individual",
      multiIcon: "[i-[hm--edit05], i-[hm--trash01]]",
    },
    {
      id: "CU08",
      name: "Rachel Hayes",
      location:"chennai",
      mobileNo: "+91 - 98765 43210",
      email: "Rachelhayes@gmail.com",
      type: "Volunteer",
      multiIcon: "[i-[hm--edit05], i-[hm--trash01]]",
    },
  ];
  pageList = [25, 50, 75, 100];
  total=10;
  tabChange(event: any) {
    console.log("event",event);
    this.onSelectTabs.emit(event);
    this.router.navigate([event.routerLink])
  }
  deleteButtonClick(event: any) {}
  rejectOnClick(event: any) {}
  approveOnClick(event: any) {}
}
