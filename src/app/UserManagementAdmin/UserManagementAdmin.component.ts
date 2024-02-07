import { Component, EventEmitter, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router } from "@angular/router";
import { HttpClient } from '@angular/common/http';
import { ApiService } from "@app/api.service";
import { Subscription } from "rxjs";
import { ValidateService } from "@app/validate.service";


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
      columnName: "UserId",
      dataField: "admin_id",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "User Name",
      dataField: "user_name",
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
      columnName: "Location",
      dataField: "work_location_district",
      type: "text",
      isSorting: false,
    },
    {
      type: "badge",
      columnName: "Status",
      dataField: "is_active",
      columnIcon: "",
      isSorting: true,
      isAction: true,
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



  // public dataList: any;
  totalCount: any

  public userManagementAdminDetails: any;
  public dataList: any
  public districtList: any;
  public roleList: any;
  private subscription: Subscription = new Subscription;


  newOrExistData: NewOrExistData = {
    role_id: 0,
    role: "Admin ( DFO )",
    first_name: "", // mandatory
    last_name: "",
    mobile_number : null,
    email_id: "",  // mandatory
    password: "**********",  // mandatory
    department: "Tamilnadu Forest Department", //organization name  - may be it is default and fixed value 
    department_id: "", // user_id - how to handle this user id > auto generator or ..
    work_location_district: "",    // mandatory
    work_location_address: "",
  }


  // tabledata: any;


  isSlideOverVisible = false;
  isEditScenario = false;
  required = false;

  @Output() onSelectTabs: EventEmitter<any> = new EventEmitter();


  pageList = [25, 50, 75, 100];
  isFirstNameInvalid: boolean = false;
  isMobileNumberInvalid: boolean = false;
  isEmailInvalid: boolean = false;
  isPasswordInvalid: boolean = false;
  search_user_type_id: number | undefined
  search_by: string | undefined
  pageNo: number = 0;
  pageSize: number = 10;

  icon : string = 'i-[hm--eyeoff]'
  isChangepwdNotClick : boolean = false









  constructor(private router: Router, private http: HttpClient, public apiService: ApiService, private validService: ValidateService) {

    // fill the table with data 
    // this.subscription.add(this.apiService.getUserManagementDetails(1, 10, 0).subscribe((data) => {
    //   this.userManagementAdminDetails = data;
    //   this.dataList = this.userManagementAdminDetails.userList.data;
    //   this.totalCount = this.userManagementAdminDetails.userList.totalCount;
    //   console.log("UserManageMentAdmin_Data", data);
    // }));
    this.subscription.add(this.apiService.getUserManagementDetails(1, this.pageSize, this.pageNo, this.search_by, this.search_user_type_id).subscribe((data) => {
      this.userManagementAdminDetails = data;
      this.search_user_type_id = 1;
      this.dataList = this.userManagementAdminDetails.userList.data;
      this.totalCount = data.userList.totalCount
      console.log("UsermanagementDetails", this.dataList);
    }));

    this.subscription.add(this.apiService.getDistricts().subscribe((data) => {
      console.log("District", data)
      this.districtList = data.districts.map((district: any) => ({ districts: district }));
      console.log("District", this.districtList, this.subscription)
    }))

    this.subscription.add(this.apiService.getRole().subscribe((role) => {
      console.log("Role", role)
      this.roleList = role.data
      //  this.districtList = data.districts.map((district: any) => ({ districts: district }));
      console.log("Role_List", this.roleList, this.subscription)
    }))

  }



  ngOnInit(): void {
    this.getTableData();
  }

  getTableData() {

  }

  tabChange(event: any) {
    this.onSelectTabs.emit(event);
    this.router.navigate([event.routerLink])
  }
  tableOnSearch(event: any) {
    this.search_by = event.target.value;

    console.log("Table_on_search", this.search_by);
    this.subscription.add(this.apiService.getUserManagementDetails(1, this.pageSize, this.pageNo, this.search_by, this.search_user_type_id).subscribe((data) => {
      this.userManagementAdminDetails = data;

      this.dataList = this.userManagementAdminDetails.userList.data;
      this.totalCount = data.userList.totalCount
      console.log("UsermanagementDetails", this.dataList);
    }));
  }


  // roleChangeSideOver(event: any) {
  //   console.log("Sideover role change", event)
  //   this.newOrExistData.role_id = event.target.value
  // }
  roleChange(event: any) {
  }

  addOnClick(event: any) {

    this.isEditScenario = false;
    console.log("IsEditScenario is equal to ", this.isEditScenario)
    this.isSlideOverVisible = !this.isSlideOverVisible;

    this.newOrExistData.department = "Tamilnadu Forest Department";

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
        this.newOrExistData.work_location_district = this.formatString(Data.work_location_district) || "";
        this.newOrExistData.work_location_address = Data.work_location_address || "";
        // this.newOrExistData.created_by = Data.created_by || 1;
        this.newOrExistData.department_id = Data.admin_id || 0
        this.newOrExistData.role = Data.role_id.role || ""

        console.log("Altered_Table_data", this.newOrExistData);
      },
      (error) => {
        console.error("Error fetching admin data", error);
      }
    );
  }

  formatString(input: string): string {
    return input.charAt(0).toUpperCase() + input.slice(1).toLowerCase();
  }
  deleteIconClick(event: any) { }

  onPageChange(event: any) {

    this.subscription.add(this.apiService.getUserManagementDetails(1, this.pageSize, this.pageNo, this.search_by, this.search_user_type_id).subscribe((data) => {
      this.userManagementAdminDetails = data;

      this.dataList = this.userManagementAdminDetails.userList.data;
      this.totalCount = data.userList.totalCount
      console.log("UsermanagementDetails", this.dataList);
    }));


  }

  userIdChange(event: any) {

    console.log("Userid_change", event)
    this.newOrExistData.department_id = event.target.value
  }

  orgChange(event: any) {
    this.newOrExistData.department = event.target.value
  }

  changePswdOnClick($event: any) {
    this.icon= "i-[hm--eye]"
    console.log("changclicke",this.isChangepwdNotClick)
    this.isChangepwdNotClick = true
    console.log("changclicke",this.isChangepwdNotClick)

    this.newOrExistData.password  = '' 

   }

  pincodeChange($event: any) { }

  passwordChange(event: any) {
    const input = event.target.value;
    const isValid = this.validService.validateInput(input, 'password');

    if (isValid) {
      this.newOrExistData.password = input;
    }

    this.isPasswordInvalid = !isValid; // Update isrequired attribute or any other validation logic
  }
  emailChange(event: any) {
    const input = event.target.value;
    const isValid = this.validService.validateInput(input, 'email')

    if (isValid) {
      this.newOrExistData.email_id = input;
    }

    this.isEmailInvalid = !isValid; // Update isrequired attribute
  }

  mobileChange(event: any) {
    const input = event.target.value;
    const isValid = this.validService.validateInput(input, 'mobileNumber')

    if (isValid) {
      this.newOrExistData.mobile_number = parseInt(input);
    }

    this.isMobileNumberInvalid = !isValid;
  }



  lastNameChange(event: any) {
    // console.log("last_name",event)
    this.newOrExistData.last_name = event.target.value
  }


  firstNameChange(event: any) {
    const input = event.target.value;
    const isValid = this.validService.validateInput(input, 'firstName')

    if (isValid) {
      this.newOrExistData.first_name = input;
    }

    this.isFirstNameInvalid = !isValid;
  }



  editButtonClick($event: any) { }

  updateOnClick($event: any) {

    console.log("formvalid", this.isFormInvalid);


    const outputObject = { ...this.newOrExistData };
    delete outputObject.role;
    console.log("ADD/UPdate data :", this.newOrExistData,outputObject)
    this.subscription.add(this.apiService.addAdmin(outputObject).subscribe(res => {
      console.log(res, 'res added');
    }))
  }

  // In your component class
  get isFormInvalid(): boolean {
    return (
      this.isFirstNameInvalid ||
      this.isMobileNumberInvalid ||
      this.isEmailInvalid ||
      this.isPasswordInvalid
    );
  }


  cancelOnClick($event: any) {
    this.isSlideOverVisible = false;
  }

  deleteOnClick($event: any) { }

  addressChange(event: any) {
    this.newOrExistData.work_location_address = event.target.value
  }

  districtChange(event: any) {
    console.log("District_time", event)

    if (event) {
      this.newOrExistData.work_location_district = event
    }

    // if (event.target && event.target.value) {

    //   console.log("Selected_Value", event.target, event.target.value)
    //   this.newOrExistData.work_location_district = event.target.value
    //   this.subscription.add(this.apiService.getDistricts().subscribe((data) => {
    //   }))
    // }
  }

  areaChange($event: any) { }





}
interface NewOrExistData {
  role_id: number;
  role?: string

  first_name: string;
  last_name: string;
  mobile_number: number | null;
  email_id: string;
  password: string;
  department: string;
  department_id: string;
  work_location_district: string;
  work_location_address: string;

}