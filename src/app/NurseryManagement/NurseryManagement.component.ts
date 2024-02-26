import { Component, OnDestroy } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { ApiService } from "@app/api.service";
import { Subscription, tap } from "rxjs";

@Component({
  selector: "nursery-management-component, NurseryManagementComponent",
  templateUrl: "./NurseryManagement.component.html",
  styleUrls: ["./NurseryManagement.component.css"],
})
export class NurseryManagementComponent implements OnDestroy {
  isSlideOverVisible = false;
  public nurseryManagementDetails: any;
  pincodeData: any[] = []
  pincodeVal = 6;
  getIndex:number = 0;
  pageSize: number = 10;
  private subscription: Subscription = new Subscription;
  isEditScenario: boolean = false;
  constructor(private http: HttpClient) {
    // this.subscription.add(this.apiService.getNurseryManagementDetails().subscribe((data) => {
    //   this.nurseryManagementDetails = data;
    //   this.dataList = this.nurseryManagementDetails.nuerseryList.data;
    //   console.log("NurserymanagementDetails", data);
    // }));
  }

  totalData = {
    nursery_name: "",
    nursery_name_tamil: "",
    owner: "",
    email_id: "",
    mobile_number: "",
    address_line1: "",
    address_line2: "",
    area: "",
    district: "",
    work_location_pincode: "",
    range_officer_id: "",
    updated_by: "",
  }

  AddNurseryClick(event: any) {
    this.isSlideOverVisible = !this.isSlideOverVisible;
    // this.apiService.getPincodes().subscribe((data)=>{
    //   console.log("pincodeDetails", data);
    // })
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
      dataField: "nursery_name",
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
      dataField: "mobile_number",
      type: "number",
      isSorting: false,
    },
    // {
    //   columnName: "Closing Time",
    //   dataField: "Closing_Time",
    //   type: "",
    //   isSorting: false,
    // },
    // {
    //   columnName: "Opening Time",
    //   dataField: "Opening_Time",
    //   type: "",
    //   isSorting: false,
    // },
    {
      type: "badge",
      columnName: "Approval Status",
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
  dataLists = [
    {
      nursery_name: "The Agri Horticultural Society Gardens",
      subText: "Gopalapuram, Chennai",
      owner: "Santhosh Kumar",
      mobile_number: "+91 - 98765 43210",
      statusText: {
        text: "Available",
        variant: "error",
        type: "status",
      },
      is_active: true,
      Action: "i-[hm--dotshorizontal]",
    },
    {
      nursery_name: "Tamil Nadu Government Horticulture",
      subText: "Arumbakkam, Chennai",
      owner: "Sathish Kumarr",
      mobile_number: "+91 - 98765 43210",
      statusText: {
        text: "Available",
        variant: "success",
        type: "status",
      },
      is_active: true,
      actionIcon: "i-[hm--dotshorizontal]",
    },
    {
      nursery_name: "Kaivalya Garden Center",
      subText: "Anna Nagar, Chennai",
      owner: "Akash",
      mobile_number: "+91 - 98765 43210",
      statusText: {
        text: "Available",
        variant: "success",
        type: "status",
      },
      is_active: false,
    },
    {
      nursery_name: "Gaja Nursery & Garden",
      subText: "Choolaimedu, Chennai",
      owner: "Senthil Kumar",
      mobile_number: "+91 - 98765 43210",
      statusText: {
        text: "Available",
        variant: "error",
        type: "status",
      },
      is_active: true,
      actionIcon: "i-[hm--dotshorizontal]",
    },
    {
      nursery_name: "Chennai Nursery Garden",
      subText: "Tharamani, Chennai",
      owner: "Ashok Selvan",
      mobile_number: "+91 - 98765 43210",
      statusText: {
        text: "Available",
        variant: "error",
        type: "status",
      },
      is_active: false,
      actionIcon: "i-[hm--dotshorizontal]",
    },
    {
      nursery_name: "Anand Nursery & Garden",
      subText: "Kolathur, Chennai",
      owner: "Kumara Raja",
      mobile_number: "+91 - 98765 43210",
      statusText: {
        text: "Available",
        variant: "success",
        type: "status",
      },
      is_active: true,
      actionIcon: "i-[hm--dotshorizontal]",
    },
  ];
  pageList = [5,10,25, 50, 75, 100];
  total = 10;
  tableOnSearch(event: any) { }

  moreIconClick(event: any) { }
  onPageChange(event: any) { }
  nurseryNameChange(event: any) {
    console.log('namecheck', event)
    this.totalData.nursery_name = event.target.value
  }
  statusChange(event: any) {

  }
  pageOnChange(event: any) { 
    this.getIndex = (event.activePage - 1) * event.listPerPage;
  }
  ownerNameChange(event: any) {
    this.totalData.owner = event.target.value
  }
  mobileNumber(event: any) {
    this.totalData.mobile_number = event.target.value
  }
  emailChange(event: any) {
    this.totalData.email_id = event.target.value
  }
  districtChange(event: any) {
    this.totalData.district = event.target.value
  }
  // areaChange(event: any) {
  //   if (event.target && event.target.value) {
  //     this.totalData.area = event.target.value;
  //     this.apiService.getRoDetails('VIRUDHUNAGAR', this.pincodeData[0]?.id).subscribe(res => {
  //       console.log(res, 'ressss rooooooo');

  //     })
  //   }
  // }
  areaChange(event: any) {
    // Simply assign the selected value to totalData.area
    if (event.target && event.target.value) {
      this.totalData.area = event.target.value;
    }
  } 

  addressChange(event: any) {
    this.totalData.address_line1 = event.target.value
  }
  rangeOfficerChange(event: any) {
    this.totalData.range_officer_id = event.target.value
  }
  cancelOnClick(event: any) {
    this.isSlideOverVisible = false;
  }
  // updateOnClick(event: any) {
  //   this.subscription.add(this.apiService.addNursery(this.totalData).subscribe(res => {
  //     console.log(res, 'res added');

  //   }))
  // }
  updateOnClick(event: any) {
    // Removed the API service call
    console.log('Data to be added:', this.totalData);
  }

  // pincode(event: any) {
  //   if (event.target && event.target.value && event.target.value.length == 6) {
  //     this.totalData.work_location_pincode = event.target.value;
  //     this.subscription.add(this.apiService.getPincodes(event.target.value).pipe(
  //       tap(res => {
  //         this.pincodeData = res.data;

  //       })
  //     ).subscribe(() => { }))

  //   }

  //   if (event.target && event.target.value) {
  //     this.subscription.add(this.apiService.getRoDetails("VIRUDHUNAGAR", "626001").subscribe(res => {
  //       console.log(res, 'ressss rooooooo');

  //     }))
  //   }
  // }
  pincode(event: any) {
    if (event.target && event.target.value && event.target.value.length == 6) {
      // Assign the entered pincode to totalData.work_location_pincode
      this.totalData.work_location_pincode = event.target.value;
    }
  }
  saplingChange(event: any) {}
  quantityChange(event: any) {}

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
  addSapling($event: any) {
    throw new Error('Method not implemented.');
  }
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
      type: "multiActionIcon",
      columnName: "Action",
      dataField: "multiIcon",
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
      action: "[i-[hm--edit05],i-[hm--trash01]]",
    },
    {
      name: "Peepal",
      imageData:"assets/IMG00245.png",
      saplingsQuantity: "100",
      action: "[i-[hm--edit05],i-[hm--trash01]]",
    },
    {
      name: "Sandal wood tree",
      imageData:"assets/IMG00246.png",
      saplingsQuantity: "100",
      action: "[i-[hm--edit05],i-[hm--trash01]]",
    },
    {
      name: "Neem tree",
      imageData:"assets/IMG00247.png",
      saplingsQuantity: "100",
      action: "[i-[hm--edit05],i-[hm--trash01]]",
    },
    {
      name: "Bamboo",
      imageData:"assets/IMG00248.png",
      saplingsQuantity: "100",
      action: "[i-[hm--edit05],i-[hm--trash01]]",
    },
  ];
  saplingList = [
    "Banyan tree",
    "Peepal",
    "Sandal wood tree",
    "Neem tree",
    "Bamboo"
  ];
  districtList =[
    "chennai",
    "coimbatore",
    "erode",
    "selam",
    "velur",
    "virudhunagar",
    "ooty",
    "kanniyakumari"
  ]
  areaList = [
    "shollinganallur",
    "koyambedu",
    "vada palani",
    "ashok pillar",
    "thiruvanmaiyur"
  ]
  rangeOfficerList =[
    "Alen N",
    "Sugumar K",
    "Kishor H"
  ]
}
