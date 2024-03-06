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
import { HmLoader } from "@app/shared/HmLoader/HmLoader";
import { AlertService } from "@app/Services/alert.service";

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
  areas:area|null = null;  
  getUserManagementRO: any;
  dataList: any;
  ListOfArea:area[]=[];
  isSlideOverVisible = false;
  isEditScenario = false;
  roForm!: FormGroup;
  roPassword!: FormGroup;
  fb: FormBuilder = new FormBuilder();
  isChangepwdNotClick: boolean = false;
  @Output() onSelectTabs: EventEmitter<any> = new EventEmitter();
  addROAreas($event: any) {

   if(this.areas!= null ){
    if(this.isEditScenario){
      const newarea = {
        pincode:this.areas.pincode,
        area:this.areas.area,
        district:this.areas.district,
        officerAreaId:0
      };
      this.ListOfArea.push(newarea);
      this.cdr.detectChanges();
      this.areas = null;
      return;
    }else{
      const newarea = {
        pincode:this.areas.pincode,
        area:this.areas.area,
        district:this.areas.district,
      };
      this.ListOfArea.push(newarea);
      this.cdr.detectChanges();
      this.areas = null;
    }
    
   }
   
  }
  roleList: any = [{
    roleId: 2,
    roleName: "RO"
  }]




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
    workLocationAddress: "",
  
    
  }
  userManagementRoDetails: any;
  districtList: any;
  totalCount: number = 1;

  search_user_type_id: number | undefined
  loading: boolean = false;
  pageNo: number = 0;
  pageSize: number = 10;

  areaList: any[]=[];

  private subscription: Subscription = new Subscription;


  constructor(private router: Router, private apiService: ApiService, private cdr: ChangeDetectorRef,private commonService:CommonService,private validService :ValidateService, private authservice: AuthService,private detailService: DetailService, private alertService: AlertService) {

  }
  async createRO(payload: addRO): Promise<boolean> {
    try {
      this.loading = true;
      const response = await this.apiService.addRO(payload)
      this.loading = false;
      const messageType = 'successNew';
      const position = 'topCenter';
      const message = "New Range Officer added successful 🎉";
      this.alertService.show(messageType, position, message, 5000);
      return response && response.total > 0;
    } catch (error) {
      console.error('Error checking if email exists:', error);
      return false;
    }
  }
  closeSlideover(event: any) {
    this.isSlideOverVisible = false;
  }
  
  async detailsPageLoad(event: any) {
      const type = "User RO page Details";
      const roId = event.admin_id
      await this.areaListPayload(roId)
      this.detailService.UserDetails(event, type, this.ListOfArea);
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
      workLocationPincode:[''],
      mobileNumber: ['', [Validators.required, this.validService.indianMobileValidator()]],
      emailId: ['', [Validators.required, Validators.email]],
      department: ['Tamil Nadu Forest Department'],
      workLocationDistrict: [''],
      departmentId:[null],
      workLocationArea:[''],
      workLocationAddress: [''],
      updated_on: [currentDate],
      isActive:[true],
      updated_by:[adminId],
      adminId:[null]
    });
    this.roForm.markAsPristine();
    this.roForm.markAsUntouched();
    this.cdr.detectChanges()
    // console.log("formdata", this.roForm, formattedDate1, currentDate1, formattedDate)
  }


  assignValuesToRoForm(obj: any) {
    const adminId1 = this.authservice.getUserData().adminsDetail.adminId
    const currentDate = this.commonService.getCurrentDateTime(1)    
    const district = obj.workLocationDistrict;
    const area = obj.workLocationArea;

    this.roForm.setValue({
      roleId: 2,
      adminId: obj.admin_id,
      firstName: obj.firstName || '',
      lastName: obj.lastName || '',
      mobileNumber: obj.mobileNumber || null,
      emailId: obj.emailId || '',
      department: obj.department || 'Tamil Nadu Forest Department',
      workLocationDistrict: district || '',
      workLocationArea: area || '',
      workLocationPincode: null,
      workLocationAddress: obj.workLocationAddress || '',
      isActive: obj.isActive || false,
      departmentId:obj.departmentId,
      updated_on: currentDate,
      updated_by: adminId1
    });

    this.cdr.detectChanges();

  }

  initROPasswordForm() {
    this.roPassword = this.fb.group({
      password: ['ooo', [Validators.required, this.validService.passwordValidator()]],
    });
  }
  async getRODetails(data:any) {
    try {
      const response = await this.apiService.getFieldOfficer(data);

      const roDetail = response.officerAreasList
      
      // this.assignValuesToRoForm(roDetail)
      this.cdr.detectChanges()


    } catch (error) {
      console.error('Error deleting DFO', error);
    }
  }

  onMultiIconClink(event: any) {
    this.initROFrom()
    this.initROPasswordForm()
    const roId = event.data.admin_id
    const workLocationPincode = event.data.workLocationPincode

    if (event.type == 'edit') {

      this.isSlideOverVisible = true;
      this.isEditScenario = true

      this.areaListPayload(roId)
      this.assignValuesToRoForm(event.data);

      // this.getRODetails(payload)

    }
    else if (event.type == 'delete') {

      this.onDeleteRO(roId)
    }
  }

  async areaListPayload(data:any){
    const payload = {
      "index": 0,
      "limit": 10,
      "orderByTable": "officerAreas",
      "orderByField": "officerAreaId",
      "sort": "asc",
      "aggregator": "and",
      "filters": [
          {
              "tableName": "officerAreas",
              "fieldName": "adminId",
              "operator": "=",
              "fieldValue": Number(data)
          }
      ]
    }
    await this.getDistrictArea(payload);
  }

  async onDeleteRO(id: number) {
    let payload ={
      "index": 0,
      "limit": 10,
      "orderByTable": "admins",
      "orderByField": "admin_id",
      "sort": "asc",
      "aggregator": "and",
      "filters": [
        {
          "tableName": "admins",
          "fieldName": "is_deleted",
          "operator": "=",
          "fieldValue": true
        }
      ]
    }
    try {
      const response = await this.apiService.deleteRO(payload,id);
      this.isSlideOverVisible = false
      this.getROList(10, 0, null)
    } catch (error) {
      console.error('Error deleting DFO', error);
    }
  }

  ngOnInit() {
    this.getROList(10, 0, null);
    this.initROFrom();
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

    } catch (error) {
      // console.log(error,'error');

    }

  }


  // user mgnt RO Table view

  async getROList(limit: number, index: number, search_by: string | null) {
    try {
      this.loading = true;
      const res = await this.apiService.getUserManagementRO(limit, index, search_by);
      if(!res.error){
        this.dataList = res.adminsList
        this.loading = false;
        console.error(res, "res", "data", this.dataList);
      }
      this.cdr.detectChanges()
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  }

  async getDistrictAreaBypincode(pincode: number) {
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

  async getDistrictArea(data:any) {
    try {
      const response = await this.apiService.getFieldOfficer(data);
      // Check if response is defined and contains saplinglist
      this.ListOfArea = []
      if (response && response.officerAreasList && Array.isArray(response.officerAreasList)) {
        response.officerAreasList.forEach((ele:any) => {
          const obj = {
            pincode: Number(ele.pincode),
            district: ele.district,
            area: ele.area,
            officerAreaId: Number(ele.officerAreaId) ? Number(ele.officerAreaId) : 0
          }
          this.ListOfArea.push(obj);
          this.cdr.detectChanges();

        });
      } else {
          console.error('Invalid or missing officerAreasList property in API response');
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
    this.ListOfArea = [];
    this.isEditScenario = false;
    this.isSlideOverVisible = true
  }
  
  tabChange(event: any) {
    this.onSelectTabs.emit(event);
    this.router.navigate([event.routerLink])
  }
  tableOnSearch(event: any) {
    this.search_by = event.target.value;
    this.getROList(this.limit, this.index, this.search_by)
  }

  
  editIconClick(event: any) {
    this.isEditScenario = true;
    this.isSlideOverVisible = !this.isSlideOverVisible;
  }

  pincodeChange(event: any) {
    
    if (event.toString().length == 6) {
      this.areas = {
        pincode: event,
        district: "",
        area:""

      };
      this.updateAddButtonState();
      this.getDistrictAreaBypincode(event);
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
    if (event.type == 'edit') {
      this.isSlideOverVisible = true;
      this.isEditScenario = true
    }
  }
  onStatusToggleChange(event: any) {
    this.roForm.get('isActive')?.setValue(event);
  }

  async deleteOnClick(event: any) { 
    const id = this.roForm.value.adminId
    this.onDeleteRO(id);
  }
  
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

  changePswdOnClick() {
    this.isChangepwdNotClick = !this.isChangepwdNotClick;
    if (!this.isChangepwdNotClick) {
      this.roPassword.get('password')?.setValue('')
    }
    
  }
  async changePassword(payload: any, id: number): Promise<boolean> {
    try {
      const response = await this.apiService.changePassword(payload, id);

      return response && response.error === false;
    } catch (error) {
      console.error('Error creating RO:', error);
      return false;
    }
  }
  async savePswdOnClick() {
    const id = this.roForm.value.adminId;
    try {
      const success = await this.changePassword(this.roPassword.value, id);

      if (success) {
        this.roPassword.reset();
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

      const payload = {
        "is_deleted": true,  // true only
        "updated_by": adminID,   // admin id 
        "updated_on": currentDate // time stamp format
      }
      if (officerAreaId!= 0) {
        const response = await this.apiService.userROareaDelete(officerAreaId, payload)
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
    if (this.areas !== null) {
        // Assuming 'event' contains the selected area object
        this.areas!.area = event.valuekey;
                this.updateAddButtonState();
        // this.getDistrictArea(event);
    }
}

  
    districtChange(event: any) {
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
    this.ListOfArea = [];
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
      workLocationArea: inputData.workLocationArea,
      workLocationAddress: inputData.workLocationAddress || '',
      areas: this.ListOfArea || [],
      isActive: inputData.isActive
    };
  }

  mapupdateFormat(inputData: any): any {
    return {
      first_name: inputData.firstName,
      last_name: inputData.lastName || '',
      mobile_number: inputData.mobileNumber,
      email_id: inputData.emailId,
      department: inputData.department || '',
      work_location_district: inputData.workLocationDistrict,
      work_location_address: inputData.workLocationAddress || '',
      areas: this.ListOfArea || [],
      isActive: inputData.isActive
    };
  }

  async updateOnClick($event: any) {
    this.roForm.markAllAsTouched();

    if (!this.isEditScenario) {
      
      if (this.roForm.valid) {
        const payload = this.mapDataToPostFormat(this.roForm.value);
        
        const isSuccess = await this.createRO(payload);
        
        if (!isSuccess) {
          this.isSlideOverVisible = false;
          this.roForm.reset();
          this.getROList(10, 0, null)
        }
      }
    }
    if (this.roForm.valid) {
      
      const id = this.roForm.value.adminId
      const payload = this.mapupdateFormat(this.roForm.value);
      
      const isSuccess = await this.editRO(payload, id)
      if (isSuccess) {
        this.isSlideOverVisible = false;
        this.roForm.reset();
        this.ListOfArea=[]
        this.getROList(10, 0, null)
      }
    }
  }


  async editRO(payload: addRO, id: number): Promise<boolean> {
    try {
      this.loading = true;
      const response = await this.apiService.editRO(payload, id);
      this.loading = false;
      if(!response.error){
        this.isSlideOverVisible = false;
        this.ListOfArea = [];
        this.getROList(10, 0, null);
      }
      else{
        console.error(response.error,'cannot update');
        
      }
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

