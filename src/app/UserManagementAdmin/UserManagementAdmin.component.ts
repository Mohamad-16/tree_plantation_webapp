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

  // add/edit form 

  dfoForm!: FormGroup
  fb: FormBuilder = new FormBuilder();







  public userManagementAdminDetails: any;
  private subscription: Subscription = new Subscription;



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
      console.log('Deleted successfully', response);
    } catch (error) {
      console.error('Error deleting DFO', error);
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
      roleId: [2, Validators.required],
      firstName: ['', Validators.required],
      lastName: [''],
      mobileNumber: ['', [Validators.required, Validators.pattern("^[0-9]*$")]],
      emailId: ['', [Validators.required, Validators.email]],
      department: ['Tamil Nadu Forest Department'],
      workLocationDistrict: ['', Validators.required],
      workLocationAddress: [''],
      userId: [''],
      workLocationPincode: [''],
      updated_on: [formattedDate],
      isActive: [false],
      updated_by: [adminId]
    });
    console.log("formdata", this.dfoForm, formattedDate1, currentDate1, formattedDate)
  }



  // Function to assign values to the dfoForm FormGroup
  assignValuesToDfoForm(obj: any) {

    this.dfoForm.setValue({
      roleId: 2,
      firstName: obj.firstName || '',
      lastName: obj.lastName || '',
      mobileNumber: obj.mobileNumber || null,
      emailId: obj.emailId || '',
      department: obj.department || 'Tamil Nadu Forest Department',
      workLocationDistrict: obj.workLocationDistrict || '',
      workLocationPincode: obj.workLocationPincode || null,
      workLocationAddress: obj.workLocationAddress || '',
      userId: obj.userId || '',

      isActive: obj.isActive || false,
      updated_on: obj.updatedOn || '',
      updated_by: obj.updatedBy || ''
    });

    this.cdr.detectChanges();

    console.log("Values assigned to dfoForm:", this.dfoForm.value);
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



  roleChange(event: any) {
  }

  addOnClick(event: any) {
    this.initDFOFrom()
    this.isEditScenario = false;
    this.isSlideOverVisible = true
    console.log("Formdata", this.dfoForm);



  }



  editIconClick(event: any) {

  }

  formatString(input: string): string {
    return input.charAt(0).toUpperCase() + input.slice(1).toLowerCase();
  }
  deleteIconClick(event: any) { }



  userIdChange(event: any) {

    console.log("Userid_change", event)
  }

  orgChange(event: any) {
  }

  changePswdOnClick($event: any) {
    this.icon = "i-[hm--eye]"
    console.log("changclicke", this.isChangepwdNotClick)
    this.isChangepwdNotClick = true
    console.log("changclicke", this.isChangepwdNotClick)


  }

  pincodeChange(event: any) {
    if (event.length == 6) {
      console.log("pincode", event);

      this.getDistricts(event)
    }



  }

  passwordChange(event: any) {
    const input = event.target.value;
    const isValid = this.validService.validateInput(input, 'password');

    if (isValid) {
    }

  }
  emailChange(event: any) {
    const input = event.target.value;
    const isValid = this.validService.validateInput(input, 'email')

    if (isValid) {
    }

    this.isEmailInvalid = !isValid; // Update isrequired attribute
  }

  mobileChange(event: any) {
    const input = event.target.value;
    const isValid = this.validService.validateInput(input, 'mobileNumber')

    if (isValid) {
    }

    this.isMobileNumberInvalid = !isValid;
  }



  lastNameChange(event: any) {
    // console.log("last_name",event)
  }


  firstNameChange(event: any) {



  }
  onStatusToggleChange(event: any) {
    console.log("Status Change", event);

    // this.newOrExistData= 


  }


  editButtonClick($event: any) { }

  updateOnClick($event: any) {


  }



  cancelOnClick($event: any) {
    this.isSlideOverVisible = false;
  }

  deleteOnClick($event: any) { }

  addressChange(event: any) {
  }

  districtChange(event: any) {
    console.log("District_time", event)

  }
  openDetailedView(event: any) {
  }


  areaChange($event: any) { }

  onChange() {

  }






  detailview(data: any) {
    console.log("Detail_View", data)
  }

  closeSlideover(event: any) {
    this.isSlideOverVisible = false;
    console.log("closeSlideover", event)
  }

  onPageChange(event: any) {
    console.log("page", event);

    const index = (event.activePage - 1) * 10;
    const limit = event.listPerPage
    this.getDFOTableData(limit, index, null)
  }

  onMultiIconClink(event: any) {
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




}

