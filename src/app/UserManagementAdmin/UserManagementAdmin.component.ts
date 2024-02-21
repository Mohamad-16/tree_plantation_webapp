import { ChangeDetectorRef, Component, EventEmitter, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router } from "@angular/router";
import { HttpClient } from '@angular/common/http';
import { ApiService } from "@app/api.service";
import { Subscription } from "rxjs";
import { ValidateService } from "@app/validate.service";
import { QueryParam } from "@app/Interface/query-param";
import { addDFO } from "@app/Interface/add-dfo";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { AuthService } from "@app/Services/auth.service";


@Component({
  selector: "user-management-admin-component, UserManagementAdminComponent",
  templateUrl: './UserManagementAdmin.component.html',
  styleUrls: ['./UserManagementAdmin.component.css']
})
export class UserManagementAdminComponent {
  dataList: any
  total: any

  tabList = [
    {
      name: "User",
      routerLink: "layout/usermanagementuser",
      current: false,
    },
    {
      name: "Range Officer",
      routerLink: "layout/usermanagementro",
      current: false,
    },
    {
      name: "DFO",
      routerLink: "layout/usermanagementadmin",
      current: true,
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
      columnName: "UserId",
      dataField: "userId",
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
      columnName: "Mobile No",
      dataField: "mobileNumber",
      type: "number",
      isSorting: false,
    },
    {
      type: "text",
      columnName: "Email",
      dataField: "emailId",
      isSorting: true,
    },
    {
      columnName: "Location",
      dataField: "workLocationDistrict",
      type: "text",
      isSorting: false,
    },
    {
      type: "badge",
      columnName: "Status",
      dataField: "isActive",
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

  // role drop down
  roleList: any = [{
    roleId: 1,
    roleName: "Admin ( DFO )"
  }]
  // district drop down
  // districtList : any 

  queryParamExistMailId: QueryParam = {
    "aggregator": "and",
    "filters": [
      {
        "tableName": "admins",
        "fieldName": "emailId",
        "operator": "=",
        "fieldValue": ""
      },
      {
        "tableName": "admins",
        "fieldName": "isDeleted",
        "operator": "=",
        "fieldValue": false
      }
    ]
  }

  // add/edit form 

  dfoForm!: FormGroup
  fb: FormBuilder = new FormBuilder();







  public userManagementAdminDetails: any;
  private subscription: Subscription = new Subscription;


  newOrExistData: NewOrExistData = {
    role_id: 0,
    role: "Admin ( DFO )",
    first_name: "", // mandatory
    last_name: "",
    mobile_number: null,
    email_id: "",  // mandatory
    password: "**********",  // mandatory
    department: "Tamilnadu Forest Department", //organization name  - may be it is default and fixed value 
    department_id: "", // user_id - how to handle this user id > auto generator or ..
    work_location_district: "",    // mandatory
    work_location_address: "",
    is_active: true

  }

  districtList: { key: string, value: string }[] = [
    { key: "Ariyalur", value: "Ariyalur" },
    { key: "Chengalpattu", value: "Chengalpattu" },
    { key: "Chennai", value: "Chennai" },
    { key: "Coimbatore", value: "Coimbatore" },
    { key: "Cuddalore", value: "Cuddalore" },
    { key: "Dharmapuri", value: "Dharmapuri" },
    { key: "Dindigul", value: "Dindigul" },
    { key: "Erode", value: "Erode" },
    { key: "Kallakurichi", value: "Kallakurichi" },
    { key: "Kancheepuram", value: "Kancheepuram" },
    { key: "Kanyakumari", value: "Kanyakumari" },
    { key: "Karur", value: "Karur" },
    { key: "Krishnagiri", value: "Krishnagiri" },
    { key: "Madurai", value: "Madurai" },
    { key: "Nagapattinam", value: "Nagapattinam" },
    { key: "Namakkal", value: "Namakkal" },
    { key: "Nilgiris", value: "Nilgiris" },
    { key: "Perambalur", value: "Perambalur" },
    { key: "Pudukkottai", value: "Pudukkottai" },
    { key: "Ramanathapuram", value: "Ramanathapuram" },
    { key: "Ranipet", value: "Ranipet" },
    { key: "Salem", value: "Salem" },
    { key: "Sivaganga", value: "Sivaganga" },
    { key: "Tenkasi", value: "Tenkasi" },
    { key: "Thanjavur", value: "Thanjavur" },
    { key: "Theni", value: "Theni" },
    { key: "Thoothukudi", value: "Thoothukudi" },
    { key: "Tiruchirappalli", value: "Tiruchirappalli" },
    { key: "Tirunelveli", value: "Tirunelveli" },
    { key: "Tirupathur", value: "Tirupathur" },
    { key: "Tiruppur", value: "Tiruppur" },
    { key: "Tiruvallur", value: "Tiruvallur" },
    { key: "Tiruvannamalai", value: "Tiruvannamalai" },
    { key: "Tiruvarur", value: "Tiruvarur" },
    { key: "Vellore", value: "Vellore" },
    { key: "Viluppuram", value: "Viluppuram" },
    { key: "Virudhunagar", value: "Virudhunagar" }
  ];
  




  isSlideOverVisible = false;
  isEditScenario = false;
  required = false;

  @Output() onSelectTabs: EventEmitter<any> = new EventEmitter();


  pageList = [10, 25, 50, 75, 100];
  isFirstNameInvalid: boolean = false;
  isMobileNumberInvalid: boolean = false;
  isEmailInvalid: boolean = false;
  isPasswordInvalid: boolean = false;
  search_user_type_id: number | undefined
  search_by: string | undefined
  pageNo: number = 0;
  pageSize: number = 10;

  icon: string = 'i-[hm--eyeoff]'
  isChangepwdNotClick: boolean = false

  errorMessage: string = '';










  constructor(private router: Router, private http: HttpClient, public apiService: ApiService, private cdr: ChangeDetectorRef, private validService: ValidateService, private authservice: AuthService) {



  }



  ngOnInit(): void {
    this.getDFOTableData(10, 0, null);
    this.initDFOFrom()
    console.log("d", this.roleList);

  }

  // loat the table data for schemes
  async getDFOTableData(limit: number, index: number, search_by: any | null | undefined) {
    try {
      const response = await this.apiService.getDFOList(limit, index, search_by);
      console.log("Response", response);
      if (response) {
        this.dataList = []
        this.dataList = response.adminsList;
        this.total = response.total;
        this.cdr.detectChanges()
      } else {
        console.error('Invalid response format');
      }
    } catch (error) {
      console.error('Error fetching schemes table list:', error);
    }
  }

  // exist mail id or not
  async mailIdExist(value: string): Promise<boolean> {
    try {
      this.queryParamExistMailId.filters[0].fieldValue = value;
      const payload = this.queryParamExistMailId;

      const response = await this.apiService.isMailIdExistOrNot(payload);
      console.log("Response", response);

      return response && response.total > 0;
    } catch (error) {
      console.error('Error checking if email exists:', error);
      return false;
    }
  }

  // add new DFO 

  async createDFO(payload: addDFO): Promise<boolean> {
    try {
      const response = await this.apiService.addDFO(payload)
      console.log("Response", response);

      return response && response.total > 0;
    } catch (error) {
      console.error('Error checking if email exists:', error);
      return false;
    }
  }







  // Forms
  initDFOFrom() {
    const adminId = this.authservice.getWebUserDetails().adminId;

    const currentDate = new Date();

    // date time with time zone : 2024-02-20T17:37:40.016Z
    const formattedDate = currentDate.toISOString();

    // date only : 2024-02-20
    const currentDate1 = new Date().toISOString().split('T')[0];

    // date with time : 2024-02-20 17:37:40  
    const formattedDate1 = currentDate.toISOString().slice(0, 19).replace('T', ' ');



    this.dfoForm = this.fb.group({
      roleId: [1, Validators.required],
      firstName: ['', Validators.required],
      lastName: [''],
      mobileNumber: ['', [Validators.required, Validators.pattern("^[0-9]*$")]],
      emailId: ['', [Validators.required, Validators.email]],
      department: ['Tamil Nadu Forest Department'],
      workLocationDistrict: ['Chennai', Validators.required],
      workLocationAddress: [''],
      userId: [''],
      updated_on: [formattedDate],

      updated_by: [adminId]
    });
    console.log("formdata", this.dfoForm, formattedDate1, currentDate1, formattedDate)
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
      this.total = data.userList.totalCount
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
    console.log("Formdata", this.dfoForm);

    this.newOrExistData = {
      role_id: 0,
      role: "Admin ( DFO )",
      first_name: "", // mandatory
      last_name: "",
      mobile_number: null,
      email_id: "",  // mandatory
      password: "**********",  // mandatory
      department: "Tamilnadu Forest Department", //organization name  - may be it is default and fixed value 
      department_id: "", // user_id - how to handle this user id > auto generator or ..
      work_location_district: "",    // mandatory
      work_location_address: "",
      is_active: true

    }
    this.isEditScenario = false;
    console.log("IsEditScenario is equal to ", this.isEditScenario)
    this.isSlideOverVisible = !this.isSlideOverVisible;

    this.newOrExistData.department = "Tamilnadu Forest Department";

  }



  editIconClick(event: any) {
    console.log("Editiconclick", event)
    if (event.event == 'add') {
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
    else if (event.event == 'delete') {
      console.log("DeleteAction")
    }
  }

  formatString(input: string): string {
    return input.charAt(0).toUpperCase() + input.slice(1).toLowerCase();
  }
  deleteIconClick(event: any) { }



  userIdChange(event: any) {

    console.log("Userid_change", event)
    this.newOrExistData.department_id = event.target.value
  }

  orgChange(event: any) {
    this.newOrExistData.department = event.target.value
  }

  changePswdOnClick($event: any) {
    this.icon = "i-[hm--eye]"
    console.log("changclicke", this.isChangepwdNotClick)
    this.isChangepwdNotClick = true
    console.log("changclicke", this.isChangepwdNotClick)

    this.newOrExistData.password = ''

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
  onStatusToggleChange(event: any) {
    console.log("Status Change", event);

    // this.newOrExistData= 


  }


  editButtonClick($event: any) { }

  updateOnClick($event: any) {

    console.log("formvalid", this.isFormInvalid);



    // this.subscription.add(this.apiService.addAdmin(outputObject).subscribe(res => {
    //   console.log(res, 'res added');
    // }))


    // for admin Add
    if (!this.isEditScenario) {
      const addAdmin: addNewadmin = {

        role_id: this.newOrExistData.role_id,
        first_name: this.newOrExistData.first_name,
        last_name: this.newOrExistData.last_name,
        mobile_number: this.newOrExistData.mobile_number || 0, // Assuming mobile_number is optional
        email_id: this.newOrExistData.email_id,
        department: this.newOrExistData.department,
        work_location_district: this.newOrExistData.work_location_district,
        work_location_address: this.newOrExistData.work_location_address
      };

      console.log("ADD/UPdate data :", addAdmin)

      this.subscription.add(this.apiService.addAdmin(addAdmin).subscribe(res => {
        console.log(res, 'res added _ admin successfully');
        this.isSlideOverVisible = false
        this.onChange()

      }, (error: any) => {
        console.error('Error occurred:', error);
        this.errorMessage = error.error.message
        // You can handle the error here, display a message, or take any appropriate action
      }
      ))






    }
    else {

    }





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
      this.newOrExistData.work_location_district = event.value
    }

    // if (event.target && event.target.value) {

    //   console.log("Selected_Value", event.target, event.target.value)
    //   this.newOrExistData.work_location_district = event.target.value
    //   this.subscription.add(this.apiService.getDistricts().subscribe((data) => {
    //   }))
    // }
  }
  openDetailedView(event: any) {
    // console.log(event,'details event');

    // this.router.navigate(['saplingsdetailview']);
  }
  iconClickView(event: any) {
    if (event.type === 'edit') {
      console.log('event edit', event);
      this.isSlideOverVisible = true
      this.isEditScenario = true

      this.newOrExistData.first_name = event.data.userName
      this.newOrExistData.mobile_number = event.data.mobileNo
      this.newOrExistData.email_id = event.data.email
      this.newOrExistData.work_location_district = event.data.location
      this.newOrExistData.is_active = event.data.is_active

      console.log("edit view", this.newOrExistData)



    }
    else {
      // console.log('event delete',event);
    }
  }

  areaChange($event: any) { }

  onChange() {
    this.subscription.add(this.apiService.getUserManagementDetails(1, this.pageSize, this.pageNo, this.search_by, this.search_user_type_id).subscribe((data) => {
      this.userManagementAdminDetails = data;
      this.search_user_type_id = 1;
      this.dataList = this.userManagementAdminDetails.userList.data;
      this.total = data.userList.totalCount
      console.log("UsermanagementDetails", this.dataList, "dtat", data);

      this.newOrExistData.role_id = 1
      this.newOrExistData.role = "Admin ( DFO )"
    }));
  }






  detailview(data: any) {
    console.log("Detail_View", data)
  }

  closeSlideover(event: any) {
    this.isSlideOverVisible = false;
    console.log("closeSlideover", event)
  }

  onPageChange(event: any) {
    const index = (event.activePage - 1) * 10;
    this.getDFOTableData(event.listPerPage, index, null);
  }


}







interface NewOrExistData {
  role_id: number;
  role: string

  first_name: string;
  last_name: string;
  mobile_number: number | null;
  email_id: string;
  password: string;
  department: string;
  department_id: string;
  work_location_district: string;
  work_location_address: string;
  is_active: boolean

}





interface editStatus {

  "is_active": boolean,   // true or false 
  "updated_on": string,  // current date and time format   2024-01-18 07:18:49.938
  "updated by": number  // admin id ( get from admin details)

}



interface addNewadmin {
  "role_id": number, // here role-id = 1 only  1-> (Admin - DFO ) // mandatory
  "first_name": string, // mandatory
  "last_name": string,
  "mobile_number": number,  // mandatory
  "email_id": string,  // mandatory
  "department": string, //organization name  - may be it is default and fixed value 
  "work_location_district": string,    // mandatory
  "work_location_address": string
}

interface changePassword {
  "password": string,
  "updated_on": string, // current date and time format   2024-01-18 07:18:49.938
  "updated by": number // admin id ( get from admin details)
}