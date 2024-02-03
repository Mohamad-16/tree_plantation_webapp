import { Component, EventEmitter, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router } from "@angular/router";
import { HttpClient } from '@angular/common/http';
import { ApiService } from "@app/api.service";
import { Subscription } from "rxjs";

 
@Component({
  selector: "user-management-admin-component, UserManagementAdminComponent",
  templateUrl:'./UserManagementAdmin.component.html',
  styleUrls: ['./UserManagementAdmin.component.css']})
export class UserManagementAdminComponent {

  isSlideOverVisible = false;
  isEditScenario = false;
  @Output() onSelectTabs: EventEmitter<any> = new EventEmitter();
 public userMAnagementAdminDetails:any;
 public districtList : any;
  pageList = [25, 50, 75, 100];
  total=10;
  tabledata:any;
  dataList: any;
  private subscription: Subscription = new Subscription;
  constructor(private router: Router,private http: HttpClient,public apiService: ApiService) {
    this.subscription.add( this.apiService.getUserManagementUserDetails().subscribe((data) => {
      this.userMAnagementAdminDetails = data;
      this.dataList = this.userMAnagementAdminDetails.userList.data;
      console.log("NurserymanagementDetails", data);
    }));
  }
  totalData = {
    role_id: 1, 
    first_name: "", // mandatory
    last_name: "",
    mobile_number: "",  // mandatory
    email_id: "",  // mandatory
    password: "",  // mandatory
    department: "", //organization name  - may be it is default and fixed value 
    department_id: "", // user_id - how to handle this user id > auto generator or ..
    work_location_district: "",    // mandatory
    work_location_address: "",
    created_by: 1  
  }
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
  roleChange(event: any) {
    this.totalData.role_id = event.target.value
  }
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
userIdChange(event: any) {
  this.totalData.department_id = event.target.value
}
orgChange(event: any) {
  this.totalData.department = event.target.value
}
changePswdOnClick($event: any) {}
pincodeChange($event: any) {}
passwordChange(event: any) {
  this.totalData.password = event.target.value
}
emailChange(event: any) {
  this.totalData.email_id = event.target.value
}
mobileChange(event: any) {
  this.totalData.mobile_number = event.target.value
}
lastNameChange(event: any) {
  this.totalData.last_name = event.target.value
}
firstNameChange(event: any) {
  console.log("naameee",event);
  
  this.totalData.first_name = event.target.value
}
editButtonClick($event: any) {}
updateOnClick($event: any) {
  this.subscription.add(this.apiService.addAdmin(this.totalData).subscribe(res=>{
    console.log(res ,'res added');
    
  }))
}
cancelOnClick($event: any) {
this.isSlideOverVisible=false;
}
deleteOnClick($event: any) {}
addressChange(event: any) {
  this.totalData.work_location_address = event.target.value
}
districtChange(event: any) {
  if(event.target && event.target.value ){
    this.totalData.work_location_district = event.target.value
    this.subscription.add(this.apiService.getDistricts().subscribe((data) => {
     
      
    }))
    }
}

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
      dataField: "full_name",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "UserId",
      dataField: "user_id",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "Role",
      dataField: "user_type",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "Mobile No",
      dataField: "mobile_number",
      type: "number",
      isSorting: false,
    },
    {
      type: "email",
      columnName: "Email",
      dataField: "email_id",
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
  // dataList = [
  //   {
  //     userName: "Olivia Rhye",
  //     userId: "TNF102",
  //     role: "Admin",
  //     mobileNo: "+91 - 98765 43210",
  //     email: "Oliviarhye@gmail.com",
  //     multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  //   },
  //   {
  //     userName: "Phoenix Baker",
  //     userId: "TNF103",
  //     role: "Sub Admin",
  //     mobileNo: "+91 - 98765 43210",
  //     email: "Phoenixbaker@gmail.com",
  //     multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  //   },
  //   {
  //     userName: "Lana Steiner",
  //     userId: "TNF104",
  //     role: "Sub Admin",
  //     mobileNo: "+91 - 98765 43210",
  //     email: "Lanasteiner@gmail.com",
  //     multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  //   },
  //   {
  //     userName: "Demi Wilkinson",
  //     userId: "TNF105",
  //     role: "Admin",
  //     mobileNo: "+91 - 98765 43210",
  //     email: "Demiwilkinson@gmail.com",
  //     multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  //   },
  //   {
  //     userName: "Candice Wu",
  //     userId: "TNF106",
  //     role: "Admin",
  //     mobileNo: "+91 - 98765 43210",
  //     email: "Candicewu@gmail.com",
  //     multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  //   },
  //   {
  //     userName: "Natali Craig",
  //     userId: "TNF107",
  //     role: "Admin",
  //     mobileNo: "+91 - 98765 43210",
  //     email: "Natalicraig@gmail.com",
  //     multiIcon: "[i-[hm--edit05],i-[hm--trash01]]",
  //   },
  // ];
 
}
