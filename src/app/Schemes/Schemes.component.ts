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
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { QueryDeleteParam } from "@app/Interface/query-delete-param";
import { CommonService } from "@app/Services/common.service";

@Component({
  selector: "schemes-component, SchemesComponent",
  templateUrl: './Schemes.component.html',
  styleUrls: ['./Schemes.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SchemesComponent implements OnInit {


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
  createSchemesForm!: FormGroup
  schemeAttachments: schemeAttachment | null = null
  schemeTime: schemeTime | null = null

  // selectedSapling: SchemesSaplingsTableList ;
  schemsSaplingDataList: SchemesSaplingsTableList[] = []; // Assuming you have the sapling data list
  selectedSapling: SchemesSaplingsTableListSelect | null = null;
  quantity: number | null = null;


  dataList: any;
  saplingDataList: any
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
      type: "Action",
      columnName: "Action",
      dataField: "Action",
      columnIcon: "",
      isSorting: true,
      isAction: true,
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

  pageList = [10,25, 50, 75, 100];
  total: number = 0;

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
    "limit": 10,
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

  customErrorMessages :any= {
    schemeStartDate: {
      required: 'Scheme start date is required.'
    },
    schemeEndDate: {
      // No custom error message for scheme end date
    },
    schemeEndTime: {
      required: 'Scheme end time is required.'
    },
    schemeStartTime: {
      required: 'Scheme start time is required.'
    },
    schemeId: {
      // No custom error message for scheme ID
    },
    schemeName: {
      required: 'Scheme name is required.',
      minlength: 'Scheme name must be at least 5 characters long.',
      maxlength: 'Scheme name cannot exceed 350 characters.'
    },
    description: {
      // No custom error message for description
    },
    venue: {
      required: 'Venue is required.',
      minlength: 'Venue must be at least 5 characters long.',
      maxlength: 'Venue cannot exceed 350 characters.'
    },
    addressLine1: {
      // No custom error message for address line 1
    },
    pincode: {
      required: 'Pincode is required.',
      pattern: 'Pincode must be a 6-digit number.'
    },
    area: {
      required: 'Area is required.'
    },
    district: {
      required: 'District is required.'
    },
    organizerName: {
      // No custom error message for organizer name
    },
    organizerMobileNumber: {
      required: 'Organizer mobile number is required.',
      pattern: 'Organizer mobile number must be a 10-digit number.'
    },
    isActive: {
      // No custom error message for isActive
    }
  };



  totalData = {
    scheme_name: "", // mandatory
    description: "",
    venue: "",    // mandatory
    address_line1: "",
    address_line2: "",
    pincode: "",
    area: "",  // mandatory
    district: "",      // mandatory
    scheme_start_date: "", // mandatory
    scheme_end_date: "",
    scheme_start_time: "",    // mandatory
    scheme_end_time: "", // mandatory
    profile_image: "",
    organizer_name: "",
    organizer_mobile_number: 78898,
    is_active: true,
    is_deleted: false,

  }



  // private subscription: Subscription = new Subscription;
 apiurl = this.apiService.getApiUrl()

  imageSrc: string = '../../assets/forest1.png';
  // imageSrc: string =this.apiurl+'uploads/d3579c53-0fee-4d60-ac7c-1943af16b784.png'




  constructor(public apiService: ApiService, public commonservice: CommonService, private cdr: ChangeDetectorRef) {
    // this.selectedSapling = { saplingId: 0, saplingName: '', quantity: 0 };
    // this.cdr.detectChanges()
  }

  ngOnInit(): void {

    this.isImageUpload = true
    this.getSchemeTableData(this.queryOptionsSchemes)
    this.getSaplingList(this.queryOptionsSaplings)
    this.initCreatSchmeForm()
    // this.cdr.detectChanges()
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
        this.districtList = response.pincodesDetail.districtList.map((district: any) => ({ key: district ,value : district}));
        this.areaList = response.pincodesDetail.areaList.map((area: any) => ({ key: area,value : area }));

        this.cdr.detectChanges()
      } else {
        console.error('Invalid or missing pincodesDetail property in API response');
      }

    } catch (error) {
      // Handle error here
      console.error('Error fetching sapling table list:', error);
    }
  }

  async addScheme(payload: CreateSchemes) {


    try {
      const response = await this.apiService.creatScheme(payload);
      console.log('Scheme added successfully:', response);
      // Handle success here
    } catch (error) {
      console.error('Error adding scheme:', error);
      // Handle error here if needed
    }
  }
  async editScheme(payload: CreateSchemes, id: number) {

    try {
      const response = await this.apiService.updateScheme(payload, id);
      console.log('Scheme update successfully:', response);
      // Handle success here
    } catch (error) {
      console.error('Error editing scheme:', error);
      // Handle error here if needed
    }
  }

  // get scheme by id
  async getSchemeById(id: number) {
    try {
      let response = await this.apiService.getSchemeById(id);
      console.log("res", response, id);

      this.assignValuesToObject(response?.schemesDetail)

    } catch (error) {
      // Handle error here
      console.error('Error fetching scheme by ID:', error);
      throw error;
    }
  }

  async getSchemeSablingList(payload: QueryParam) {
    try {
      const response = await this.apiService.getSchemesSablingList(payload);
      console.log("Response", response);
      this.schemsSaplingDataList = [];
      this.schemsSaplingDataList = this.mapToSchemesSaplingsTableList(response.schemeSaplingsList);

    } catch (error) {
      // Handle error here
      console.error('Error fetching schemessAPLING table list:', error);
    }
  }


  initCreatSchmeForm() {

    this.createSchemesForm = this.fb.group({
      schemeStartDate: ['', Validators.required],
      schemeEndDate: ['' || null],
      schemeEndTime:['',Validators.required],
      schemeStartTime:['',Validators.required],
      schemeId: [''],
      schemeName: ['', Validators.required, Validators.minLength(5), Validators.maxLength(350),],
      description: ['' || null],
      venue: ['', Validators.required,Validators.minLength(5), Validators.maxLength(350)],
      addressLine1: ['' || null],
      pincode: ['' || null, [Validators.required, Validators.pattern('^[1-9][0-9]{5}$')]], // Pincode validation with 6 digits
      area: ['', Validators.required],
      district: ['', Validators.required],
      organizerName: ['' || null],
      organizerMobileNumber: ['' || null, [Validators.required, Validators.pattern('^[0-9]{10}$')]], // Mobile number validation with 10 digits
      isActive: [true],
    });

    this.schemeTime = {
      schemeEndTime: '',
      schemeStartTime: '',
    }

    this.schemeAttachments = {
      profileImage: '',
      attachment: ''
    }

  }

  capitalizeFirstLetter(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  }

  mapToSchemesSaplingsTableList(data: any[]): SchemesSaplingsTableList[] {
    return data.map(item => ({
      saplingId: parseInt(item.saplingId),
      saplingName: item.saplingName || '',
      quantity: item.saplingQuantity || 0,
      schemeSaplingId: parseInt(item.schemeSaplingId)
    }));
  }

  // Function to assign values to the form group
  assignValuesToObject(obj: any) {

    this.getDistrictArea(obj.pincode)

    console.log("assign values in formdata", obj);

    this.createSchemesForm.setValue({
      schemeId: obj.schemeId,
      schemeName: obj.schemeName,
      description: obj.description,
      venue: obj.venue,
      addressLine1: obj.addressLine1,
      pincode: obj.pincode,
      area: obj.area,
      district: obj.district,
      organizerName: obj.organizerName,
      organizerMobileNumber: obj.organizerMobileNumber,
      isActive: obj.isActive,
      schemeStartDate: obj.schemeStartDate,
      schemeEndDate: obj.schemeEndDate,

    });

    this.cdr.detectChanges()

    console.log("assign values in formdata", this.createSchemesForm.value);
  }

  addOnClick(event: any) {
    this.isSlideOverVisible = !this.isSlideOverVisible;
    this.initCreatSchmeForm()
    this.schemsSaplingDataList = []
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

  tableOnSearch(event: any) { }

  fileUploadClick(event: any) {
  }

  schemeChange(event: any) {
    console.log("nameCheck", event);
    const control = this.createSchemesForm.get('schemeName');
    control?.markAsTouched();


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
    if (event && event.saplingName != null) {
      this.selectedSapling = {
        saplingId: event.saplingId,
        saplingName: event.saplingName,

      };
      this.updateAddButtonState();
    }

  }

  quantityChange(event: any) {
    console.log("quantityChange", event);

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

      this.schemsSaplingDataList.push(newSapling);

      // Clear inputs after adding
      this.selectedSapling = null;
      this.quantity = null;

      this.updateAddButtonState();
    }
    console.log("Scehme list", this.schemsSaplingDataList)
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
    const existingSapling = this.schemsSaplingDataList.find(item =>
      item.saplingId === this.selectedSapling?.saplingId &&
      item.saplingName === this.selectedSapling?.saplingName
    );

    // Return true if the sapling already exists, otherwise return false
    return !!existingSapling;
  }

  deleteButtonClick(event: any) {
    if (event.type === 'delete') {
      const { saplingId, saplingName, quantity } = event.data;

      // Filter out the item that matches the provided saplingId, saplingName, and quantity
      const updatedList = this.schemsSaplingDataList.filter(item =>
        item.saplingId !== saplingId ||
        item.saplingName !== saplingName ||
        item.quantity !== quantity
      );

      // Update the original list with the filtered list
      this.schemsSaplingDataList = updatedList;
    }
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
  pincodeChange(event: any) {
    console.log("pincodeChange", event)

    if (event.length == 6) {
      this.getDistrictArea(event)
    }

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


  // bottom button
  cancelOnClick(event: any) {

    this.isSlideOverVisible = false;
    console.log("cancelOnClick", event)

  }

  // Common function to check if a form control is touched and invalid
  isFormControlInvalid(formControlName: string): boolean {
    const control = this.createSchemesForm.get(formControlName);

    return control ? (control.touched && control.invalid) : false;
  }



  addSchemesOnClick(data: any) {
    console.log("addSchemesOnClick", data);

    this.schemeTime = {
      schemeStartTime: '10:00:00',
      schemeEndTime: '12:00:00'
    };

    let schemeDataWithSaplingDetails = {
      ...data.value,
      saplingDetails: this.schemsSaplingDataList.map(({ saplingName, ...rest }) => rest),
      ...this.schemeTime,
      ...this.schemeAttachments
    };

    console.log("add_scheme", schemeDataWithSaplingDetails);

    if (!this.isEditScenario) {
      // Add scenario
      delete schemeDataWithSaplingDetails.schemeId;
      this.addScheme(schemeDataWithSaplingDetails);
    } else {
      // Edit scenario
      const id = schemeDataWithSaplingDetails.schemeId;
      console.log("edit11111", schemeDataWithSaplingDetails);
      delete schemeDataWithSaplingDetails.schemeId;

      this.editScheme(schemeDataWithSaplingDetails, id);
    }

    this.isSlideOverVisible = !this.isSlideOverVisible;
  }


  pageOnChange(event: any) {
    this.queryOptionsSchemes.limit = event.listPerPage;
    this.queryOptionsSchemes.index = (event.activePage - 1) * 10;
    this.getSchemeTableData(this.queryOptionsSchemes)
  }






  multiIconClick(event: any) {
    console.log("Delete", event);
    if (event.type == 'edit') {
      this.isSlideOverVisible = true;
      this.isEditScenario = true


      const id = event.data.schemeId
      const pincode = event.data.pincode
      // load the district area
      this.getDistrictArea(pincode)

      console.log("single data", this.getSchemeById(id));
      this.querySchemeSaplingList.filters[0].fieldValue = id


      // load the scheme sapling list
      this.getSchemeSablingList(this.querySchemeSaplingList)
      // this.assignValuesToObject(this.getSchemeById(id));
      this.getSchemeById(id)


    }
    else if (event.type == 'delete') {

      const queryDeleteParams: QueryDeleteParam = {
        updated_by: 33,
        updated_on: this.commonservice.getCurrentDateTime(),
        is_deleted: true
      }
      const id = event.data.schemeId
      this.apiService.deleteSchemes(queryDeleteParams, id)

      this.getSchemeTableData(this.queryOptionsSchemes)
      this.getSaplingList(this.queryOptionsSaplings)



    }
  }



  handleRowCheckboxChange(selectedRowIds: any[], checked: boolean) {
    console.log("Selected Row IDs:", selectedRowIds);
    this.isSelected = true;
    this.selectedRowIds = selectedRowIds

  }


  getErrorMessage(formControlName: string): string {
    const formControl = this.createSchemesForm.get(formControlName);
    if (formControl && (formControl.dirty || formControl.touched) && formControl.errors) {
      const errorKey = Object.keys(formControl.errors)[0];
      console.log("Message",this.customErrorMessages[formControlName][errorKey]);
      
      return   this.customErrorMessages[formControlName][errorKey] 
    }
    return '';
  }
//   getIsRequired(formControlName: string): boolean {
//     const formControl = this.createSchemesForm.get(formControlName);
//     console.log("Messager",!!formControl && (formControl.dirty || formControl.touched) && !!formControl.errors);
// if(formControl){}
//   }


}

