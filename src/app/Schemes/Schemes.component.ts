import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, OnInit, ViewChild } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Subject, Subscription, } from "rxjs";
import { HttpClient } from "@angular/common/http";
import { ApiService } from "@app/api.service";
import { QueryParam } from "@app/Interface/query-param";
import { SchemesTableResponse } from "@app/Interface/schemes-table-response";
import { SaplingsTableResponse } from "@app/Interface/saplings-table-response";
import { PincodeResponse } from "@app/Interface/pincode-response";
import { SchemesSaplingsTableList, SchemesSaplingsTableListSelect } from "@app/Interface/schemes-saplings-table-list";
import { CreateSchemes, schemeAttachment, schemeTime } from "@app/Interface/create-schemes";
import { AbstractControl, FormArray, FormBuilder, FormGroup, ValidationErrors, ValidatorFn, Validators } from "@angular/forms";
import { QueryDeleteParam } from "@app/Interface/query-delete-param";
import { CommonService } from "@app/Services/common.service";
import { ValidateService } from "@app/Services/validate.service";
import { AuthService } from "@app/Services/auth.service";
import { TimeFormatService } from "@app/Services/time-formate.service";

@Component({
  selector: "schemes-component, SchemesComponent",
  templateUrl: './Schemes.component.html',
  styleUrls: ['./Schemes.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SchemesComponent implements OnInit {


  // table data
  columnList = [
    {
      type: "checkbox",
      columnName: "Checkbox",
      dataField: "checkbox",
      isSorting: true,
    },
    {
      columnName: "Name",
      dataField: "schemeName",
      type: "text",
      isSorting: false,
      subText: {
        type: 'subText',
        subDataField: 'area',
        rowCellClass: "text-gray-400 text-xs",

      }
    },
    {
      columnName: "Owner",
      dataField: "organizerName",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "Mobile No",
      dataField: "organizerMobileNumber",
      type: "number",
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
      isSorting: true,
      isAction: true,
      subStatus: "icon",
    },
  ];
  dataList: any;


  // Pagination
  pageList = [10, 25, 50, 75, 100];
  total: number = 0;




  districtList: any[] = [];
  areaList: any[] = [];

  autoCompleteDataList: any[] = [];
  isCreated: boolean = false;
  buttonText: string = '';

  public schemeDetails: any;
  isSlideOverVisible: boolean = false;
  isEditScenario: boolean = false
  isImageUpload: boolean = false
  fileData: any = [];

  eventStartDate: any;
  eventEndDate: any;

  fb: FormBuilder = new FormBuilder();
  schemesForm!: FormGroup
  schemeAttachments: schemeAttachment | null = null
  schemeTime: schemeTime | null = null

  // selectedSapling: SchemesSaplingsTableList ;
  schemesSaplingDataList: SchemesSaplingsTableList[] = []; // Assuming you have the sapling data list
  selectedSapling: SchemesSaplingsTableListSelect | null = null;
  quantity: number | null = null;


  saplingDataList: any


  // dataList = [
  //   {
  //     name: "The Agri Horticultural Society Gardens",
  //     subText: "Gopalapuram, Chennai",
  //     owner: "Santhosh Kumar",
  //     mobileNo: "+91 - 98765 43210",
  //     statusText: {
  //       text: "Available",
  //       variant: "error",
  //       type: "status",
  //     },
  //     badge:'Active',
  //     Action: "i-[hm--dotshorizontal]",
  //   },
  //   {
  //     name: "Tamil Nadu Government Horticulture",
  //     subText: "Arumbakkam, Chennai",
  //     owner: "Sathish Kumarr",
  //     mobileNo: "+91 - 98765 43210",
  //     statusText: {
  //       text: "Available",
  //       variant: "success",
  //       type: "status",
  //     },
  //     badge:'Active',
  //     Action: "i-[hm--dotshorizontal]"
  //   },
  //   {
  //     name: "Kaivalya Garden Center",
  //     subText: "Anna Nagar, Chennai",
  //     owner: "Akash",
  //     mobileNo: "+91 - 98765 43210",
  //     statusText: {
  //       text: "Available",
  //       variant: "success",
  //       type: "status",
  //     },
  //     badge:'Inactive',
  //     Action: "i-[hm--dotshorizontal]"
  //   },
  //   {
  //     name: "Gaja Nursery & Garden",
  //     subText: "Choolaimedu, Chennai",
  //     owner: "Senthil Kumar",
  //     mobileNo: "+91 - 98765 43210",
  //     statusText: {
  //       text: "Available",
  //       variant: "error",
  //       type: "status",
  //     },
  //     badge:'Inactive',
  //     Action: "i-[hm--dotshorizontal]"
  //   },
  //   {
  //     name: "Chennai Nursery Garden",
  //     subText: "Tharamani, Chennai",
  //     owner: "Ashok Selvan",
  //     mobileNo: "+91 - 98765 43210",
  //     statusText: {
  //       text: "Available",
  //       variant: "error",
  //       type: "status",
  //     },
  //     badge:'Active',
  //     Action: "i-[hm--dotshorizontal]"
  //   },
  //   {
  //     name: "Anand Nursery & Garden",
  //     subText: "Kolathur, Chennai",
  //     owner: "Kumara Raja",
  //     mobileNo: "+91 - 98765 43210",
  //     statusText: {
  //       text: "Available",
  //       variant: "success",
  //       type: "status",
  //     },
  //     badge:'Inactive',
  //     Action: "i-[hm--dotshorizontal]"
  //   },
  // ];
  columnList2 = [

    {
      columnName: "Name",
      dataField: "saplingName",
      subStatus: "avatar",
      subImageDataField: "imageData",
      cellClassKey: "cellClass",
      subImagePosition: "right",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "Saplings Quantity",
      dataField: "quantity",
      type: "number",
      isSorting: false,
    },
    {
      type: "multiActionIcon",
      columnName: "Action",
      dataField: "multiIcon",
      isSorting: true,
      isAction: true,
      subStatus: "icon",
    },
  ];
  dataList2 = [
    {
      name: "Banyan tree",
      imageData: "assets/IMG00244.png",
      saplingsQuantity: "100",
      action: "i-[hm--trash01]",
    },
    {
      name: "Peepal",
      imageData: "assets/IMG00245.png",
      saplingsQuantity: "100",
      action: "i-[hm--trash01]",
    },
    {
      name: "Sandal wood tree",
      imageData: "assets/IMG00246.png",
      saplingsQuantity: "100",
      action: "i-[hm--trash01]",
    },
    {
      name: "Neem tree",
      imageData: "assets/IMG00247.png",
      saplingsQuantity: "100",
      action: "i-[hm--trash01]",
    },
    {
      name: "Bamboo",
      imageData: "assets/IMG00248.png",
      saplingsQuantity: "100",
      action: "i-[hm--trash01]",
    },
  ];



  isSelected: boolean = false
  selectedRowIds: any = []



  queryOptionsSchemes: QueryParam = {
    index: 0,
    limit: 10,
    orderByTable: 'schemes',
    orderByField: 'scheme_id',
    sort: 'desc',
    aggregator: 'and',
    filters: [
      {
        tableName: 'schemes',
        fieldName: 'is_deleted',
        operator: '=',
        fieldValue: false
      },
      {
        tableName: 'schemes',
        fieldName: 'schemeName',
        operator: 'like',
        fieldValue: ''
      }
    ]
  };

  queryOptionsSaplings: QueryParam = {
    "index": 0,
    "limit": 100,
    "orderByTable": "saplings",
    "orderByField": "saplingId",
    "sort": "asc",
    "aggregator": "and",
    "filters": [
      {
        "tableName": "saplings",
        "fieldName": "isActive",
        "operator": "=",
        "fieldValue": true
      }
    ]
  }

  querySchemeSaplingList: QueryParam = {
    "index": 0,
    "limit": 30,
    "orderByTable": "schemeSaplings",
    "orderByField": "schemeId",
    "sort": "asc",
    "aggregator": "and",
    "filters": [
      {
        "tableName": "schemeSaplings",
        "fieldName": "schemeId",
        "operator": "=",
        "fieldValue": 0
      }
    ]
  }

  imageSrc: string = '../../assets/forest1.png';
  // imageSrc: string =this.apiurl+'uploads/d3579c53-0fee-4d60-ac7c-1943af16b784.png'




  constructor(public apiService: ApiService, private timeFormat: TimeFormatService, private commonService: CommonService, private validService: ValidateService, private authservice: AuthService, private cdr: ChangeDetectorRef) {

  }


  ngOnInit(): void {
    this.isImageUpload = true
    this.getSchemeTableData(this.queryOptionsSchemes)
    this.initSchmesForm()
  }





  // loat the table data for schemes
  async getSchemeTableData(payload: QueryParam) {
    try {
      const response = await this.apiService.getSchemesTableList(payload);
      console.log("Response", response);

      // Check if response is defined and contains schemesList
      if (response) {
        this.dataList = []
        this.dataList = response.schemesList;
        this.total = response.total;
        this.cdr.detectChanges()
      } else {
        // Handle the case when response is undefined or schemesList is not present
        console.error('Invalid response format');
      }
    } catch (error) {
      // Handle error here
      console.error('Error fetching schemes table list:', error);
    }
  }



  // load the sapling data for suggestion
  async getSaplingList(payload: QueryParam) {
    try {
      const response = await this.apiService.getSablingsList(payload);
      // Check if response is defined and contains saplinglist
      if (response) {
        this.saplingDataList = []
        this.saplingDataList = response.saplingsList;
        console.log("saplingList", this.saplingDataList)

        this.cdr.detectChanges()
      } else {
        // Handle the case when response is undefined or saplinglist is not present
        console.error('Invalid response format');
      }
    } catch (error) {
      // Handle error here
      console.error('Error fetching sapling table list:', error);
    }
  }


  // load the district & area list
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

  // add schemes
  async addScheme(payload: CreateSchemes) {


    try {
      const response = await this.apiService.creatScheme(payload);
      console.log('Scheme added successfully:', response);
      // Handle success here
      return response;
    } catch (error) {
      console.error('Error adding scheme:', error);
      // Handle error here if needed
    }
  }
  // edit schemes
  async editScheme(payload: CreateSchemes, id: number) {

    try {
      const response = await this.apiService.updateScheme(payload, id);
      console.log('Scheme update successfully:', response);
      // Handle success here
      return response;
    } catch (error) {
      console.error('Error editing scheme:', error);
      // Handle error here if needed
    }
  }

  async getSchemeById(id: number) {
    try {
      console.log("GetschemeByID", id);
      this.querySchemeSaplingList.filters[0].fieldValue = id;
      let scheme = await this.apiService.getSchemeById(id);
      // let schemeSaplings = await this.apiService.getSchemesSablingList(this.querySchemeSaplingList);

      // const schemeDetails = scheme.schemeDetails;
      // const convertedSchemeSaplingList = this.mapToSchemesSaplingsTableList(schemeSaplings.schemeSaplingsList);
      console.log("res scheme", scheme,);

      // const mergedScheme = {
      //   ...schemeDetails,
      //   saplingDetails: convertedSchemeSaplingList
      // };

      // Ensure all asynchronous operations are completed before setting form values

      await this.assignValuesToSchemeForm(scheme.schemesDetail);

    } catch (error) {
      console.error('Error fetching scheme by ID:', error);
      throw error;
    }
  }


  async getSchemeSablingList(payload: QueryParam) {
    try {
      const response = await this.apiService.getSchemesSablingList(payload);
      console.log("Response", response);
      this.schemesSaplingDataList = [];

      this.assignSchemesSaplingDataList(this.mapToSchemesSaplingsTableList(response.schemeSaplingsList))

    } catch (error) {
      // Handle error here
      console.error('Error fetching schemessAPLING table list:', error);
    }
  }
  initSchmesForm() {
    const adminId = this.authservice.getUserData().adminsDetail.adminId;
    const currentDate = this.commonService.getCurrentDateTime(1);

    this.schemesForm = this.fb.group({
      schemeId: [0],
      schemeName: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(350)]],
      attachment: [''],
      description: ['' || null],
      venue: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(350)]],
      addressLine1: ['' || null, Validators.maxLength(350)],
      pincode: ['' || null, [Validators.required, this.validService.pincodeValidator()]],
      area: ['', Validators.required],
      district: ['', Validators.required],
      schemeStartDate: ['', Validators.required],
      schemeEndDate: [''],
      schemeStartTime: ['', Validators.required],
      schemeEndTime: ['', Validators.required], // Corrected typo here
      profileImage: [''],
      organizerName: ['' || null],
      organizerMobileNumber: ['' || null, [Validators.required, this.validService.indianMobileValidator()]],
      isActive: [true],
      createdBy: [adminId],
      updated_on: [currentDate],
      updated_by: [adminId],
    });
  }



  // initSchmesForm() {

  //   const adminId = this.authservice.getUserData().adminsDetail.adminId
  //   // date with time : 2024-02-20 17:37:40  
  //   const currentDate = this.commonService.getCurrentDateTime(1)


  //   this.schemesForm = this.fb.group({
  //     schemeId: [''],
  //     schemeName: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(350)]],
  //     attachment: [''],
  //     description: ['' || null],
  //     venue: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(350)]],
  //     addressLine1: ['' || null, Validators.maxLength(350)],
  //     // addressLine2: ['' || null],
  //     pincode: ['' || null, [Validators.required, this.validService.pincodeValidator()]],
  //     area: ['', Validators.required],
  //     district: ['', Validators.required],

  //     schemeStartDate: ['', Validators.required],
  //     schemeEndDate: [''],
  //     schemeStartTime: ['', Validators.required],
  //     schemeEndTime: ['', Validators.required],

  //     profileImage: [''],
  //     organizerName: ['' || null],
  //     organizerMobileNumber: ['' || null, [Validators.required, this.validService.indianMobileValidator()]],                

  //     isActive: [true],
  //     createdBy: [adminId],

  //     updated_on: [currentDate],
  //     updated_by: [adminId],

  //     saplingDetails: this.fb.array([], [Validators.required, this.validateSaplingDetails()])
  //   });

  // }






  validateSaplingDetails(): ValidatorFn {
    return (control: AbstractControl): { [key: string]: boolean } | null => {
      const saplingArray = control as FormArray;
      const isValid = saplingArray && saplingArray.length > 0;
      return isValid ? null : { noSaplingDetails: true };
    };
  }

  // Function to check if a control has errors
  controlHasErrors(controlName: string): boolean {
    const control = this.schemesForm.get(controlName);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  // Function to get error message for a specific control
  getErrorMessageForControl(controlName: string): string {
    const control = this.schemesForm.get(controlName);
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
    if (errors['noSaplingDetails'])
      return 'At least one sapling detail is required.'
    return '';
  }






  assignSchemesSaplingDataList(value: SchemesSaplingsTableList[]): void {
    this.schemesSaplingDataList = value;
    this.cdr.detectChanges()
    // this.onSchemesSaplingDataListChange();
  }

  // // Function to be triggered when schemesSaplingDataList changes
  // onSchemesSaplingDataListChange() {
  //   this.assignSaplingDetailsToFormArray(this.schemesSaplingDataList)
  //   console.log('schemesSaplingDataList has changed:', );
  // }

  // // to assign in scheme form data
  // createSaplingFormGroup(saplingDetail: any): FormGroup {
  //   return this.fb.group({
  //     schemeSaplingId: [saplingDetail.schemeSaplingId, Validators.required],
  //     saplingId: [saplingDetail.saplingId, Validators.required],
  //     saplingQuantity: [saplingDetail.saplingQuantity, Validators.required]
  //   });
  // }

  // assignSaplingDetailsToFormArray(saplingDetails: any[]): void {
  //   const saplingDetailsArray = this.schemesForm.get('saplingDetails') as FormArray;
  //   saplingDetailsArray.clear(); 


  //   saplingDetails.forEach((saplingDetail: any) => {
  //     saplingDetailsArray.push(this.createSaplingFormGroup(saplingDetail));
  //   });
  // }



  capitalizeFirstLetter(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }

  mapToSchemesSaplingsTableList(data: any[]): SchemesSaplingsTableList[] {
    // Check if data is an array
    if (!Array.isArray(data)) {
      // If data is not an array, return an empty array or handle the error accordingly
      console.error('Data is not an array:', data);
      return [];
    }

    // Now you can safely call map on data
    return data.map(item => ({
      saplingId: parseInt(item.saplingId),
      saplingName: item.saplingName || '',
      quantity: item.saplingQuantity || 0,
      schemeSaplingId: parseInt(item.schemeSaplingId)
    }));
  }

  assignValuesToSchemeForm(schemeData: any) {

    if (!schemeData) {
      console.error('Error: schemeData is undefined.');
      return; // Exit early if schemeData is undefined
    }
    // this.schemesSaplingDataList =schemeData.saplingDetails
    this.cdr.detectChanges()

    const baseUrl = ''; // Define your base URL
    const adminId = this.authservice.getUserData().adminsDetail.adminId;
    const currentDate = this.commonService.getCurrentDateTime(1);

    const schemeStartDate = schemeData.schemeStartDate ? this.timeFormat.formatDate(schemeData.schemeStartDate) : ''
    const schemeEndDate = schemeData.schemeEndDate ? this.timeFormat.formatDate(schemeData.schemeEndDate) : ''

    const schemeStartTimeValue = schemeData.schemeStartTime ? this.timeFormat.formatTime(schemeData.schemeStartTime) : '';
    const schemeEndTimeValue = schemeData.schemeEndTime ? this.timeFormat.formatTime(schemeData.schemeEndTime) : '';
    console.log("schme", schemeEndTimeValue, schemeStartTimeValue);

    const profileImageUrl = schemeData.profileImage ? baseUrl + schemeData.profileImage : ''; // Concatenate with baseUrl if necessary

    // const saplingDetailsValue = schemeData.saplingDetails || []; // Ensure saplingDetailsValue is an array

    // Assign values to form controls
    this.schemesForm.setValue({
      schemeId: schemeData.schemeId || null,
      schemeName: schemeData.schemeName || '',
      attachment: schemeData.attachment || '',
      profileImage: profileImageUrl,
      description: schemeData.description || '',
      venue: schemeData.venue || '',
      addressLine1: schemeData.addressLine1 || '',
      pincode: schemeData.pincode || null,
      area: schemeData.area || '',
      district: schemeData.district || '',
      schemeStartDate: schemeStartDate,
      schemeEndDate: schemeEndDate,
      schemeStartTime: schemeStartTimeValue,
      schemeEndTime: schemeEndTimeValue,
      organizerName: schemeData.organizerName || '',
      organizerMobileNumber: schemeData.organizerMobileNumber || null,
      isActive: schemeData.isActive || false,
      updated_on: currentDate,
      updated_by: adminId,
      createdBy: schemeData.createdBy || '',
    });

    this.cdr.detectChanges();

    console.log("Values assigned in schemesForm", this.schemesForm.value);
  }




  addOnClick(event: any) {
    this.isSlideOverVisible = !this.isSlideOverVisible;
    this.initSchmesForm()
    this.getSaplingList(this.queryOptionsSaplings)
    this.schemesSaplingDataList = []
    this.isEditScenario = false
  }

  openDetailedView(event: any) {
    console.log("Detail_view", event)
  }

  closeSlideover(event: any) {
    this.isSlideOverVisible = false;
    console.log("closeSlideover", event)
  }


  uploadFile($event: Event) {
    console.log("fileUploadddddd");
  }

  clearIconClick($event: Event) {
    console.log("fileUploadddddd");
    this.isImageUpload = !this.isImageUpload
  }

  tableOnSearch(event: any) {

  }

  fileUploadClick(event: any) {
  }

  schemeChange(event: any) {
    console.log("nameCheck", event);
    const control = this.schemesForm.get('schemeName');


  }

  statusChange(event: any) { }

  attachmentClick(event: any) { }

  descriptionChange(event: any) {
    console.log("Description change", event);

  }


  eventEndDay(event: any) {
    console.log("eventEndDay", event);

  }
  eventStartDay(event: any) {
    console.log("quanteventStartDay", event);

  }

  // For scheme sapling list
  saplingNameChange(event: any) {
    console.log("AUTO", event);

    if (event && event.saplingName != null) {
      this.selectedSapling = {
        saplingId: event.saplingId,
        saplingName: event.saplingName,

      };
      this.updateAddButtonState();
    }

  }

  quantityChange(event: any) {
    console.log("quantityChange", event, this.quantity);

    // Check if the event is a KeyboardEvent
    if (!(event instanceof KeyboardEvent)) {
      // Parse the event value to an integer and update the quantity
      this.quantity = parseInt(event, 10);

      // Update button state when quantity changes
      this.updateAddButtonState();
    }
  }




  addSapling($event: any) {
    console.log("quantityChange  ", event)
    if (this.selectedSapling && this.quantity !== null && this.quantity > 0) {
      // Add your logic to add the sapling and quantity to the list
      const newSapling = {
        saplingId: this.selectedSapling.saplingId,
        saplingName: this.selectedSapling.saplingName,
        quantity: this.quantity,
        schemeSaplingId: 0
      };

      this.schemesSaplingDataList.push(newSapling);

      // Clear inputs after adding
      this.selectedSapling = null;
      this.quantity = null;

      this.updateAddButtonState();
    }
    console.log("Scehme list", this.schemesSaplingDataList)
  }

  private updateAddButtonState(): void {
    // Update the disabled state of the "Add" button
    const addButton = document.querySelector('.add-button') as HTMLButtonElement;
    if (addButton) {
      addButton.disabled = !this.isValid();
    }
  }

  isValid(): boolean {

    return !!this.selectedSapling && this.quantity !== null && this.quantity > 0;
  }


  isExisting(): boolean {
    // Check if the selected sapling is already present in the scheme sapling list
    const existingSapling = this.schemesSaplingDataList.find(item =>
      item.saplingId === this.selectedSapling?.saplingId &&
      item.saplingName === this.selectedSapling?.saplingName
    );
    // Return true if the sapling already exists, otherwise return false
    return !!existingSapling;
  }

  async deleteButtonClick(event: any) {
    console.log("table", event);
    const { saplingId, saplingName, quantity, schemeSaplingId } = event.data;

    // Filter out the item that matches the provided saplingId, saplingName, and quantity
    const updatedList = this.schemesSaplingDataList.filter(item =>
      item.saplingId !== saplingId ||
      item.saplingName !== saplingName ||
      item.quantity !== quantity
    );

    if (event.type === 'delete') {
      const adminID = this.authservice.getUserData().adminId
      const currentDate = this.commonService.getCurrentDateTime(1)

      const deletePayload = {
        "is_deleted": true,  // true only
        "updated_by": adminID,   // admin id 
        "updated_on": currentDate // time stamp format
      }
      if (schemeSaplingId != 0) {
        const response = await this.apiService.deleteSchemes(deletePayload, schemeSaplingId)
        if (response && response['error'] == false) {
          this.schemesSaplingDataList = updatedList;
          this.cdr.detectChanges()
          return
        }
      }
      this.schemesSaplingDataList = updatedList;
      this.cdr.detectChanges()
    }
    else if (event.type === 'edit') {

      this.schemesSaplingDataList = updatedList;
      this.cdr.detectChanges()

      this.selectedSapling = {
        saplingId: saplingId,
        saplingName: saplingName
      }
      this.quantity = quantity
    }
  }



  pincodeChange(event: any) {
    console.log("pincodeChange", event)

    if (event.toString().length == 6) {

      this.schemesForm.controls['pincode'].setValue(parseInt(event));

      this.getDistrictArea(event)

    }

  }


  // bottom button
  cancelOnClick(event: any) {

    this.isSlideOverVisible = false;
    console.log("cancelOnClick", event)

  }
  eventEndTIme(event: any) {

    // const getEndTime =  this.schemesForm.value['schemeEndTime']
    // const endTime = this.timeFormat.convert12to24(getEndTime);

    // this.schemesForm.controls['schemeEndTime'].setValue(endTime);
  }
  eventStartTime(event: any) {

    // const getStartTime =  this.schemesForm.value['schemeStartTime']
    // const startTime = this.timeFormat.convert12to24(getStartTime);

    // this.schemesForm.controls['schemeStartTime'].setValue(startTime);


    // console.log("start",event,this.schemesForm.value);
  }

  addSchemesOnClick(data: any) {



    console.log("addSchemesOnClick", data);

    if (this.schemesForm.valid && this.schemesSaplingDataList.length >= 1) {
      const getEndTime = this.schemesForm.value['schemeEndTime']
      const getStartTime = this.schemesForm.value['schemeStartTime']

      const endTime = this.timeFormat.convert12to24(getEndTime);
      const startTime = this.timeFormat.convert12to24(getStartTime);

      this.schemesForm.controls['schemeEndTime'].setValue(endTime);
      this.schemesForm.controls['schemeStartTime'].setValue(startTime);
      let formdata = this.schemesForm.value
      let schemeDataWithSaplingDetails = {
        ...formdata,
        saplingDetails: this.schemesSaplingDataList.map(({ saplingName, ...rest }) => rest),
      };

      if (!this.isEditScenario) {




        let schemeDataWithSaplingDetails = {
          ...formdata,
          saplingDetails: this.schemesSaplingDataList.map(({ saplingName, ...rest }) => rest),
        };

        console.log("start", event, this.schemesForm.value, schemeDataWithSaplingDetails);
        delete schemeDataWithSaplingDetails.schemeId;
        this.addScheme(schemeDataWithSaplingDetails)
          .then(response => {
            if (response && response['error'] === false) {
              this.isSlideOverVisible = false;
              this.getSchemeTableData(this.queryOptionsSchemes);
              this.initSchmesForm()
              this.cdr.detectChanges();
              return;
            }
          })
          .catch(error => {
            console.error('Error:', error);
          });

        return
      }

      const id = schemeDataWithSaplingDetails.schemeId
      this.editScheme(schemeDataWithSaplingDetails, id).then(response => {
        if (response && response['error'] == false) {
          this.isSlideOverVisible = false;
          this.getSchemeTableData(this.queryOptionsSchemes);
          this.initSchmesForm()
          this.cdr.detectChanges();
          return;

        }
      })


    }

    // let schemeDataWithSaplingDetails = {
    //   ...data.value,
    //   saplingDetails: this.schemesSaplingDataList.map(({ saplingName, ...rest }) => rest),
    //   ...this.schemeTime,
    //   ...this.schemeAttachments
    // };

    // console.log("add_scheme", schemeDataWithSaplingDetails);

    // if (!this.isEditScenario) {
    //   // Add scenario
    //   delete schemeDataWithSaplingDetails.schemeId;
    //   this.addScheme(schemeDataWithSaplingDetails);
    // } else {
    //   // Edit scenario
    //   const id = schemeDataWithSaplingDetails.schemeId;
    //   console.log("edit11111", schemeDataWithSaplingDetails);
    //   delete schemeDataWithSaplingDetails.schemeId;

    //   this.editScheme(schemeDataWithSaplingDetails, id);
    // }

    // this.isSlideOverVisible = !this.isSlideOverVisible;

  }











  pageOnChange(event: any) {
    this.queryOptionsSchemes.limit = event.listPerPage;
    this.queryOptionsSchemes.index = (event.activePage - 1) * 10;
    this.getSchemeTableData(this.queryOptionsSchemes)
  }






  multiIconClick(event: any) {

    this.initSchmesForm()
    const schemeId = event.data.schemeId
    const pincode = event.data.pincode



    console.log("MultiIconCLiked", event, schemeId, this.querySchemeSaplingList);

    if (event.type == 'edit') {
      this.isSlideOverVisible = true;
      this.isEditScenario = true

      // load the district area & scheme detail for that id
      this.getDistrictArea(pincode)
      this.getSchemeById(schemeId)

      this.getSaplingList(this.queryOptionsSaplings)

      this.querySchemeSaplingList.filters[0].fieldValue = schemeId;


      this.getSchemeSablingList(this.querySchemeSaplingList)

    }
    else if (event.type == 'delete') {
this.isEditScenario = true;
      const queryDeleteParams = {
        updated_by: this.authservice.getUserData().adminId,
        updated_on: this.commonService.getCurrentDateTime(1),
        is_deleted: true
      }
      this.apiService.deleteSchemes(queryDeleteParams, schemeId)

      this.getSchemeTableData(this.queryOptionsSchemes)
    }
  }



  handleRowCheckboxChange(selectedRowIds: any[], checked: boolean) {
    console.log("Selected Row IDs:", selectedRowIds);
    this.isSelected = true;
    this.selectedRowIds = selectedRowIds

  }



  // for organizer input

  nameChange(event: any) {
    console.log(event);

  }

  contactChange(event: any) {
  }

  // for location input

  venuChange(event: any) {
    console.log("venuChange", event)

  }

  districtChange(event: Event) {
    console.log("districtChange", event)

  }
  areaChange(event: Event) {
    console.log("areaChange", event)

  }
  addressChange(event: any) {
  }


  onStatusToggleChange(event: any) {
    console.log("venuonStatusToggleChange", event)

  }


}

