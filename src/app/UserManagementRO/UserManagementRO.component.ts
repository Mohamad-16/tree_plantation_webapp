import { ChangeDetectorRef, Component, EventEmitter, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router } from "@angular/router";
import { ApiService } from "@app/api.service";
import { Subscription } from "rxjs";
import { addRO } from "@app/Interface/add-dfo";
// import { FormBuilder, FormGroup, Validators,ValidationErrors } from "@angular/forms";
import { number } from "echarts";
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, ValidatorFn, Validators } from "@angular/forms";
import { CommonService } from "@app/Services/common.service";
import { ValidateService } from "@app/Services/validate.service";
import { AuthService } from "@app/Services/auth.service";
import {   area } from "@app/Interface/area";
import { DetailService } from "@app/Services/detail.service";


@Component({
  selector: "user-management-ro-component, UserManagementROComponent",
  templateUrl: './UserManagementRO.component.html', styleUrls: ['./UserManagementRO.component.css']
})
export class UserManagementROComponent {
  newOrExistData: any;
  isIconOpen: boolean = false
  icon: string = 'i-[hm--eyeoff]'
  inputtype: string = 'password';
  limit:number = 10;
  index:number = 0;
  search_by:string | null='';
  pincode!: number;

  rowCheck($event: Event) {
    throw new Error('Method not implemented.');
  }

  getUserManagementRO: any;
  dataList: any;
  // areas:ListOfArea[] =[];
ListOfArea:area[]=[];
  addROAreas($event: any) {
    console.log("list",this.ListOfArea,this.areas);

   if(this.areas!= null ){
    const newarea = {
      pincode:this.areas.pincode,
      area:this.areas.area,
      district:this.areas.district,
      officerAreaId:0
    };
    this.ListOfArea.push(newarea);
    console.log("listingg",this.ListOfArea);
    this.cdr.detectChanges();
  
    
    this.areas = null;
   
   }
   console.log("listofarea",this.ListOfArea);
   
  }
  newarea(newarea: any) {
    throw new Error("Method not implemented.");
  }

  roleList: any = [{
    roleId: 2,
    roleName: "RO"
  }]

  isSlideOverVisible = false;
  isEditScenario = false;
  roForm!: FormGroup;
  roPassword!: FormGroup;
  fb: FormBuilder = new FormBuilder();
  isChangepwdNotClick: boolean = false;



  tabList = [
    {
      name: "User",
      routerLink: "layout/usermanagementuser",
      current: false,
    },
    {
      name: "Range Officer",
      routerLink: "layout/usermanagementro",
      current: true,
    },
    {
      name: "DFO",
      routerLink: "layout/usermanagementadmin",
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
      columnName: "UserId",
      dataField: "departmentId",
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
      type: "email",
      columnName: "Email",
      dataField: "emailId",
      isSorting: true,
    }, {
      columnName: "Location",
      dataField: "workLocationDistrict",
      type: "text",
      isSorting: false,
    },
    {
      type: "badge",
      columnName: "Approval Status",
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


  columnList2 = [{
    columnName: "Pincode",
    dataField: "pincode",
    type: "text",
    isSorting: false,
  },
  {
    columnName: "District",
    dataField: "district",
    type: "text",
    isSorting: false,
  },
  {
    type: "text",
    columnName: "Area",
    dataField: "area",
    isSorting: true,
  },

  {
    type: "Action",
    columnName: "Action",
    dataField: "multiIcon",
    columnIcon: "",
    isSorting: true,
  },
  ];


 

  @Output() onSelectTabs: EventEmitter<any> = new EventEmitter();


  tabVariant = ''
  pageList = [5, 10, 25, 50, 75, 100];
  total = 10;

  data: NewOrExistData = {
    roleId: 2,
    firstName: "", // mandatory
    lastName: "",
    mobileNumber: null,
    emailId: "", // mandatory
    // mandatory
    department: "Tamilnadu Forest Department", //organization name  - may be it is default and fixed value 
    // user_id - how to handle this user id > auto generator or ..
    areas: [
      {
        pincode: "",
        district: "",
        area: "",
      }
    ],
    is_active: true,
    workLocationDistrict: "",
    workLocationAddress: "",
  
    
  }
  public userManagementRoDetails: any;
  // dataList: any;
  districtList: any;
  totalCount: number = 1;

  search_user_type_id: number | undefined

  pageNo: number = 0;
  pageSize: number = 10;

  areaList: any;

  private subscription: Subscription = new Subscription;


  constructor(private router: Router, private apiService: ApiService, private cdr: ChangeDetectorRef,private commonService:CommonService,private validService :ValidateService, private authservice: AuthService,private detailService: DetailService) {

    // this.subscription.add(this.apiService.getUserManagementDetails(2, this.pageSize, this.pageNo, this.search_by, this.search_user_type_id).subscribe((data) => {
    //   this.userManagementRoDetails = data;
    //   this.dataList = this.userManagementRoDetails.userList.data;
    //   this.totalCount = data.userList.totalCount
    //   console.log("Ro Data", data);
    // }));


  }
  async createRO(payload: addRO): Promise<boolean> {
    try {
      const response = await this.apiService.addRO(payload)
      // console.log("Response", response);

      return response && response.total > 0;
    } catch (error) {
      console.error('Error checking if email exists:', error);
      return false;
    }
  }
  closeSlideover(event: any) {
    this.isSlideOverVisible = false;
  }
  
  detailsPageLoad(event: any) {
    const type = "User RO page Details";
    this.detailService.UserDetails(event, type);
    this.router.navigate(["/layout/userdetails"]);   
  }


 // Forms
 initROFrom(){
  const adminId = this.authservice.getUserData()?.adminsDetail?.adminId
  // date with time : 2024-02-20 17:37:40  
  const currentDate = this.commonService.getCurrentDateTime(1)



    this.roForm = this.fb.group({
      roleId: [2, Validators.required],
      firstName: ['', Validators.required],
      lastName: [''],
      mobileNumber: ['', [Validators.required, Validators.pattern("^[0-9]*$")]],
      emailId: ['', [Validators.required, Validators.email]],
      department: ['Tamil Nadu Forest Department'],
      workLocationDistrict: ['Chennai', Validators.required],
      workLocationAddress: [''],
      updated_on: [currentDate],
      isActive:[false],
      updated_by:[adminId],

    });
    this.roForm.markAsPristine();
    this.roForm.markAsUntouched();
    this.cdr.detectChanges()
    // console.log("formdata", this.roForm, formattedDate1, currentDate1, formattedDate)
  }


  assignValuesToRoForm(obj: any) {
    const adminId = this.authservice.getUserData().adminsDetail.adminId
    // date with time : 2024-02-20 17:37:40  
    const currentDate = this.commonService.getCurrentDateTime(1)
    console.log("Admin_ID", adminId);


    this.roForm.setValue({
      roleId: 2,
      adminId: obj.adminId,
      firstName: obj.firstName || '',
      lastName: obj.lastName || '',
      mobileNumber: obj.mobileNumber || null,
      emailId: obj.emailId || '',
      department: obj.department || 'Tamil Nadu Forest Department',
      workLocationDistrict: obj.workLocationDistrict || '',
      workLocationPincode: obj.workLocationPincode || null,
      workLocationAddress: obj.workLocationAddress || '',
      isActive: obj.isActive || false,
      updated_on: currentDate,
      updated_by: adminId
    });

    this.cdr.detectChanges();

    console.log("Values assigned to dfoForm:", this.roForm.value);
  }

  initROPasswordForm() {
    this.roPassword = this.fb.group({
      password: ['ooo', [Validators.required, this.validService.passwordValidator()]],
    });
  }
  async getRODetails(id: number) {
    try {
      const response = await this.apiService.getDFODetails(id);
      console.log('DFO Details', response);

      const dfoDetail = response.adminsDetail


      this.assignValuesToRoForm(dfoDetail)
      this.cdr.detectChanges()


    } catch (error) {
      console.error('Error deleting DFO', error);
    }
  }

  onMultiIconClink(event: any) {
    this.initROFrom()
    this.initROPasswordForm()
    console.log("MultiIconCLiked", event);
    const roId = event.data.admin_id
    const workLocationPincode = event.data.workLocationPincode

    if (event.type == 'edit') {

      this.isSlideOverVisible = true;
      this.isEditScenario = true
      this.getDistrictArea(workLocationPincode)
      this.getRODetails(roId)

    }
    else if (event.type == 'delete') {

      this.onDeleteRO(roId)
      this.isSlideOverVisible = false
      this.getROList(10, 0, null)
    }
  }
  async onDeleteRO(id: number) {
    try {
      const response = await this.apiService.deleteDFO(id);
      this.getROList(this.limit, 0, null)
      console.log('Deleted successfully', response);
    } catch (error) {
      console.error('Error deleting DFO', error);
    }
  }




  ngOnInit() {
    this.getROList(10, 0, null)
  }
  async actionDelete(event: any) {
    let date = new Date();
    let formattedDate = date.toISOString().slice(0, 19).replace('T', ' ');
    let admin_Id = 3
    let dltData = {
      "is_deleted": true, //true
      "updated_by": admin_Id, // admin id
      "updated_on": formattedDate
    }
    let id = event.data.id;
    try {
      let deleteData = await this.apiService.updateUser(id, dltData);
      // console.log(deleteData,'delete output');

    } catch (error) {
      // console.log(error,'error');

    }

  }



  async getROList(limit: number, index: number, search_by: string | null) {
    try {
      const res = await this.apiService.getUserManagementRO(limit, index, search_by);
      this.dataList = res.adminsList
      this.cdr.detectChanges()
      console.error(res, "res", "data", this.dataList);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  }
  async getDistrictArea(pincode: number) {
    try {
      const response = await this.apiService.getPincodeDistrictAreaList(pincode);
      // Check if response is defined and contains saplinglist
      this.districtList = []
      this.areaList = []
      if (response && response.pincodesDetail) {
        this.districtList = response.pincodesDetail.districtList.map((district: any) => ({ key: district, value: district }));
        this.areaList = response.pincodesDetail.areaList.map((area: any) => ({ key: area, value: area }));
      } else {
        console.error('Invalid or missing pincodesDetail property in API response');
      }

    } catch (error) {
      // Handle error here
      console.error('Error fetching sapling table list:', error);
    }
  }
  controlHasErrors(controlName: string): boolean {
    const control = this.roForm.get(controlName);
    return !!control && control.invalid && (control.touched || control.dirty);
  }
  getErrorMessageForControl(controlName: string): string {
    const control = this.roForm.get(controlName);
    if (!control || !control.errors) {
      return '';
    }

    const errors: ValidationErrors = control.errors;

    if (errors["required"]) {
      return 'This field is required.';
    }

    if (errors["email"]) {
      return 'Invalid email format.';
    }

    if (errors["minlength"]) {
      return `Value must be at least ${errors["minlength"].requiredLength} characters long.`;
    }

    if (errors["maxlength"]) {
      return `Value cannot exceed ${errors["maxlength"].requiredLength} characters.`;
    }

    if (errors["pattern"]) {
      return 'Invalid format.';
    }

    if (errors["indianMobile"]) {
      return 'Invalid mobile number or Enter 10 digit.';
    }
    if (errors["pincodeInvalid"]) {
      return 'Invalid pincode'
    }
    if (errors["invalidPassword"]) {
      return 'Password must be at least 8 characters long, contain at least one uppercase letter and one digit, and should not contain "s".';
    }
    return '';
  }
  addOnClick(event: any) {
    this.initROFrom()
    this.isEditScenario = false;
    this.isSlideOverVisible = true
  }



  // addOnClick(event: any) {
  //   this.newOrExistData =
  //   {

  //     roleId: 0,
  //     firstName: "",
  //     lastName: "",
  //     mobileNumber: null,
  //     emailId: "",
  //     department: "Tamilnadu Forest Department",
  //     workLocationAddress: "",
  //     workLocationDistrict: "",
  //     areas: [
  //       {
  //         pincode: "",
  //         district: "",
  //         area: ""
  //       }
  //     ]
  //   }


  //   this.isEditScenario = false;
  //   this.isSlideOverVisible = !this.isSlideOverVisible;

  //   this.newOrExistData.department = "Tamilnadu Forest Department";
  // };
  tabChange(event: any) {
    this.onSelectTabs.emit(event);
    this.router.navigate([event.routerLink])
  }
  tableOnSearch(event: any) {
    this.search_by = event
    this.getROList(this.limit, this.index, this.search_by)
  }

  
  editIconClick(event: any) {
    this.isEditScenario = true;
    this.isSlideOverVisible = !this.isSlideOverVisible;
  }
areas:area|null = null;
  pincodeChange(event: any) {
    
    console.log("AUTO", event);

    if (event.toString().length == 6) {
      this.areas = {
        pincode: event,
        district: "",
        area:""

      };
      this.updateAddButtonState();
      this.getDistrictArea(event);
    }
  }
  isValid(): boolean {

    return !!this.areas && this.pincode!== null && this.pincode > 0;
  }
  private updateAddButtonState(): void {
    // Update the disabled state of the "Add" button
    const addButton = document.querySelector('.add-button') as HTMLButtonElement;
    if (addButton) {
      addButton.disabled = !this.isValid();
    }
  }
  
   PasswordIconClick(event: any) {
    console.log("icon");

    this.isIconOpen = !this.isIconOpen

    if (this.isIconOpen) {
      this.icon = 'i-[hm--eyeoff]'
      this.inputtype = 'password'
      return
    }
    this.icon = "i-[hm--eye]"
    this.inputtype = 'text'

  }


  openDetailedView(event: any) {
    // console.log("Detail_view", event)
  }

  multiIconClick(event: any) {
    // console.log("Delete", event);
    if (event.type == 'edit') {
      this.isSlideOverVisible = true;
      this.isEditScenario = true
    }
  }


  deleteOnClick(event: any) { }
  // pageOnChange(event: any) {
  //   this.pageNo = event;
  //   this.subscription.add(this.apiService.getUserManagementDetails(2, this.pageSize, this.pageNo, this.search_by, this.search_user_type_id).subscribe((data) => {
  //     this.userManagementRoDetails = data;
  //     this.adminsList = this.userManagementRoDetails.userList.data;
  //     this.totalCount = data.userList.totalCount
  //   }));
  // }
  onPageChange(event: any) {

    const index = (event.activePage - 1) * 10
    const limit = event.listPerPage;
    this.getROList(limit, index, null)
  }
  editButtonClick(event: any) { }
  firstNameChange(event: any) { }
  lastNameChange(event: any) { }
  mobileChange(event: any) { }
  emailChange(event: any) { }
  passwordChange(event: any) { }
  changePswdOnClick($event: any) {
    this.isChangepwdNotClick = !this.isChangepwdNotClick;
    if (!this.isChangepwdNotClick) {
      this.roPassword.get('password')?.setValue('')
    }


  }
  async changePassword(payload: any, id: number): Promise<boolean> {
    try {
      const response = await this.apiService.changePassword(payload, id);
      console.log("Response", response);

      return response && response.error === false;
    } catch (error) {
      console.error('Error creating DFO:', error);
      return false;
    }
  }
  async savePswdOnClick($event: any) {
    const id = this.roForm.value.adminId;

    try {
      const success = await this.changePassword(this.roPassword, id);

      if (success) {
        this.roForm.reset();
        this.isChangepwdNotClick = !this.isChangepwdNotClick;
        this.cdr.detectChanges()
      } else {
        console.error('Password change operation failed.');
      }
    } catch (error) {
      console.error('Error changing password:', error);
    }
  }
  async deleteButtonClick(event: any) {
    console.log("table", event);
    const { district, area, pincode,officerAreaId } = event.data;

    // Filter out the item that matches the provided saplingId, saplingName, and quantity
    const updatedList = this.ListOfArea.filter(item =>
      item.pincode !== pincode ||
      item.area!== area ||
      item.district!== district
    );

    if (event.type === 'delete') {
      const adminID = this.authservice.getUserData().adminId
      const currentDate = this.commonService.getCurrentDateTime(1)

      const deletePayload = {
        "is_deleted": true,  // true only
        "updated_by": adminID,   // admin id 
        "updated_on": currentDate // time stamp format
      }
      if (officerAreaId!= 0) {
        const response = await this.apiService.deleteRO(deletePayload, officerAreaId)
        if (response && response['error'] == false) {
          this.ListOfArea = updatedList;
          this.cdr.detectChanges()
          return
        }
      }
      this.ListOfArea = updatedList;
      this.cdr.detectChanges()
    }
    else if (event.type === 'edit') {

      this.ListOfArea = updatedList;
      this.cdr.detectChanges()

      this.areas = {
        pincode: pincode,
        area: area,
        district:district,

      }
      
    }
  }

  orgChange(event: any) { }
  userIdChange(event: any) { }
  roleChange(event: any) { }
  areaChange(event: any) {
    console.log("Area changed", event);
    if (this.areas !== null) {
        // Assuming 'event' contains the selected area object
        this.areas!.area = event.valuekey;
        this.updateAddButtonState();
        // this.getDistrictArea(event);
    }
}

  
    districtChange(event: any) {
      console.log("District changed", event);
      // Assuming 'event' contains the selected district object
      if (this.areas !== null) {
        // Assuming 'event' contains the selected area object
        this.areas!.district = event.valuekey;
      this.updateAddButtonState();
      // this.getDistrictArea(event);
    }
  }
    
  addressChange(event: any) { }
  deleteonClick(event: any) { }
  cancelOnClick($event: any) {
    this.roForm.reset()
    this.isSlideOverVisible = false;
  }

  mapDataToPostFormat(inputData: any): any {
    return {
      roleId: inputData.roleId,
      firstName: inputData.firstName,
      lastName: inputData.lastName || '',
      mobileNumber: inputData.mobileNumber,
      emailId: inputData.emailId,
      department: inputData.department || '',
      workLocationDistrict: inputData.workLocationDistrict,
      workLocationAddress: inputData.workLocationAddress || '',
      workLocationPincode: inputData.workLocationPincode

    };
  }

  async updateOnClick($event: any) {
    this.roForm.markAllAsTouched();

    if (!this.isEditScenario) {
      console.log("isedit",this.isEditScenario);
      
      if (this.roForm.valid) {
        console.log("Form data", this.roForm.value);
        const payload = this.mapDataToPostFormat(this.roForm.value);
        const isSuccess = await this.createRO(payload);

        if (isSuccess) {
          this.isSlideOverVisible = false;
          this.roForm.reset();
          this.getROList(10, 0, null)
        }
      }
    }
    console.log("Form value", this.roForm.value,this.roForm.valid,this.roForm);
    if (this.roForm.valid) {
      const id = this.roForm.value.adminId
      const isSuccess = await this.editRO(this.roForm.value, id)
      if (isSuccess) {
        this.isSlideOverVisible = false;
        this.roForm.reset();
        this.getROList(10, 0, null)
      }
    }
  }
  async editRO(payload: addRO, id: number): Promise<boolean> {
    try {
      const response = await this.apiService.editRO(payload, id);
      console.log("Response", response);

      return response && response.error === false;
    } catch (error) {
      console.error('Error creating DFO:', error);
      return false;
    }
  }

}
interface NewOrExistData {
  roleId: number,
  firstName: string;
  lastName: string;
  mobileNumber: number | null;
  emailId: string;
  department: string;
  workLocationDistrict: string;
  workLocationAddress: string;
  areas: [
    {
      pincode: "",
      district: "",
      area: "",
    }
  ];
  is_active: true

}
function initROFrom() {
  throw new Error("Function not implemented.");
}

