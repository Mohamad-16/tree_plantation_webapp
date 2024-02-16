import { Component, OnDestroy, OnInit } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { ApiService } from "@app/api.service";
import { Subscription, tap } from "rxjs";

interface nursery {
  nursery_name: String,
  subText: String,
  owner: String,
  mobile_number: any,
  is_active: Boolean,
  actionIcon: any,
}
@Component({
  selector: "nursery-management-component, NurseryManagementComponent",
  templateUrl: "./NurseryManagement.component.html",
  styleUrls: ["./NurseryManagement.component.css"],
})
export class NurseryManagementComponent implements OnDestroy, OnInit {
  isSlideOverVisible = false;
  public nurseryManagementDetails: any;
  pincodeData: any[] = []
  dataList:any[]=[];
  pincodeVal = 6
  private subscription: Subscription = new Subscription;
  isEditScenario: boolean = false;
  constructor(private http: HttpClient, private apiService: ApiService) {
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
      subText: {
        type: "subText",
        subDataField: "subText",
        rowCellClass: "text-gray-400 text-xs",
      },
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

  pageList = [25, 50, 75, 100];
  total = 15;
  tableOnSearch(event: any) { }

  moreIconClick(event: any) { }
  onPageChange(event: any) { }
  nurseryNameChange(event: any) {
    console.log('namecheck', event)
    this.totalData.nursery_name = event.target.value
  }
  statusChange(event: any) {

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

  ngOnInit(): void {
    this.getList();
  }

  async getList(){
    try{

      const payload = {
        "index": 0,
        "limit": 10,
        "orderByTable": "nurseries",
        "orderByField": "nurseryId",
        "sort": "desc",
        "aggregator": "or",
        "filters": [
            {
                "tableName": "nurseries",
                "fieldName": "isDeleted",
                "operator": "=",
                "fieldValue": false
            },
            {
                "tableName": "nurseries",
                "fieldName": "nurseryName",
                "operator": "like",
                "fieldValue": ""
            },
            {
                "tableName": "nurseries",
                "fieldName": "owner",
                "operator": "like",
                "fieldValue": ""
            }
        ]
      }

      const totalData = await this.apiService.getNurseryList(payload);
      let nurseryValue = totalData.nurseriesList;      
      nurseryValue.forEach((data:any)=>{
        const city = data.city || ''; 
        const district = data.district || '';
        const sub = `${city && district ? city + ', ' : city}${district}`;
        const newObj: nursery = {
          nursery_name: data.nurseryName || '-',
          subText: sub || '-',
          owner: data.owner || '-',
          mobile_number: data.mobileNumber || '-',
          is_active: data.isActive,
          actionIcon: "i-[hm--dotshorizontal]",
        }
        this.dataList.push(newObj);
      })      
    }
    catch(error){
      console.log(error,'error');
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


  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

}
