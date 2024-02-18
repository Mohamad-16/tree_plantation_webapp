import { Component, OnDestroy, OnInit } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { ApiService } from "@app/api.service";
import { Subscription, tap } from "rxjs";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";

interface nursery {
  nursery_name: String,
  subText: String,
  owner: String,
  mobile_number: any,
  is_active: Boolean,
  actionIcon: any,
}

interface PincodeData {
  pincode: number;
  postOfficeName: string;
  area: string;
  district: string;
  state: string;
  isActive: boolean;
  districtList: string[]; // Define districtList as an array of strings
  areaList: string[];
}

@Component({
  selector: "nursery-management-component, NurseryManagementComponent",
  templateUrl: "./NurseryManagement.component.html",
  styleUrls: ["./NurseryManagement.component.css"],
})
export class NurseryManagementComponent implements OnDestroy, OnInit {
  isSlideOverVisible = false;
  myForm!: FormGroup;
  public nurseryManagementDetails: any;
  pincodeData: PincodeData | null = null;
  activeStatus: any[] = [];
  dataList:any[] = [];
  areaValue:any;
  pincodeVal = 6;
  rangeOfficerList:any[]=[];
  private subscription: Subscription = new Subscription;
  isEditScenario: boolean = false;
  constructor(private http: HttpClient, private apiService: ApiService, private fb: FormBuilder) {
  }

  AddNurseryClick(event: any) {
    this.isSlideOverVisible = !this.isSlideOverVisible;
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
      type: "multiActionIcon",
      columnName: "Action",
      dataField: "multiIcon",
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

  statusChange(event: any) {
    const name = this.myForm.get('status');
        name?.setValue(event);
  }
  districtChange(event: any) {
  }

  areaChange(event: any, subName:any) {
    if(subName == 'internal'){
      this.areaValue = event.value;
      this.rangeOfficer();
      return;
    }
    this.areaValue = event;
    this.rangeOfficer();
  } 

  ngOnInit(): void {

    this.myForm = this.fb.group({
      nurseryName: ['', Validators.required],
      status: ['', Validators.required],
      ownerName: ['', [Validators.required]],
      mobileNumber: ['',Validators.required],
      email:['', [Validators.required,Validators.email]],
      pinCode:['',Validators.required],
      district:[''],
      area:[''],
      address:['',Validators.required],
      rangeOfficer:['']
    });

    this.getList();
    this.activeStatus = [
      "Active",
      "Inactive"
    ];
    const name = this.myForm.get('status');
        name?.setValue(this.activeStatus?.[0]);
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
      console.error(error,'error');
    }
  }

  buttonClick(event:any){
    // console.log(event, 'button click');
    
  }

  // addressChange(event: any) {
  //   this.totalData.address_line1 = event.target.value
  // }rangeOfficer
  async rangeOfficer() {
    let payload = {  
      "index": 0,
      "limit": 10,
      "orderByTable": "officerAreas",
      "orderByField": "officerAreaId",
      "sort": "desc",
      "aggregator": "and",
      "filters": [
          {
              "tableName": "officerAreas",
              "fieldName": "pincode",
              "operator": "=",
              "fieldValue": this.pincodeData?.pincode
          },
          {
              "tableName": "officerAreas",
              "fieldName": "area",
              "operator": "like",
              "fieldValue": this.areaValue
          },
          {
              "tableName": "admins",
              "fieldName": "isActive",
              "operator": "=",
              "fieldValue": true
          },
          {
              "tableName": "admins",
              "fieldName": "isDeleted",
              "operator": "=",
              "fieldValue": false
          }
      ]
    }

    try{
      let getFO = await this.apiService.getFieldOfficer(payload);
      let fieldofficerData = getFO.officerAreasList;
      const concatenatedNames = fieldofficerData.map((data:any) => `${data.firstName} ${data.lastName}`);
      this.rangeOfficerList = concatenatedNames;      
    }catch(error){
      console.error(error,'error');
    }
    
  }
  // this.totalData.range_officer_id = event.target.value
  cancelOnClick(event: any) {
    this.isSlideOverVisible = false;
  }
  // updateOnClick(event: any) {
  //   this.subscription.add(this.apiService.addNursery(this.totalData).subscribe(res => {
  //     console.log(res, 'res added');

  //   }))
  // }
  async onSubmit() {
    if (this.myForm.valid) {
      let payload = {
        "nursery_name":this.myForm.get('nurseryName')?.value,   // m
        "nursery_name_tamil": "",
        "owner": this.myForm.get('ownerName')?.value,
        "email_id": this.myForm.get('email')?.value,
        "mobile_number": this.myForm.get('mobileNumber')?.value,
        "address_line1":this.myForm.get('address')?.value,
        "address_line2":"",
        "work_location_pincode":this.myForm.get('pinCode')?.value,   // m
       "area":this.myForm.get('area')?.value, // m
        "district": this.myForm.get('district')?.value, // m
        "range_officer_id":40 , // m
        "updated_by":33  // get from admin details  - admin id
      }
      let addNew = await this.apiService.addNursery(payload);
      this.myForm.reset();
      this.isSlideOverVisible = false;
      this.getList();
    } else {
      this.myForm.markAllAsTouched();
    }
  }

  async pincode(event: any) {

    if(event.length === 6){
      try{
        let getPin = await this.apiService.getPincodes(event);
        this.pincodeData = getPin.pincodesDetail;
        const area = this.myForm.get('area');
        const areaValue = this.pincodeData?.areaList[0];
        const newValue = this.pincodeData?.areaList.find(value => value === area?.value) || ''
        this.areaChange(newValue ? newValue: areaValue, 'external')
      }
      catch(error){
        console.error(error);
        
      }
    }
   
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
  dataInput(event:any, type: String){
    if (event && event.target) {
      if(type === 'nurseryName'){
        const name = this.myForm.get('nurseryName');
        name?.setValue(event.target.value);
      }
      if(type === 'ownerName'){
        const name = this.myForm.get('ownerName');
        name?.setValue(event.target.value);
      }
      if(type === 'mobileNumber'){
        const name = this.myForm.get('mobileNumber');
        name?.setValue(event.target.value);
      }
      if(type === 'email'){
        const name = this.myForm.get('email');
        name?.setValue(event.target.value);
      }
      if(type === 'address'){
        const name = this.myForm.get('address');
        name?.setValue(event.target.value);
      }
    } else {
        console.error('Event or event.target is undefined');
    }
  }

  

}
