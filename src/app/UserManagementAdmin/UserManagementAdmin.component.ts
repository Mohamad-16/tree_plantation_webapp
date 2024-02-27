import { ChangeDetectorRef, Component, EventEmitter, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Router } from "@angular/router";
import { HttpClient } from '@angular/common/http';
import { ApiService } from "@app/api.service";
import { Subscription } from "rxjs";
import { ValidateService } from "@app/Services/validate.service";
import { QueryParam } from "@app/Interface/query-param";
import { addDFO } from "@app/Interface/add-dfo";
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, ValidatorFn, Validators } from "@angular/forms";
import { AuthService } from "@app/Services/auth.service";
import { CommonService } from "@app/Services/common.service";


@Component({
  selector: "user-management-admin-component, UserManagementAdminComponent",
  templateUrl: './UserManagementAdmin.component.html',
  styleUrls: ['./UserManagementAdmin.component.css']
})
export class UserManagementAdminComponent {


  @Output() onSelectTabs: EventEmitter<any> = new EventEmitter();

  // table list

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

  pageList = [10, 25, 50, 75, 100];


  // role drop down
  roleList: any = [{
    roleId: 2,
    roleName: "Admin ( DFO )"
  }]
  // district drop down
  districtList: any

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


  isSlideOverVisible = false;
  isEditScenario = false;


  // add/edit form 

  dfoForm!: FormGroup
  dfoPassword!: FormGroup;

  fb: FormBuilder = new FormBuilder();


  public userManagementAdminDetails: any;
  private subscription: Subscription = new Subscription;


  // fliter variables
  limit: number = 10;
  index: number = 0;
  search_by: string | null = '';

  //  password change
  isIconOpen: boolean = false
  icon: string = 'i-[hm--eyeoff]'
  isChangepwdNotClick: boolean = false


  submitted: boolean = false;
  changePasswordBtn: string = 'Change Password';
  inputtype: string = 'password';




  constructor(private router: Router, private http: HttpClient, public apiService: ApiService, private cdr: ChangeDetectorRef,private commonService: CommonService,  private validService: ValidateService, private authservice: AuthService) {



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

  // create dfo
  async createDFO(payload: addDFO): Promise<boolean> {
    try {
      const response = await this.apiService.addDFO(payload);
      console.log("Response", response);

      return response && response.error === false;
    } catch (error) {
      console.error('Error creating DFO:', error);
      return false;
    }
  }
  // edit dfo
  async editDFO(payload: addDFO, id: number): Promise<boolean> {
    try {
      const response = await this.apiService.editDFO(payload, id);
      console.log("Response", response);

      return response && response.error === false;
    } catch (error) {
      console.error('Error creating DFO:', error);
      return false;
    }
  }


  // change password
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

  // load the district list
  async getDistricts(pincode: number) {
    try {
      const response = await this.apiService.getPincodeDistrictAreaList(pincode);
      // Check if response is defined and contains district list
      if (response && response.pincodesDetail) {
        this.districtList = []
        this.districtList = response.pincodesDetail.districtList.map((district: any) => ({ key: district, value: district }));
        console.log("district list", this.districtList);

        this.cdr.detectChanges()
      } else {
        console.error('Invalid or missing pincodesDetail property in API response');
      }

    } catch (error) {
      // Handle error here
      console.error('Error fetching sapling table list:', error);
    }
  }

  // get particular dfo data
  async getDFODetails(id: number) {
    try {
      const response = await this.apiService.getDFODetails(id);
      console.log('DFO Details', response);

      const dfoDetail = response.adminsDetail


      this.assignValuesToDfoForm(dfoDetail)
      this.cdr.detectChanges()


    } catch (error) {
      console.error('Error deleting DFO', error);
    }
  }

  // delete DFO
  async onDeleteDFO(id: number) {
    try {
      const response = await this.apiService.deleteDFO(id);
      this.getDFOTableData(this.limit, 0, null)
      console.log('Deleted successfully', response);
    } catch (error) {
      console.error('Error deleting DFO', error);
    }
  }





  // Forms
  initDFOFrom() {
    const adminId = this.authservice.getUserData().adminsDetail.adminId
    // date with time : 2024-02-20 17:37:40  
    const currentDate = this.commonService.getCurrentDateTime(1)



    this.dfoForm = this.fb.group({
      roleId: [1, Validators.required],
      adminId: [],
      firstName: ['', Validators.required],
      lastName: [''],
      mobileNumber: ['', [Validators.required, this.validService.indianMobileValidator()]],
      emailId: ['', [Validators.email, Validators.required]],
      department: ['Tamil Nadu Forest Department'],
      workLocationDistrict: ['', Validators.required],
      workLocationPincode: ['', [Validators.required, this.validService.pincodeValidator()]],
      workLocationAddress: [''],
      departmentId: [''],
      updated_on: [currentDate],
      isActive: [false],
      updated_by: [adminId]
    });

    this.dfoForm.markAsPristine();
    this.dfoForm.markAsUntouched();


    this.cdr.detectChanges()
  }

  initDFOPasswordForm() {
    this.dfoPassword = this.fb.group({
      password: ['ooo', [Validators.required, this.validService.passwordValidator()]],
    });
  }


  // Function to assign values to the dfoForm FormGroup
  assignValuesToDfoForm(obj: any) {
    const adminId = this.authservice.getUserData().adminsDetail.adminId
    // date with time : 2024-02-20 17:37:40  
    const currentDate = this.commonService.getCurrentDateTime(1)
    console.log("Admin_ID", adminId);


    this.dfoForm.setValue({
      roleId: 1,
      adminId: obj.adminId,
      firstName: obj.firstName || '',
      lastName: obj.lastName || '',
      mobileNumber: obj.mobileNumber || null,
      emailId: obj.emailId || '',
      department: obj.department || 'Tamil Nadu Forest Department',
      workLocationDistrict: obj.workLocationDistrict || '',
      workLocationPincode: obj.workLocationPincode || null,
      workLocationAddress: obj.workLocationAddress || '',
      departmentId: obj.departmentId || '',
      isActive: obj.isActive || false,
      updated_on: currentDate,
      updated_by: adminId
    });

    this.cdr.detectChanges();

    console.log("Values assigned to dfoForm:", this.dfoForm.value);
  }

  // Function to map input data to the post method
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



  // Function to check if a control has errors
  controlHasErrors(controlName: string): boolean {
    const control = this.dfoForm.get(controlName);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  // Function to get error message for a specific control
  getErrorMessageForControl(controlName: string): string {
    const control = this.dfoForm.get(controlName);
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
    if (errors['pincodeInvalid']) {
      return 'Invalid pincode'
    }
    if (errors["invalidPassword"]) {
      return 'Password must be at least 8 characters long, contain at least one uppercase letter and one digit, and should not contain "s".';
    }
    return '';
  }


  tabChange(event: any) {
    this.onSelectTabs.emit(event);
    this.router.navigate([event.routerLink])
  }
  tableOnSearch(event: any) {
    this.search_by = event
    this.getDFOTableData(this.limit, this.index, this.search_by)
  }

  addOnClick(event: any) {
    this.initDFOFrom()
    this.isEditScenario = false;
    this.isSlideOverVisible = true
  }



  pincodeChange(event: any) {
   

    if (event.toString().length == 6) {

      this.dfoForm.controls['workLocationPincode'].setValue(parseInt(event));

      this.getDistricts(event)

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

  changePswdOnClick($event: any) {
    this.isChangepwdNotClick = !this.isChangepwdNotClick;
    if (!this.isChangepwdNotClick) {
      this.dfoPassword.get('password')?.setValue('')
    }

  }

  async savePswdOnClick($event: any) {
    const id = this.dfoForm.value.adminId;

    try {
      const success = await this.changePassword(this.dfoPassword, id);

      if (success) {
        this.dfoForm.reset();
        this.isChangepwdNotClick = !this.isChangepwdNotClick;
        this.cdr.detectChanges()
      } else {
        console.error('Password change operation failed.');
      }
    } catch (error) {
      console.error('Error changing password:', error);
    }
  }




  
  async updateOnClick($event: any) {
    this.dfoForm.markAllAsTouched();

    if (!this.isEditScenario) {
      console.log("isedit",this.isEditScenario);
      
      if (this.dfoForm.valid) {
        console.log("Form data", this.dfoForm.value);
        const payload = this.mapDataToPostFormat(this.dfoForm.value);
        const isSuccess = await this.createDFO(payload);

        if (isSuccess) {
          this.isSlideOverVisible = false;
          this.dfoForm.reset();
          this.getDFOTableData(10, 0, null)
        }
      }
    }
    console.log("Form value", this.dfoForm.value,this.dfoForm.valid,this.dfoForm);
    if (this.dfoForm.valid) {
      const id = this.dfoForm.value.adminId
      const isSuccess = await this.editDFO(this.dfoForm.value, id)
      if (isSuccess) {
        this.isSlideOverVisible = false;
        this.dfoForm.reset();
        this.getDFOTableData(10, 0, null)
      }
    }
  }

  cancelOnClick($event: any) {
    this.dfoForm.reset()
    this.isSlideOverVisible = false;
  }

  detailview(data: any) {
    console.log("Detail_View", data)
  }
  closeSlideover(event: any) {
    this.isSlideOverVisible = false;
  }
  onPageChange(event: any) {
    this.index = (event.activePage - 1) * 10;
    this.limit = event.listPerPage
    this.getDFOTableData(this.limit, this.index, null)
  }

  onMultiIconClink(event: any) {
    this.initDFOFrom()
    this.initDFOPasswordForm()
    console.log("MultiIconCLiked", event);
    const dfoId = event.data.admin_id
    const workLocationPincode = event.data.workLocationPincode

    if (event.type == 'edit') {

      this.isSlideOverVisible = true;
      this.isEditScenario = true
      this.getDistricts(workLocationPincode)
      this.getDFODetails(dfoId)

    }
    else if (event.type == 'delete') {

      this.onDeleteDFO(dfoId)
      this.isSlideOverVisible = false
      this.getDFOTableData(10, 0, null)
    }
  }


  editButtonClick($event: any) { }

  deleteOnClick($event: any) { }

  addressChange(event: any) {
  }

  districtChange(event: any) {
  }
  openDetailedView(event: any) {
  }
  areaChange($event: any) { }

  onChange() {

  }


  passwordChange(event: any) {
  }
  emailChange(event: any) {
  }

  mobileChange(event: any) {
  }
  lastNameChange(event: any) {
  }
  firstNameChange(event: any) {
  }
  onStatusToggleChange(event: any) {
  }

  roleChange(event: any) {
  }


  editIconClick(event: any) {
  }

  deleteIconClick(event: any) { }



  userIdChange(event: any) {
  }

  orgChange(event: any) {
  }

}

