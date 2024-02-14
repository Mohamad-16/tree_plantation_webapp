import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Subscription, tap } from "rxjs";
import { HttpClient } from "@angular/common/http";
import { ApiService } from "@app/api.service";
import { QueryParam } from "@app/Interface/query-param";
import { SchemesTableResponse } from "@app/Interface/schemes-table-response";

@Component({
  selector: "schemes-component, SchemesComponent",
  templateUrl: './Schemes.component.html',
  styleUrls: ['./Schemes.component.css']
})
export class SchemesComponent {
autoCompleteDataList: any[] =[];
isCreated: boolean = false;
buttonText: string ='';

  public schemeDetails: any;
  isSlideOverVisible: boolean = false;
  isEditScenario: boolean = false
  isImageUpload :boolean = false
  fileData: any = [];

  dataList: any;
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
      dataField: "name",
      subStatus: "avatar",
      subImageDataField: "imageData",
      cellClassKey: "cellClass",
      subImagePosition: "right",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "Saplings Quantity",
      dataField: "saplingsQuantity",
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
  total : number = 0;

  isSelected: boolean = false
  selectedRowIds: any = []

  queryOptions: QueryParam = {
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



  constructor(public apiService: ApiService) {

  }

  ngOnInit(): void {
    this.getTableData(this.queryOptions)
    this.isImageUpload = true
  }


  // loat the table data for schemes
  async getTableData(payload: QueryParam) {
    try {
      const response = await this.apiService.getSchemesTableList(payload);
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


  addOnClick(event: any) {
    this.isSlideOverVisible = !this.isSlideOverVisible;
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


  autoCompleteEvent($event: Event) {
    }

  saplingChange(event: any) { }

  quantityChange(event: any) { }

  nameChange(event: any) {
    this.totalData.organizer_name = event.target.value
  }

  contactChange(event: any) {
    this.totalData.organizer_mobile_number = event.target.value
  }

  locationChange(event: any) {
    this.totalData.area = event.target.value
  }

  addressChange(event: any) {
    this.totalData.address_line1 = event.target.value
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

  cancelOnClick(event: any) {

    this.isSlideOverVisible = false;

  }

  addSchemesOnClick(event: any) { }

  deleteButtonClick(event: any) {
    console.log("Selected Row IDs:", this.selectedRowIds, "Delete event");
  }

  multiIconClick(event: any) {
    console.log("Delete", event);
    if (event.type == 'edit') {
      this.isSlideOverVisible = true;
      this.isEditScenario = true
    }
  }

  addSapling($event: any) {
  }
  
  handleRowCheckboxChange(selectedRowIds: any[], checked: boolean) {
    console.log("Selected Row IDs:", selectedRowIds);
    this.isSelected = true;
    this.selectedRowIds = selectedRowIds

  }

  openDetailedView(event: any) {
    console.log("Detail_view", event)
  }

}

