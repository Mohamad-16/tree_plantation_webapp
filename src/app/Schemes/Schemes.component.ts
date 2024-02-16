import { Component, ElementRef, ViewChild } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Subject, Subscription, debounceTime, tap } from "rxjs";
import { HttpClient } from "@angular/common/http";
import { ApiService } from "@app/api.service";
import { QueryParam } from "@app/Interface/query-param";
import { SchemesTableResponse } from "@app/Interface/schemes-table-response";
import { SaplingsTableResponse } from "@app/Interface/saplings-table-response";
import { PincodeResponse } from "@app/Interface/pincode-response";
import { SchemesSaplingsTableList, SchemesSaplingsTableListSelect } from "@app/Interface/schemes-saplings-table-list";

@Component({
  selector: "schemes-component, SchemesComponent",
  templateUrl: './Schemes.component.html',
  styleUrls: ['./Schemes.component.css']
})
export class SchemesComponent {


  districtlList: any[] = [];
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

  pageList = [25, 50, 75, 100];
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

  private debouncer: Subject<any> = new Subject<any>();
  private debouncerSubscription: Subscription = new Subscription();

  imageSrc: string = '../../assets/forest1.png';




  ngOnDestroy(): void {
    // Clean up subscriptions
    this.debouncerSubscription.unsubscribe();
  }

  onKeyup(event: any): void {
    // Emit the event to the debouncer subject
    this.debouncer.next(event);
  }

  constructor(public apiService: ApiService) {
    // this.selectedSapling = { saplingId: 0, saplingName: '', quantity: 0 };
  }

  ngOnInit(): void {
    this.getSchemeTableData(this.queryOptionsSchemes)
    this.getSaplingList(this.queryOptionsSaplings)
    this.isImageUpload = true
    this.getDistrictArea(625001)


    this.debouncerSubscription = this.debouncer.pipe(
      debounceTime(300) // Debounce for 300 milliseconds
    ).subscribe(event => {
      this.quantityChange(event); // Call your event handler function
    });

  }


  // loat the table data for schemes
  async getSchemeTableData(payload: QueryParam) {
    try {
      const response = await this.apiService.getSchemesTableList(payload);
      console.log("Response", response);

      // Check if response is defined and contains schemesList
      if (response && 'schemesList' in response) {
        this.dataList = (response as SchemesTableResponse).schemesList;
        this.total = (response as SchemesTableResponse).total;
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
      if (response && 'saplingsList' in response) {
        this.saplingDataList = (response as SaplingsTableResponse).saplingsList;
        console.log("saplingList", this.saplingDataList)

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
      if (response && 'pincodesDetail' in response) {
        this.districtlList = (response as PincodeResponse).pincodesDetail.districtList;
        this.areaList = (response as PincodeResponse).pincodesDetail.areaList;

        console.log("Area & district", this.districtlList, this.areaList)

      } else {
        // Handle the case when response is undefined or saplinglist is not present
        console.error('Invalid response format');
      }
    } catch (error) {
      // Handle error here
      console.error('Error fetching sapling table list:', error);
    }
  }


  addOnClick(event: any) {
    this.isSlideOverVisible = !this.isSlideOverVisible;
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

    this.totalData.scheme_name = event.target.value
  }

  statusChange(event: any) { }

  attachmentClick(event: any) { }

  descriptionChange(event: any) {
    this.totalData.description = event.target.value
  }


  eventEndDay(event: any) {
    console.log("eventEndDay", event);

  }
  eventStartDay(event: any) {
    console.log("quanteventStartDay", event);

  }

  // For scheme sapling list
  saplingNameChange(event: any) {
    console.log("saplingNameChange  ", event, this.selectedSapling, "ss")
    //   {
    //     "saplingId": "1",
    //     "saplingName": "Maple",
    //     "saplingNameTamil": "மேபிள்",
    //     "saplingImage": null,
    //     "description": "A deciduous tree with colorful autumn leaves.",
    //     "shortDetails": "Deciduous, colorful leaves",
    //     "isActive": true
    // }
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
      console.log("Qty", this.quantity);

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
        quantity: this.quantity
      };

      this.schemsSaplingDataList.push(newSapling);

      console.log('Adding sapling:', this.selectedSapling, 'Quantity:', this.quantity);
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
    console.log("Selected Row IDs:", this.selectedRowIds, "Delete event", event);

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
    this.totalData.organizer_name = event.target.value
  }

  contactChange(event: any) {
    this.totalData.organizer_mobile_number = event.target.value
  }

  // for location input

  venuChange(event: any) {
    console.log("venuChange", event)

  }
  pincodeChange(event: any) {
    console.log("pincodeChange", event)

  }

  districtChange(event: Event) {
    console.log("districtChange", event)

  }
  areaChange(event: Event) {
    console.log("areaChange", event)

  }
  addressChange(event: any) {
    this.totalData.address_line1 = event.target.value
  }


  onStatusToggleChange(event: any) {
    console.log("venuonStatusToggleChange", event)

  }


  // bottom button
  cancelOnClick(event: any) {

    this.isSlideOverVisible = false;
    console.log("cancelOnClick", event)

  }

  addSchemesOnClick(event: any) {

    this.isSlideOverVisible = false;
    console.log("addSchemesOnClick", event)

  }


  pageOnChange(event: any) { }


  // addSapling(event: any) {
  //   // Check if the sapling already exists in the dataList2 array
  //   const existingSapling = this.dataList2.find(sapling => sapling.name === this.totalData.sapling_name);

  //   // If the sapling already exists, you can prevent adding it or update the quantity
  //   if (existingSapling) {
  //     // For example, you can update the quantity of the existing sapling
  //     existingSapling.saplingsQuantity += this.totalData.quantity;
  //     console.log('Sapling quantity updated:', existingSapling);
  //   } else {
  //     // If the sapling does not exist, add it to the dataList2 array
  //     const newSaplingData = {
  //       name: this.totalData.sapling_name,
  //       saplingsQuantity: this.totalData.quantity,
  //       action: "i-[hm--trash01]",
  //     };
  //     this.dataList2.push(newSaplingData);
  //     console.log('New sapling added:', newSaplingData);
  //   }

  //   // Clear the sapling data after adding
  //   this.clearSaplingData();
  // }

  // Helper method to clear sapling data after adding
  // clearSaplingData() {
  //   this.totalData.sapling_name = ''; // Clear sapling name
  //   this.totalData.quantity = ''; // Clear quantity
  // }





  multiIconClick(event: any) {
    console.log("Delete", event);
    if (event.type == 'edit') {
      this.isSlideOverVisible = true;
      this.isEditScenario = true
    }
  }



  handleRowCheckboxChange(selectedRowIds: any[], checked: boolean) {
    console.log("Selected Row IDs:", selectedRowIds);
    this.isSelected = true;
    this.selectedRowIds = selectedRowIds

  }






}

