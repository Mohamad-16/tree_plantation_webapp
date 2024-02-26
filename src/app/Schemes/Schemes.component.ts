import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Subscription, tap } from "rxjs";
import { HttpClient } from "@angular/common/http";
import { ApiService } from "@app/api.service";
 
@Component({
  selector: "schemes-component, SchemesComponent",
  templateUrl:'./Schemes.component.html',
  styleUrls: ['./Schemes.component.css']})
export class SchemesComponent {
addSapling($event: any) {
throw new Error('Method not implemented.');
}

  isSlideOverVisible = false;
  public schemeDetails : any;
  
  isSelected :boolean = false
  selectedRowIds : any = []
  
  private subscription: Subscription = new Subscription;
  constructor(private http: HttpClient, public apiService: ApiService) {}

  async ngOnInit(): Promise<void> {
    try {
      const data = await this.apiService.getSchemeManagementDetails().toPromise();

      this.schemeDetails = data;
     

      this.dataList = this.schemeDetails.schemeList.data.map((item:any) => ({ ...item, isChecked: false }));

      // console.log("schememanagementDetails", data,this.dataList);
    } catch (error) {
      console.error('Error fetching scheme management details:', error);
      // Handle error, e.g., show an error message to the user
    }
  }
  
  
  addOnClick(event: any) {
    this.isSlideOverVisible = !this.isSlideOverVisible;
  }
uploadFile($event: Event) {
  // console.log("fileUploadddddd");
}
totalData ={
  scheme_name: "", // mandatory
  description: "",  
  venue: "",    // mandatory
  address_line1: "",
  address_line2: "",
  pincode:"" , 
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


columnList = [
  {
    type: "checkbox",
    columnName: "Checkbox",
    dataField: "checkbox",
    isSorting: true,
  },
  {
    columnName: "Name",
    dataField: "scheme_name",
    type: "text",
    isSorting: false,
  },
  {
    columnName: "Owner",
    dataField: "organizer_name",
    type: "text",
    isSorting: false,
  },
  {
    columnName: "Mobile No",
    dataField: "organizer_mobile_number",
    type: "number",
    isSorting: false,
  },
  {
    type: "badge",
    columnName: "Status",
    dataField: "is_active",
    columnIcon: "",
    isSorting: true,
    isAction: true,
  },
{
      type: "Action",
      columnName: "Action",
      dataField: "Action",
      isSorting: true,
      isAction: true,
      subStatus: "icon",
    },
];
  dataList = [
    {
      scheme_name: "The Agri Horticultural Society Gardens",
      subText: "Gopalapuram, Chennai",
      organizer_name: "Santhosh Kumar",
      organizer_mobile_number: "+91 - 98765 43210",
      statusText: {
        text: "Available",
        variant: "error",
        type: "status",
      },
    
      Action: "i-[hm--dotshorizontal]",
      is_active: true,
    },
    {
      scheme_name: "Tamil Nadu Government Horticulture",
      subText: "Arumbakkam, Chennai",
      organizer_name: "Sathish Kumarr",
      organizer_mobile_number: "+91 - 98765 43210",
      statusText: {
        text: "Available",
        variant: "success",
        type: "status",
      },
   
    is_active: true,
      Action: "i-[hm--dotshorizontal]"
    },
    {
      scheme_name: "Kaivalya Garden Center",
      subText: "Anna Nagar, Chennai",
      organizer_name: "Akash",
      organizer_mobile_number: "+91 - 98765 43210",
      statusText: {
        text: "Available",
        variant: "success",
        type: "status",
      },
      
      is_active: true,
      Action: "i-[hm--dotshorizontal]"
    },
    {
      scheme_name: "Gaja Nursery & Garden",
      subText: "Choolaimedu, Chennai",
      organizer_name: "Senthil Kumar",
      organizer_mobile_number: "+91 - 98765 43210",
      statusText: {
        text: "Available",
        variant: "error",
        type: "status",
      },
      is_active: true,
      Action: "i-[hm--dotshorizontal]"
    },
    {
      scheme_name: "Chennai Nursery Garden",
      subText: "Tharamani, Chennai",
      organizer_name: "Ashok Selvan",
      organizer_mobile_number: "+91 - 98765 43210",
      statusText: {
        text: "Available",
        variant: "error",
        type: "status",
      },
      is_active: true,
      Action: "i-[hm--dotshorizontal]"
    },
    {
      scheme_name: "Anand Nursery & Garden",
      subText: "Kolathur, Chennai",
      organizer_name: "Kumara Raja",
      organizer_mobile_number: "+91 - 98765 43210",
      statusText: {
        text: "Available",
        variant: "success",
        type: "status",
      },
      is_active: true,
      Action: "i-[hm--dotshorizontal]"
    },
  ];
  pageList = [5,25, 50, 75, 100];
  total=10;
  
  tableOnSearch(event: any) {}
 
  fileUploadClick(event: any) {
   
    
  }
  schemeChange(event: any) {
    // console.log("nameCheck",event);
    
    this.totalData.scheme_name = event.target.value
  }
  statusChange(event: any) {}
  attachmentClick(event: any) {}
  descriptionChange(event: any) {
    this.totalData.description = event.target.value
  }
  saplingChange(event: any) {}
  quantityChange(event: any) {}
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
  columnList2 = [
    {
      type: "checkbox",
      columnName: "Checkbox",
      dataField: "checkbox",
      isSorting: true,
    },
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
      dataField: "action",
      columnIcon: "",
      isSorting: true,
      isAction: true,
    },
  ];
  dataList2 = [
    {
      name: "Banyan tree",
      imageData:"assets/IMG00244.png",
      saplingsQuantity: "100",
      action: "i-[hm--trash01]",
    },
    {
      name: "Peepal",
      imageData:"assets/IMG00245.png",
      saplingsQuantity: "100",
      action: "i-[hm--trash01]",
    },
    {
      name: "Sandal wood tree",
      imageData:"assets/IMG00246.png",
      saplingsQuantity: "100",
      action: "i-[hm--trash01]",
    },
    {
      name: "Neem tree",
      imageData:"assets/IMG00247.png",
      saplingsQuantity: "100",
      action: "i-[hm--trash01]",
    },
    {
      name: "Bamboo",
      imageData:"assets/IMG00248.png",
      saplingsQuantity: "100",
      action: "i-[hm--trash01]",
    },
  ];
  pageOnChange(event:any) {}
  // addSapling(event: any) {
  //   // Check if the sapling already exists in the dataList2 array
  //   const existingSapling = this.dataList2.find(sapling => sapling.name === this.totalData.sapling_name);
  
  //   // If the sapling already exists, you can prevent adding it or update the quantity
  //   if (existingSapling) {
  //     // For example, you can update the quantity of the existing sapling
  //     existingSapling.saplingsQuantity += this.totalData.quantity;
  //     // console.log('Sapling quantity updated:', existingSapling);
  //   } else {
  //     // If the sapling does not exist, add it to the dataList2 array
  //     const newSaplingData = {
  //       name: this.totalData.sapling_name,
  //       saplingsQuantity: this.totalData.quantity,
  //       action: "i-[hm--trash01]",
  //     };
  //     this.dataList2.push(newSaplingData);
  //     // console.log('New sapling added:', newSaplingData);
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
  addSchemesOnClick(event: any) {}

deleteButtonClick($event: any) {
  // console.log("Selected Row IDs:", this.selectedRowIds,"Delete event");

  }

  handleRowCheckboxChange(selectedRowIds: any[],checked : boolean) {
    // console.log("Selected Row IDs:", selectedRowIds);
    this.isSelected = true;
    this.selectedRowIds=selectedRowIds
    // Do whatever you need to do with the selected row IDs
  }
}
