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
import { Router } from "@angular/router";
import { SchemeService } from "@app/Services/scheme.service";
import { environment } from "environments/environment";
import { AlertService } from "@app/Services/alert.service";

@Component({
  selector: "schemes-component, SchemesComponent",
  templateUrl: './Schemes.component.html',
  styleUrls: ['./Schemes.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SchemesComponent implements OnInit {
  // loader
  loading: boolean = false

  // table data
  columnList = [
    // {
    //   type: "checkbox",
    //   columnName: "Checkbox",
    //   dataField: "checkbox",
    //   isSorting: true,
    // },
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
      columnName: "Scheme Start Date",
      dataField: "schemeStartDate",
      type: "date",
      isSorting: false,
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
  allowedTypes: any = ['image/png', 'image/jpeg', 'application/pdf'];
  allowedTypesImage: any = ['image/png', 'image/jpeg', 'image/jpg'];


  eventStartDate: any;
  eventEndDate: any;

  fb: FormBuilder = new FormBuilder();
  schemesForm!: FormGroup
  imageForm!: FormGroup
  schemeAttachments: schemeAttachment | null = null
  schemeTime: schemeTime | null = null

  // selectedSapling: SchemesSaplingsTableList ;
  schemesSaplingDataList: SchemesSaplingsTableList[] = []; // Assuming you have the sapling data list
  selectedSapling: SchemesSaplingsTableListSelect | null = null;
  quantity: number | null = null;


  saplingDataList: any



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



  isSelected: boolean = false
  selectedRowIds: any = []



  queryOptionsSchemes!: QueryParam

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



  assignQueryParam(roleId: number) {
    switch (roleId) {
      case 3:
        this.queryOptionsSchemes = {

          "index": 0,
          "limit": 10,
          "orderByTable": "schemes",
          "orderByField": "scheme_id",
          "sort": "desc",
          "aggregator": "and",
          "filters": [
            {
              "tableName": "schemes",
              "fieldName": "schemeName",
              "operator": "Ilike",
              "fieldValue": ""   // search by - "" ( empty string) 
            },
            {
              "tableName": "schemes",
              "fieldName": "is_deleted",
              "operator": "=",
              "fieldValue": false
            },

          ]
        }
        break;

      case 1:
        this.queryOptionsSchemes = {
          "index": 0,
          "limit": 10,
          "orderByTable": "schemes",
          "orderByField": "scheme_id",
          "sort": "desc",
          "aggregator": "and",
          "filters": [
            {
              "tableName": "schemes",
              "fieldName": "schemeName",
              "operator": "like",
              "fieldValue": ""   // search by - "" ( empty string) 
            },
            {
              "tableName": "schemes",
              "fieldName": "district",
              "operator": "Ilike",
              "fieldValue": "" // DFO - working Location District 
            },
            {
              "tableName": "schemes",
              "fieldName": "is_deleted",
              "operator": "=",
              "fieldValue": false
            },

          ]
        }
        break;

      default:

        break;
    }
  }



  limit: number = 10;
  index: number = 0;
  searchBy: string = ''

  constructor(private route: Router, public apiService: ApiService,private alertService:AlertService, private authService: AuthService, private schemesService: SchemeService, private timeFormat: TimeFormatService, private commonService: CommonService, private validService: ValidateService, private authservice: AuthService, private cdr: ChangeDetectorRef) {

  }


  ngOnInit(): void {
    // this.isImageUpload = true

    const userDetail = this.authService.getUserData().adminsDetail

    this.assignQueryParam(userDetail.roleId)
    const districtFilter = this.queryOptionsSchemes.filters.find(filter => filter.fieldName === "district");

    if (districtFilter) {
      districtFilter.fieldValue = userDetail.workLocationDistrict
    }

    this.getSchemeTableData(this.limit, this.index, this.searchBy)
    this.initSchmesForm()
  }





  // loat the table data for schemes
  async getSchemeTableData(limit: number, index: number, searchBy: string) {
    try {
      this.queryOptionsSchemes.limit = limit
      this.queryOptionsSchemes.index = index
      this.queryOptionsSchemes.filters[0].fieldValue = searchBy

      this.loading = true
      const response = await this.apiService.getSchemesTableList(this.queryOptionsSchemes);

      // Check if response is defined and contains schemesList
      if (response) {
        this.loading = false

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
      this.querySchemeSaplingList.filters[0].fieldValue = id;
      let scheme = await this.apiService.getSchemeById(id);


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
      attachment: [[]],
      description: ['' || null],
      venue: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(350)]],
      addressLine1: ['' || null, Validators.maxLength(350)],
      pincode: ['' || null, [Validators.required, this.validService.pincodeValidator()]],
      area: ['', Validators.required],
      district: ['', Validators.required],
      schemeStartDate: ['', Validators.required],
      schemeEndDate: [null],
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

  initImageForm() {
    this.imageForm = this.fb.group({
      image: ['']
    })

    this.imageForm.reset()
  }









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
  }




  capitalizeFirstLetter(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }

  mapToSchemesSaplingsTableList(data: any[]): SchemesSaplingsTableList[] {
    if (!Array.isArray(data)) {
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

    const adminId = this.authservice.getUserData().adminsDetail.adminId;
    const currentDate = this.commonService.getCurrentDateTime(1);

    const schemeStartDate = schemeData.schemeStartDate ? this.timeFormat.formatDate(schemeData.schemeStartDate) : null
    const schemeEndDate = schemeData.schemeEndDate ? this.timeFormat.formatDate(schemeData.schemeEndDate) : null

    const schemeStartTimeValue = schemeData.schemeStartTime ? this.timeFormat.formatTime(schemeData.schemeStartTime) : null;
    const schemeEndTimeValue = schemeData.schemeEndTime ? this.timeFormat.formatTime(schemeData.schemeEndTime) : null;


    const image = schemeData.profileImage ? environment.imageApiUrl + schemeData.profileImage : ''

    this.imageForm.get('image')?.setValue(image)
    const imageControl = this.imageForm.get('image');
    if (imageControl && imageControl.value !== null && imageControl.value !== '') {
      this.isImageUpload = true;
    }



    // Assign values to form controls
    this.schemesForm.setValue({
      schemeId: schemeData.schemeId || null,
      schemeName: schemeData.schemeName || '',
      attachment: schemeData.attachment || '',
      profileImage: schemeData.profileImage || '',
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

  }




  addOnClick(event: any) {

   

    this.isSlideOverVisible = !this.isSlideOverVisible;
    this.initSchmesForm()
    this.initImageForm()
    this.getSaplingList(this.queryOptionsSaplings)
    this.schemesSaplingDataList = []
    this.isEditScenario = false
  }

  openDetailedView(event: any) {

    const schemeId = event.schemeId
    this.schemesService.storeSchemeId(schemeId);
    this.route.navigate(['layout/schemesDetail'])
  }

  closeSlideover(event: any) {
    this.isSlideOverVisible = false;
  }


  uploadFile(event: any) {

    console.log(this.schemesForm.value);



  }


  uploadImage(event: any) {
    const image = environment.imageApiUrl + event[0].fileName;
    const imagepath = this.commonService.removePrefix(image, environment.imageApiUrl)
    this.schemesForm.get('profileImage')?.setValue(imagepath)
    this.imageForm.get('image')?.setValue(image)
    this.isImageUpload = true
  }

  clearIconClick($event: Event) {
    this.isImageUpload = !this.isImageUpload
  }

  tableOnSearch(event: any) {
    this.limit = 10;
    this.index = 0
    this.searchBy = event.target.value
    this.getSchemeTableData(this.limit, this.index, this.searchBy);

  }

  fileUploadClick(event: any) {
  }

  schemeChange(event: any) {


  }

  statusChange(event: any) { }

  attachmentClick(event: any) { }

  descriptionChange(event: any) {

  }


  eventEndDay(event: any) {

  }
  eventStartDay(event: any) {

  }

  // For scheme sapling list
  saplingNameChange(event: any) {

    if (event && event.saplingName != null) {
      this.selectedSapling = {
        saplingId: event.saplingId,
        saplingName: event.saplingName,

      };
      this.updateAddButtonState();
    }

  }

  quantityChange(event: any) {


    this.quantity = parseInt(event, 10);

    this.updateAddButtonState();

  }




  addSapling($event: any) {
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
    const { saplingId, saplingName, quantity, schemeSaplingId } = event.data;

    // Filter out the item that matches the provided saplingId, saplingName, and quantity
    const updatedList = this.schemesSaplingDataList.filter(item =>
      item.saplingId !== saplingId ||
      item.saplingName !== saplingName ||
      item.quantity !== quantity
    );

    if (event.type === 'delete') {
      const adminID = this.authservice.getUserData()?.adminsDetail?.adminId;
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

    if (event.toString().length == 6) {

      this.schemesForm.controls['pincode'].setValue(parseInt(event));

      this.getDistrictArea(event)

    }

  }


  // bottom button
  cancelOnClick(event: any) {

    this.isSlideOverVisible = false;

  }

  addSchemesOnClick(data: any) {

    this.schemesForm.markAllAsTouched()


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

        delete schemeDataWithSaplingDetails.schemeId;
        delete schemeDataWithSaplingDetails.createdBy;
        this.loading = true

        this.addScheme(schemeDataWithSaplingDetails)
          .then(response => {
            

            if (response && response['error'] === false) {
              this.loading = false
              const messageType = 'successNew';
              const position = 'topCenter';
              const message = "New scheme added successful 🎉";
              this.alertService.show(messageType, position, message,3000);

              this.isSlideOverVisible = false;
              this.limit = 10;
              this.index = 0
              this.searchBy = ''
              this.getSchemeTableData(this.limit, this.index, this.searchBy);
              this.initSchmesForm()
              this.cdr.detectChanges();
              return;
            }
          })
          .catch(error => {
            const messageType = 'dangerNew';
            const position = 'topCenter';
            const message = "New Scheme add failed. Try again. 🚫";
            this.alertService.show(messageType, position, message,3000);

            console.error('Error:', error);
          });

        return
      }

      const id = schemeDataWithSaplingDetails.schemeId

      // this.editScheme(schemeDataWithSaplingDetails, id).then(response => {
      //   if (response && response['error'] == false) {
      //     this.isSlideOverVisible = false;

      //     this.limit = 10;
      //     this.index = 0
      //     this.searchBy = ''
      //     this.getSchemeTableData(this.limit, this.index, this.searchBy);

      //     this.initSchmesForm()
      //     this.cdr.detectChanges();
      //     return;

      //   }
      // })

      this.editScheme(schemeDataWithSaplingDetails, id)
      .then(response => {
          this.loading = false;
          if (response && response['error'] == false) {
              const messageType = 'successEdit';
              const position = 'topCenter';
              const message = "Scheme edited successfully 🎉";
              this.alertService.show(messageType, position, message,3000);
              
              this.isSlideOverVisible = false;
              this.limit = 10;
              this.index = 0;
              this.searchBy = '';
              this.getSchemeTableData(this.limit, this.index, this.searchBy);
              this.initSchmesForm();
              this.cdr.detectChanges();

          } else {
              const messageType = 'dangerEdit';
              const position = 'topCenter';
              const message = "Failed to edit scheme. Please try again. 🚫";
              this.alertService.show(messageType, position, message ,3000);
          }
      })
      .catch(error => {
          const messageType = 'dangerEdit';
          const position = 'topCenter';
          const message = "Failed to edit scheme. Please try again. 🚫";
          this.alertService.show(messageType, position, message,3000 );
          console.error('Error:', error);
      });

    }


  }











  pageOnChange(event: any) {

    this.limit = event.listPerPage;
    this.index = (event.activePage - 1) * 10;
    this.getSchemeTableData(this.limit, this.index, this.searchBy);
  }






  multiIconClick(event: any) {

    this.initSchmesForm()

    this.initImageForm()
    const schemeId = event.data.schemeId
    const pincode = event.data.pincode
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
        updated_by: this.authservice.getUserData()?.adminsDetail?.adminId,
        updated_on: this.commonService.getCurrentDateTime(1),
        is_deleted: true
      }
      this.apiService.deleteSchemes(queryDeleteParams, schemeId)

      this.limit = 10;
      this.index = 0
      this.searchBy = ''
      this.getSchemeTableData(this.limit, this.index, this.searchBy);
    }
  }



  handleRowCheckboxChange(selectedRowIds: any[], checked: boolean) {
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

  }

  districtChange(event: Event) {

  }
  areaChange(event: Event) {

  }
  addressChange(event: any) {
  }


  onStatusToggleChange(event: any) {

  }
  handleAlertClick(event: any) {
    // You can handle the click event here
    console.log('Alert clicked', event);
    // Add your custom logic here
  }

}

