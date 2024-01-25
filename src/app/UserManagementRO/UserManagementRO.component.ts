import { Component, EventEmitter, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router } from "@angular/router";

 
@Component({
  selector: "user-management-ro-component, UserManagementROComponent",
  templateUrl:'./UserManagementRO.component.html',styleUrls: ['./UserManagementRO.component.css']})
export class UserManagementROComponent {
pincodeChange($event: any) {
throw new Error('Method not implemented.');
}
  isSlideOverVisible = false;
  isEditScenario = false;
  @Output() onSelectTabs: EventEmitter<any> = new EventEmitter();
  constructor(private router :Router){}
  addOnClick(event: any) {
    this.isEditScenario = false;
    this.isSlideOverVisible = !this.isSlideOverVisible;
  };
  ngOnInit(): void {
    console.log('UserManagementRoComponent initialized');
  }

  tabList = [
    {
      name: "User",
      routerLink: "/usermanagementuser",
      current: false,
    },
    {
      name: "Range Officer",
      routerLink: "/usermanagementro",
      current: true,
    },
    {
      name: "Admin",
      routerLink: "/usermanagementadmin",
      current: false,
    },
  ];
  columnlist = [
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
      dataField: "userName",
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
      type: "multiActionIcon",
      columnName: "Action",
      dataField: "multiIcon",
      columnIcon: "",
      isSorting: true,
    },
  ];
  dataList = [
    {
      id: "CU01",
      userName: "Ramesh",
      location: "Yelagiri",
      mobileNo: "+91 - 9876543210",
      email: "oliviaRihye@gmail.com",
      multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
    },
    {
      id: "CU02",
      userName: "Suresh",
      location: "Pallikonda",
      mobileNo: "+91 - 9876543210",
      email: "oliviaRihye@gmail.com",
      multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
    },
    {
      id: "CU02",
      userName: "LingeshWar",
      location: "KolliHill",
      mobileNo: "+91 - 9876543210",
      email: "oliviaRihye@gmail.com",
      multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
    },
    {
      id: "CU06",
      userName: "Natali",
      location: "Pichavaram",
      mobileNo: "+91 - 9876543210",
      email: "oliviaRihye@gmail.com",
      multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
    },
    {
      id: "CU04",
      userName: "Mathew",
      location: "Vinayagapuram",
      mobileNo: "+91 - 9876543210",
      email: "oliviaRihye@gmail.com",
      multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
    },
    {
      id: "CU05",
      userName: "Candice",
      location: "Mudhumalai",
      mobileNo: "+91 - 9876543210",
      email: "oliviaRihye@gmail.com",
      multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
    },
  ];
  tabVariant = ''
  pageList = [25, 50, 75, 100];
  total=10;
  tabChange(event: any) {
    console.log(event ,'event roooo');
    this.onSelectTabs.emit(event);
    this.router.navigate([event.routerLink])
  }
  tableOnSearch(event: any) {}
 
  editIconClick(event: any) {
    this.isEditScenario = true;
    this.isSlideOverVisible = !this.isSlideOverVisible;
  }
  deleteOnClick(event: any) {}
  pageOnChange(event: any) {}
  editButtonClick(event: any) {}
  firstNameChange(event: any) {}
  lastNameChange(event: any) {}
  mobileChange(event: any) {}
  emailChange(event: any) {}
  passwordChange(event: any) {}
  changePswdOnClick(event: any) {}
  orgChange(event: any) {}
  userIdChange(event: any) {}
  roleChange(event: any) {}
  areaChange(event: any) {}
  districtChange(event: any) {}
  addressChange(event: any) {}
  deleteonClick(event: any) {}
  cancelOnClick(event: any) {
    this.isSlideOverVisible = false;
  }
  updateOnClick(event: any) {}
}
