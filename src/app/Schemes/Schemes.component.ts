// import { Component } from "@angular/core";
// import { CommonModule } from "@angular/common";
// import { Subscription, tap } from "rxjs";
// import { HttpClient } from "@angular/common/http";
// import { ApiService } from "@app/api.service";
 
// @Component({
//   selector: "schemes-component, SchemesComponent",
//   templateUrl:'./Schemes.component.html',
//   styleUrls: ['./Schemes.component.css']})
// export class SchemesComponent {
//   isSlideOverVisible = false;
//   public schemeDetails : any;
//   dataList:any;
  
//   private subscription: Subscription = new Subscription;
//   constructor(private http: HttpClient,public apiService: ApiService) {
//     this.subscription.add(this.apiService.getSchemeManagementDetails().subscribe((data) => {
//       this.schemeDetails = data;
//       this.dataList = this.schemeDetails.nuerseryList.data;
//       console.log("schememanagementDetails", data);
//     }));
//   }
//   addOnClick(event: any) {
//     this.isSlideOverVisible = !this.isSlideOverVisible;
//   }
// uploadFile($event: Event) {
//   console.log("fileUploadddddd");
// }
// totalData ={
//   scheme_name: "", // mandatory
//   description: "",  
//   venue: "",    // mandatory
//   address_line1: "",
//   address_line2: "",
//   pincode:"" , 
//   area: "",  // mandatory
//   district: "",      // mandatory
//   scheme_start_date: "", // mandatory
//   scheme_end_date: "",
//   scheme_start_time: "",    // mandatory
//   scheme_end_time: "", // mandatory
//   profile_image: "",
//   organizer_name: "",
//   organizer_mobile_number: 78898,
//   is_active: true,
//   is_deleted: false,
  
// }

// columnList = [
//   {
//     columnName: "Name",
//     dataField: "nursery_name",
//     type: "text",
//     isSorting: false,
//   },
//   {
//     columnName: "Owner",
//     dataField: "owner",
//     type: "text",
//     isSorting: false,
//   },
//   {
//     columnName: "Mobile No",
//     dataField: "mobile_number",
//     type: "number",
//     isSorting: false,
//   },
//   {
//     type: "badge",
//     columnName: "Status",
//     dataField: "is_active",
//     columnIcon: "",
//     isSorting: true,
//     isAction: true,
//   },
//   {
//     type: "moreMenu",
//     columnName: "Action",
//     dataField: "Action",
//     columnIcon: "",
//     isSorting: true,
//     isAction: true,
//     subStatus: "icon",
//     subStatusIconName: "iconname",
//   },
// ];
//   // dataList = [
//   //   {
//   //     name: "The Agri Horticultural Society Gardens",
//   //     subText: "Gopalapuram, Chennai",
//   //     owner: "Santhosh Kumar",
//   //     mobileNo: "+91 - 98765 43210",
//   //     statusText: {
//   //       text: "Available",
//   //       variant: "error",
//   //       type: "status",
//   //     },
//   //     badge:'Active',
//   //     Action: "i-[hm--dotshorizontal]",
//   //   },
//   //   {
//   //     name: "Tamil Nadu Government Horticulture",
//   //     subText: "Arumbakkam, Chennai",
//   //     owner: "Sathish Kumarr",
//   //     mobileNo: "+91 - 98765 43210",
//   //     statusText: {
//   //       text: "Available",
//   //       variant: "success",
//   //       type: "status",
//   //     },
//   //     badge:'Active',
//   //     Action: "i-[hm--dotshorizontal]"
//   //   },
//   //   {
//   //     name: "Kaivalya Garden Center",
//   //     subText: "Anna Nagar, Chennai",
//   //     owner: "Akash",
//   //     mobileNo: "+91 - 98765 43210",
//   //     statusText: {
//   //       text: "Available",
//   //       variant: "success",
//   //       type: "status",
//   //     },
//   //     badge:'Inactive',
//   //     Action: "i-[hm--dotshorizontal]"
//   //   },
//   //   {
//   //     name: "Gaja Nursery & Garden",
//   //     subText: "Choolaimedu, Chennai",
//   //     owner: "Senthil Kumar",
//   //     mobileNo: "+91 - 98765 43210",
//   //     statusText: {
//   //       text: "Available",
//   //       variant: "error",
//   //       type: "status",
//   //     },
//   //     badge:'Inactive',
//   //     Action: "i-[hm--dotshorizontal]"
//   //   },
//   //   {
//   //     name: "Chennai Nursery Garden",
//   //     subText: "Tharamani, Chennai",
//   //     owner: "Ashok Selvan",
//   //     mobileNo: "+91 - 98765 43210",
//   //     statusText: {
//   //       text: "Available",
//   //       variant: "error",
//   //       type: "status",
//   //     },
//   //     badge:'Active',
//   //     Action: "i-[hm--dotshorizontal]"
//   //   },
//   //   {
//   //     name: "Anand Nursery & Garden",
//   //     subText: "Kolathur, Chennai",
//   //     owner: "Kumara Raja",
//   //     mobileNo: "+91 - 98765 43210",
//   //     statusText: {
//   //       text: "Available",
//   //       variant: "success",
//   //       type: "status",
//   //     },
//   //     badge:'Inactive',
//   //     Action: "i-[hm--dotshorizontal]"
//   //   },
//   // ];
//   pageList = [25, 50, 75, 100];
//   total=10;
  
//   tableOnSearch(event: any) {}
 
//   fileUploadClick(event: any) {
   
    
//   }
//   schemeChange(event: any) {
//     console.log("nameCheck",event);
    
//     this.totalData.scheme_name = event.target.value
//   }
//   statusChange(event: any) {}
//   attachmentClick(event: any) {}
//   descriptionChange(event: any) {
//     this.totalData.description = event.target.value
//   }
//   saplingChange(event: any) {}
//   quantityChange(event: any) {}
//   nameChange(event: any) {
//     this.totalData.organizer_name = event.target.value
//   }
//   contactChange(event: any) {
//     this.totalData.organizer_mobile_number = event.target.value
//   }
//   locationChange(event: any) {
//     this.totalData.area = event.target.value
//   }
//   addressChange(event: any) {
//     this.totalData.address_line1 = event.target.value
//   }
//   columnList2 = [
//     {
//       type: "checkbox",
//       columnName: "Checkbox",
//       dataField: "checkbox",
//       isSorting: true,
//     },
//     {
//       columnName: "Name",
//       dataField: "name",
//       subStatus: "avatar",
//       subImageDataField: "imageData",
//       cellClassKey: "cellClass",
//       subImagePosition: "right",
//       type: "text",
//       isSorting: false,
//     },
//     {
//       columnName: "Saplings Quantity",
//       dataField: "saplingsQuantity",
//       type: "number",
//       isSorting: false,
//     },
//     {
//       type: "Action",
//       columnName: "Action",
//       dataField: "action",
//       columnIcon: "",
//       isSorting: true,
//       isAction: true,
//     },
//   ];
//   dataList2 = [
//     {
//       name: "Banyan tree",
//       imageData:"assets/IMG00244.png",
//       saplingsQuantity: "100",
//       action: "i-[hm--trash01]",
//     },
//     {
//       name: "Peepal",
//       imageData:"assets/IMG00245.png",
//       saplingsQuantity: "100",
//       action: "i-[hm--trash01]",
//     },
//     {
//       name: "Sandal wood tree",
//       imageData:"assets/IMG00246.png",
//       saplingsQuantity: "100",
//       action: "i-[hm--trash01]",
//     },
//     {
//       name: "Neem tree",
//       imageData:"assets/IMG00247.png",
//       saplingsQuantity: "100",
//       action: "i-[hm--trash01]",
//     },
//     {
//       name: "Bamboo",
//       imageData:"assets/IMG00248.png",
//       saplingsQuantity: "100",
//       action: "i-[hm--trash01]",
//     },
//   ];
//   pageOnChange(event:any) {}
//   addSapling(event: any) {
//     this.subscription.add(this.apiService.addSchemes(this.totalData).subscribe(res=>{
//       console.log(res ,'res added');
      
//     }))
//   }
//   cancelOnClick(event: any) {
//    this.isSlideOverVisible = false;
//   }
//   addSchemesOnClick(event: any) {}

// }


//Dammy data
import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";

 
@Component({
  selector: "schemes-component, SchemesComponent",
  templateUrl:'./Schemes.component.html',
  styleUrls: ['./Schemes.component.css']})
export class SchemesComponent {
  isSlideOverVisible = false;
  addOnClick(event: any) {
    this.isSlideOverVisible = !this.isSlideOverVisible;
  }
uploadFile($event: Event) {
throw new Error('Method not implemented.');
}
  columnList = [
    {
      columnName: "Name",
      dataField: "name",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "Owner",
      dataField: "owner",
      type: "text",
      isSorting: false,
    },
    {
      columnName: "Mobile No",
      dataField: "mobileNo",
      type: "number",
      isSorting: false,
    },
    {
      type: 'badge',
      columnName: 'Badge',
      dataField: 'badge',
      columnIcon: '',
      isSorting: true,
      isAction: true,
    },
    {
      type: 'action',
      columnName: 'Action',
      dataField:'Action',
      columnIcon: '',
      isSorting: true,
      isAction: true,
      subStatus:'icon',
      subStatusIconName:'iconname'
    },
  ];
  dataList = [
    {
      name: "The Agri Horticultural Society Gardens",
      subText: "Gopalapuram, Chennai",
      owner: "Santhosh Kumar",
      mobileNo: "+91 - 98765 43210",
      statusText: {
        text: "Available",
        variant: "error",
        type: "status",
      },
      badge:'Active',
      Action: "i-[hm--dotshorizontal]",
    },
    {
      name: "Tamil Nadu Government Horticulture",
      subText: "Arumbakkam, Chennai",
      owner: "Sathish Kumarr",
      mobileNo: "+91 - 98765 43210",
      statusText: {
        text: "Available",
        variant: "success",
        type: "status",
      },
      badge:'Active',
      Action: "i-[hm--dotshorizontal]"
    },
    {
      name: "Kaivalya Garden Center",
      subText: "Anna Nagar, Chennai",
      owner: "Akash",
      mobileNo: "+91 - 98765 43210",
      statusText: {
        text: "Available",
        variant: "success",
        type: "status",
      },
      badge:'Inactive',
      Action: "i-[hm--dotshorizontal]"
    },
    {
      name: "Gaja Nursery & Garden",
      subText: "Choolaimedu, Chennai",
      owner: "Senthil Kumar",
      mobileNo: "+91 - 98765 43210",
      statusText: {
        text: "Available",
        variant: "error",
        type: "status",
      },
      badge:'Inactive',
      Action: "i-[hm--dotshorizontal]"
    },
    {
      name: "Chennai Nursery Garden",
      subText: "Tharamani, Chennai",
      owner: "Ashok Selvan",
      mobileNo: "+91 - 98765 43210",
      statusText: {
        text: "Available",
        variant: "error",
        type: "status",
      },
      badge:'Active',
      Action: "i-[hm--dotshorizontal]"
    },
    {
      name: "Anand Nursery & Garden",
      subText: "Kolathur, Chennai",
      owner: "Kumara Raja",
      mobileNo: "+91 - 98765 43210",
      statusText: {
        text: "Available",
        variant: "success",
        type: "status",
      },
      badge:'Inactive',
      Action: "i-[hm--dotshorizontal]"
    },
  ];
  pageList = [25, 50, 75, 100];
  total=10;
  
  tableOnSearch(event: any) {}
 
  fileUploadClick(event: any) {}
  schemeChange(event: any) {}
  statusChange(event: any) {}
  attachmentClick(event: any) {}
  descriptionChange(event: any) {}
  saplingChange(event: any) {}
  quantityChange(event: any) {}
  nameChange(event: any) {}
  contactChange(event: any) {}
  locationChange(event: any) {}
  addressChange(event: any) {}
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
  addSapling(event: any) {}
  cancelOnClick(event: any) {
   this.isSlideOverVisible = false;
  }
  addSchemesOnClick(event: any) {}

}
