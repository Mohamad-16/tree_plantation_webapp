import { Component, EventEmitter, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router } from "@angular/router";
import { HttpClient } from '@angular/common/http';
import { ApiService } from "@app/api.service";
import { Subscription } from "rxjs";


@Component({
  selector: "user-management-admin-component, UserManagementAdminComponent",
  templateUrl: './UserManagementAdmin.component.html',
  styleUrls: ['./UserManagementAdmin.component.css']
})
export class UserManagementAdminComponent {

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



  public dataList: any;
  totalCount: any

  public userMAnagementAdminDetails: any;
  public districtList: any;
  private subscription: Subscription = new Subscription;


  newOrExistData: NewOrExistData = {
    role_id: 1,
    role:"",
    
    user_id : 0,
    first_name: "", // mandatory
    last_name: "",
    mobile_number: "",  // mandatory
    email_id: "",  // mandatory
    password: "",  // mandatory
    department: "Tamilnadu Forest Department", //organization name  - may be it is default and fixed value 
    department_id: "", // user_id - how to handle this user id > auto generator or ..
    work_location_district: "",    // mandatory
    work_location_address: "",
    created_by: 1
  }


  // tabledata: any;


  isSlideOverVisible = false;
  isEditScenario = false;
  required = false;

  @Output() onSelectTabs: EventEmitter<any> = new EventEmitter();


  pageList = [25, 50, 75, 100];
  RoleList: any;









  constructor(private router: Router, private http: HttpClient, public apiService: ApiService) {

    // fill the table with data 
    this.subscription.add(this.apiService.getUserManagementDetails(1, 10, 0).subscribe((data) => {
      this.userMAnagementAdminDetails = data;
      this.dataList = this.userMAnagementAdminDetails.userList.data;
      this.totalCount = this.userMAnagementAdminDetails.userList.totalCount;
      console.log("UserManageMentAdmin_Data", data);
    }));


    this.subscription.add(this.subscription.add(this.apiService.getDistricts().subscribe((data) => {
      console.log("District",data)
     this.districtList = data.districts.map((district: any) => ({ districts: district }));
      console.log("District", this.districtList, this.subscription)
    })))
    this.subscription.add(this.apiService.getRole().subscribe(
      (data) => {
        console.log("Role API Response:", data);
    
        if (data && data.data && data.data.length > 0) {
          this.RoleList = data.data.map((item: any) => ({ Role: item.attributes.role }));
          console.log("RoleList:", this.RoleList, this.subscription);
        } else {
          console.warn('No roles found in the response.');
          // Handle the case where no roles are returned or the structure is unexpected
        }
        
      },
      (error) => {
        console.error('API Error:', error);
        // Handle the error
      }
    ));
    
  }



  ngOnInit(): void {
    this.getTableData()
   
  }

  getTableData() {

  }

  tabChange(event: any) {
    this.onSelectTabs.emit(event);
    this.router.navigate([event.routerLink])
  }

  tableOnSearch(event: any) {
  }

  // roleChange(event: any) {
  //   this.newOrExistData.role_id = event.target.value
  // }

  addOnClick(event: any) {
    this.isEditScenario = false;
    console.log("IsEditScenario is equal to ", this.isEditScenario)
    this.isSlideOverVisible = !this.isSlideOverVisible;

  }



  editIconClick(event: any) {
    this.isEditScenario = true;
    console.log("Edit_Button_is_Clicked", event, event.data.admin_id);
    this.isSlideOverVisible = !this.isSlideOverVisible;

    this.apiService.getAdminDetailsById(event.data.admin_id).subscribe(
      (Data: any) => {
        console.log("Admin_Data_for_Edit_Window", Data, typeof Data);

        // Mapping values from data to totalData
        this.newOrExistData.first_name = Data.first_name || "";
        this.newOrExistData.last_name = Data.last_name || "";
        this.newOrExistData.mobile_number = Data.mobile_number || "";
        this.newOrExistData.email_id = Data.email_id || "";
        this.newOrExistData.department = Data.department || "";
        this.newOrExistData.department_id = Data.department_id || "";
        this.newOrExistData.work_location_district = Data.work_location_district || "";
        this.newOrExistData.work_location_address = Data.work_location_address || "";
        this.newOrExistData.created_by = Data.created_by || 1;
        this.newOrExistData.user_id = Data.admin_id || 0

        console.log("Altered_Table_data", this.newOrExistData);
      },
      (error) => {
        console.error("Error fetching admin data", error);
      }
    );
  }


  deleteIconClick(event: any) { }

  onPageChange(event: any) { }

  userIdChange(event: any) {
    this.newOrExistData.department_id = event.target.value
  }

  orgChange(event: any) {
    this.newOrExistData.department = event.target.value
  }

  changePswdOnClick($event: any) { }

  pincodeChange($event: any) { }

  passwordChange(event: any) {
    this.newOrExistData.password = event.target.value
  }

  emailChange(event: any) {
    this.newOrExistData.email_id = event.target.value
  }

  mobileChange(event: any) {
    this.newOrExistData.mobile_number = event.target.value
  }

  lastNameChange(event: any) {
    // console.log("last_name",event)
    this.newOrExistData.last_name = event.target.value
  }
 

  firstNameChange(event: any) {
   console.log("First_name",event);
   
  }



  editButtonClick($event: any) { }

  updateOnClick($event: any) {

    console.log("ADD/UPdate data :", this.newOrExistData)
    // this.subscription.add(this.apiService.addAdmin(this.totalData).subscribe(res => {
    //   console.log(res, 'res added');
    // }))
  }

  cancelOnClick($event: any) {
    this.isSlideOverVisible = false;
  }

  deleteOnClick($event: any) { }

  addressChange(event: any) {
    this.newOrExistData.work_location_address = event.target.value
  }

  districtChange(event: any) {
    console.log("District_time",event)
    if (event.target && event.target.value) {

      console.log("Selected_Value", event.target, event.target.value)
      this.newOrExistData.work_location_district = event.target.value
      this.subscription.add(this.apiService.getDistricts().subscribe((data) => {
      }))
    }
  }
  roleChanges(event: any) {
    if (event.target && event.target.value) {
      console.log("Selected_Value", event.target, event.target.value)
      this.newOrExistData.role= event.target.value
      this.subscription.add(this.apiService.getRole().subscribe((data) => {
        // Assuming the roles are present in the 'data' object, you need to extract them.
        // Also, make sure to assign the extracted roles to some variable that you can bind to the dropdown.
       console.log("rolelist",data.role);
        // For example, if the roles are present in data.roles, you can do something like:
        this.RoleList = data.role;  // Make sure to check the exact structure of your API response
      }));
    }
  }
  
  areaChange($event: any) { }





}
interface  NewOrExistData {
  role_id: number;
  user_id : number;
  role:string;
  first_name: string;
  last_name: string;
  mobile_number: string;
  email_id: string;
  password: string;
  department: string;
  department_id: string;
  work_location_district: string;
  work_location_address: string;
  created_by: number;
}