import { Component, EventEmitter, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router } from "@angular/router";

 
@Component({
  selector: "user-management-admin-component, UserManagementAdminComponent",
  templateUrl:'./UserManagementAdmin.component.html',styleUrls: ['./UserManagementAdmin.component.css']})
export class UserManagementAdminComponent {
  @Output() onSelectTabs: EventEmitter<any> = new EventEmitter();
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
      columnName: "MultiIcon",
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
  constructor(private router :Router){}
  pageList = [25, 50, 75, 100];
  total=10;
  tabChange(event: any) {
    this.onSelectTabs.emit(event);
    this.router.navigate([event.routerLink])
  }
  tableOnSearch(event: any) {}
  roleChange(event: any) {}
  addOnClick(event: any) {}
  editIconClick(event: any) {}
  deleteIconClick(event: any) {}
  onPageChange(event: any) {}
}
