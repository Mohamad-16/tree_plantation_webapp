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
