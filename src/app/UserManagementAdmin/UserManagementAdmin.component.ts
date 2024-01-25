import { Component, EventEmitter, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router } from "@angular/router";
import { HttpClient } from '@angular/common/http';

 
@Component({
  selector: "user-management-admin-component, UserManagementAdminComponent",
  templateUrl:'./UserManagementAdmin.component.html',
  styleUrls: ['./UserManagementAdmin.component.css']})
export class UserManagementAdminComponent {
pincodeChange($event: any) {
throw new Error('Method not implemented.');
}
  isSlideOverVisible = false;
  isEditScenario = false;
  @Output() onSelectTabs: EventEmitter<any> = new EventEmitter();
  constructor(private router :Router,private http: HttpClient){}
  pageList = [25, 50, 75, 100];
  total=10;
  tabledata:any;
  ngOnInit():void{
    this.getTableData();
  }
  getTableData(){
   
  }
  tabChange(event: any) {
    this.onSelectTabs.emit(event);
    this.router.navigate([event.routerLink])
  }
  tableOnSearch(event: any) {
   
  }
  roleChange(event: any) {}
  addOnClick(event: any) {
    this.isEditScenario = false;
    this.isSlideOverVisible = !this.isSlideOverVisible;
  }
  editIconClick(event: any) {
    this.isEditScenario = true;
    this.isSlideOverVisible = !this.isSlideOverVisible;
  }
  deleteIconClick(event: any) {}
  onPageChange(event: any) {}
userIdChange($event: any) {}
orgChange($event: any) {}
changePswdOnClick($event: any) {}
passwordChange($event: any) {}
emailChange($event: any) {}
mobileChange($event: any) {}
lastNameChange($event: any) {}
firstNameChange($event: any) {}
editButtonClick($event: any) {}
updateOnClick($event: any) {}
cancelOnClick($event: any) {
this.isSlideOverVisible=false;
}
deleteOnClick($event: any) {}
addressChange($event: any) {}
districtChange($event: any) {}
areaChange($event: any) {}
 
  tabList = [
    {
      name: "User",
      routerLink: "/usermanagementuser",
      current: false,
    },
    {
      name: "Range Officer",
      routerLink: "/usermanagementro",
      current: false,
    },
    {
      name: "Admin",
      routerLink: "/usermanagementadmin",
      current: true,
    },
  ];
  columnList = [
    {
      columnName: "User Name",
      dataField: "userName",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "UserId",
      dataField: "userId",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "Role",
      dataField: "role",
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
      userName: "Olivia Rhye",
      userId: "TNF102",
      role: "Admin",
      mobileNo: "+91 - 98765 43210",
      email: "Oliviarhye@gmail.com",
      multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
    },
    {
      userName: "Phoenix Baker",
      userId: "TNF103",
      role: "Sub Admin",
      mobileNo: "+91 - 98765 43210",
      email: "Phoenixbaker@gmail.com",
      multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
    },
    {
      userName: "Lana Steiner",
      userId: "TNF104",
      role: "Sub Admin",
      mobileNo: "+91 - 98765 43210",
      email: "Lanasteiner@gmail.com",
      multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
    },
    {
      userName: "Demi Wilkinson",
      userId: "TNF105",
      role: "Admin",
      mobileNo: "+91 - 98765 43210",
      email: "Demiwilkinson@gmail.com",
      multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
    },
    {
      userName: "Candice Wu",
      userId: "TNF106",
      role: "Admin",
      mobileNo: "+91 - 98765 43210",
      email: "Candicewu@gmail.com",
      multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
    },
    {
      userName: "Natali Craig",
      userId: "TNF107",
      role: "Admin",
      mobileNo: "+91 - 98765 43210",
      email: "Natalicraig@gmail.com",
      multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
    },
  ];
 
}
