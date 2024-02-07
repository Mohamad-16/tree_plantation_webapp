// import { Component, OnDestroy } from "@angular/core";
// import { HttpClient } from "@angular/common/http";
// import { ApiService } from "@app/api.service";
// import { Subscription, tap } from "rxjs";

// @Component({
//   selector: "nursery-management-component, NurseryManagementComponent",
//   templateUrl: "./NurseryManagement.component.html",
//   styleUrls: ["./NurseryManagement.component.css"],
// })
// export class NurseryManagementComponent implements OnDestroy {
//   isSlideOverVisible = false;
//   public nurseryManagementDetails: any;
//   pincodeData: any[] = []
//   dataList: any;
//   pincodeVal = 6
//   private subscription: Subscription = new Subscription;
//   isEditScenario: boolean = false;
//   constructor(private http: HttpClient, public apiService: ApiService) {
//     this.subscription.add(this.apiService.getNurseryManagementDetails().subscribe((data) => {
//       this.nurseryManagementDetails = data;
//       this.dataList = this.nurseryManagementDetails.nuerseryList.data;
//       console.log("NurserymanagementDetails", data);
//     }));
//   }

//   totalData = {
//     nursery_name: "",
//     nursery_name_tamil: "",
//     owner: "",
//     email_id: "",
//     mobile_number: "",
//     address_line1: "",
//     address_line2: "",
//     area: "",
//     district: "",
//     work_location_pincode: "",
//     range_officer_id: "",
//     updated_by: "",
//   }

//   AddNurseryClick(event: any) {
//     this.isSlideOverVisible = !this.isSlideOverVisible;
//     // this.apiService.getPincodes().subscribe((data)=>{
//     //   console.log("pincodeDetails", data);
//     // })
//   }
//   columnList = [
//     {
//       columnName: "Name",
//       dataField: "nursery_name",
//       type: "text",
//       isSorting: false,
//     },
//     {
//       columnName: "Owner",
//       dataField: "owner",
//       type: "text",
//       isSorting: false,
//     },
//     {
//       columnName: "Mobile No",
//       dataField: "mobile_number",
//       type: "number",
//       isSorting: false,
//     },
//     {
//       type: "badge",
//       columnName: "Status",
//       dataField: "is_active",
//       columnIcon: "",
//       isSorting: true,
//       isAction: true,
//     },
//     {
//       type: "moreMenu",
//       columnName: "Action",
//       dataField: "Action",
//       columnIcon: "",
//       isSorting: true,
//       isAction: true,
//       subStatus: "icon",
//       subStatusIconName: "iconname",
//     },
//   ];
//   dataLists = [
//     {
//       name: "The Agri Horticultural Society Gardens",
//       subText: "Gopalapuram, Chennai",
//       owner: "Santhosh Kumar",
//       mobileNo: "+91 - 98765 43210",
//       statusText: {
//         text: "Available",
//         variant: "error",
//         type: "status",
//       },
//       badge: "Active",
//       Action: "i-[hm--dotshorizontal]",
//     },
//     {
//       name: "Tamil Nadu Government Horticulture",
//       subText: "Arumbakkam, Chennai",
//       owner: "Sathish Kumarr",
//       mobileNo: "+91 - 98765 43210",
//       statusText: {
//         text: "Available",
//         variant: "success",
//         type: "status",
//       },
//       badge: "Active",
//       actionIcon: "i-[hm--dotshorizontal]",
//     },
//     {
//       name: "Kaivalya Garden Center",
//       subText: "Anna Nagar, Chennai",
//       owner: "Akash",
//       mobileNo: "+91 - 98765 43210",
//       statusText: {
//         text: "Available",
//         variant: "success",
//         type: "status",
//       },
//       badge: "Inactive",
//     },
//     {
//       name: "Gaja Nursery & Garden",
//       subText: "Choolaimedu, Chennai",
//       owner: "Senthil Kumar",
//       mobileNo: "+91 - 98765 43210",
//       statusText: {
//         text: "Available",
//         variant: "error",
//         type: "status",
//       },
//       badge: "Inactive",
//       actionIcon: "i-[hm--dotshorizontal]",
//     },
//     {
//       name: "Chennai Nursery Garden",
//       subText: "Tharamani, Chennai",
//       owner: "Ashok Selvan",
//       mobileNo: "+91 - 98765 43210",
//       statusText: {
//         text: "Available",
//         variant: "error",
//         type: "status",
//       },
//       badge: "Active",
//       actionIcon: "i-[hm--dotshorizontal]",
//     },
//     {
//       name: "Anand Nursery & Garden",
//       subText: "Kolathur, Chennai",
//       owner: "Kumara Raja",
//       mobileNo: "+91 - 98765 43210",
//       statusText: {
//         text: "Available",
//         variant: "success",
//         type: "status",
//       },
//       badge: "Inactive",
//       actionIcon: "i-[hm--dotshorizontal]",
//     },
//   ];
//   pageList = [25, 50, 75, 100];
//   total = 15;
//   tableOnSearch(event: any) { }

//   moreIconClick(event: any) { }
//   onPageChange(event: any) { }
//   nurseryNameChange(event: any) {
//     console.log('namecheck', event)
//     this.totalData.nursery_name = event.target.value
//   }
//   statusChange(event: any) {

//   }
//   ownerNameChange(event: any) {
//     this.totalData.owner = event.target.value
//   }
//   mobileNumber(event: any) {
//     this.totalData.mobile_number = event.target.value
//   }
//   emailChange(event: any) {
//     this.totalData.email_id = event.target.value
//   }
//   districtChange(event: any) {
//     this.totalData.district = event.target.value
//   }
//   areaChange(event: any) {
//     if (event.target && event.target.value) {
//       this.totalData.area = event.target.value;
//       this.apiService.getRoDetails('VIRUDHUNAGAR', this.pincodeData[0]?.id).subscribe(res => {
//         console.log(res, 'ressss rooooooo');

//       })
//     }
//   }
//   addressChange(event: any) {
//     this.totalData.address_line1 = event.target.value
//   }
//   rangeOfficerChange(event: any) {
//     this.totalData.range_officer_id = event.target.value
//   }
//   cancelOnClick(event: any) {
//     this.isSlideOverVisible = false;
//   }
//   updateOnClick(event: any) {
//     this.subscription.add(this.apiService.addNursery(this.totalData).subscribe(res => {
//       console.log(res, 'res added');

//     }))
//   }

//   pincode(event: any) {
//     if (event.target && event.target.value && event.target.value.length == 6) {
//       this.totalData.work_location_pincode = event.target.value;
//       this.subscription.add(this.apiService.getPincodes(event.target.value).pipe(
//         tap(res => {
//           this.pincodeData = res.data;

//         })
//       ).subscribe(() => { }))

//     }

//     if (event.target && event.target.value) {
//       this.subscription.add(this.apiService.getRoDetails("VIRUDHUNAGAR", "626001").subscribe(res => {
//         console.log(res, 'ressss rooooooo');

//       }))
//     }
//   }

//   ngOnDestroy(): void {
//     this.subscription.unsubscribe();
//   }

// }

//dammy data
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
