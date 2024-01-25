import { Component } from "@angular/core";
import { HttpClient } from '@angular/common/http';
 
@Component({
  selector: "nursery-management-component, NurseryManagementComponent",
  templateUrl:'./NurseryManagement.component.html',
  styleUrls: ['./NurseryManagement.component.css']})
export class NurseryManagementComponent {
  isSlideOverVisible = false;
  AddNurseryClick(event: any) {
    this.isSlideOverVisible = !this.isSlideOverVisible;
  }
  constructor(private http: HttpClient) { }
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
      actionIcon: "i-[hm--dotshorizontal]",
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
      actionIcon: "i-[hm--dotshorizontal]",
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
      actionIcon: "i-[hm--dotshorizontal]",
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
      actionIcon: "i-[hm--dotshorizontal]",
    },
  ];
  pageList = [25, 50, 75, 100];
  total = 15;
  tableOnSearch(event: any) {}
 
  moreIconClick(event: any) {}
  onPageChange(event: any) {}
  nurseryNameChange(event: any) {}
  statusChange(event: any) {}
  ownerNameChange(event: any) {}
  mobileNumber(event: any) {}
  emailChange(event: any) {}
  districtChange(event: any) {}
  areaChange(event: any) {}
  addressChange(event: any) {}
  rangeOfficerChange(event: any) {}
  cancelOnClick(event: any) {
    this.isSlideOverVisible = false;
  }
  updateOnClick(event: any) {}
}
