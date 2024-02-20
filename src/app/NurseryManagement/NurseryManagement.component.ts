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
  mobileLength = 10;
  getIndex:number=0;
  editSenario:boolean= false;
  // required_nursery:boolean = false;
  required_pincode:boolean = false;
  required_district:boolean = false;
  required_area:boolean =false;
  requiredMsg: any='';
  requiredMsgPincode: any='';
  requiredMsgDistrict:any='';
  requiredMsgArea:any='';
  requiredMsgRangeOfficer: string = '';
  rangeOfficerList:any[]=[];
  private subscription: Subscription = new Subscription;
  isEditScenario: boolean = false;
  submitted: boolean =false;
  constructor(private http: HttpClient, private apiService: ApiService, private fb: FormBuilder) {
    this.myForm = this.fb.group({
      nurseryName: ['', Validators.required],
      status: [''],
      ownerName: [''],
      mobileNumber: ['', Validators.compose([Validators.minLength(10), Validators.maxLength(10)])],
      email: ['', Validators.compose([Validators.email, Validators.required])],
      pinCode: ['', Validators.compose([Validators.required, Validators.minLength(6), Validators.maxLength(6)])],
      district: ['', Validators.required],
      area: ['', Validators.required],
      address: [''],
      rangeOfficer: ['', Validators.required]
    });
  }

  AddNurseryClick(event: any) {
    this.isSlideOverVisible = !this.isSlideOverVisible;
  }
  columnList = [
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

  pageList = [10, 25, 50, 75, 100];
  total = 0;
  tableOnSearch(event: any) { }

  moreIconClick(event: any) { }
  onPageChange(event: any) { }

  statusChange(event: any) {
    const name = this.myForm.get('status');
        name?.setValue(event.value);        
  }
  districtChange(event: any) {
    if(event.value != ''){
      this.required_district = false;
    }
  }

  areaChange(event: any, subName:any) {
    if(subName == 'internal'){
      if(event.value != ''){
        this.required_area = false;
        this.areaValue = event.value;
        this.rangeOfficer();
      }
      return;
    }
    this.areaValue = event;
    this.rangeOfficer();
  } 

  ngOnInit(): void {

    this.getList();
    this.activeStatus = [
      "Active",
      "Inactive"
    ];
    const name = this.myForm.get('status');
        name?.setValue(this.activeStatus?.[0]);
    }

  async getList(){
    this.dataList = [];
    try{

      const payload = {
        "index": this.getIndex,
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
      this.total = totalData.total;  
      nurseryValue.forEach((data:any)=>{
        const city = data.city || ''; 
        const district = data.district || '';
        const sub = `${city && district ? city + ', ' : city}${district}`;
        const newObj = {
          nursery_name: data.nurseryName || '-',
          subText: sub || '-',
          owner: data.owner || '-',
          mobile_number: data.mobileNumber || '-',
          is_active: data.isActive,
          addressLine1: data.addressLine1,
          addressLine2: data.addressLine2,
          adminId: data.adminId,
          area: data.area,
          createdBy: data.createdBy,
          district: data.district,
          email: data.emailId,
          fullName: `${data.firstName} ${data.lastName}`,
          latitude: data.latitude,
          longtitude: data.longtitude,
          nurseryId: data.nurseryId,
          pincode: data.pincode,
          rangeOfficerId: data.rangeOfficerId,
          updatedBy: data.updatedBy,
          nurseryNameTamil: data.nurseryNameTamil,
          workLocationPincode: data.workLocationPincode
        }
        this.dataList.push(newObj);       
      })      
    }
    catch(error){
      console.error(error,'error');
    }
  }

  async buttonClick(event:any){

    // edit senario

    if(event.type === "edit"){
      this.editSenario = true;
      this.isSlideOverVisible = true;
      // console.log(event.data,'event edit');
      const eventKeys = Object.keys(event.data);
      const formControls = this.myForm.controls;

      eventKeys.forEach(key => {
        if (formControls[key]) {
          this.myForm.get(key)?.setValue(event[key]);
        }
      });
      // console.log(this.myForm.value,'myform');
      
      const id = event.data.nurseryId;
      let payload = {
        "nursery_name": event.data.nursery_name,   // m
        "nursery_name_tamil": event.data.nurseryNameTamil,
        "owner": event.data.owner,
        "email_id": event.data.email,
        "mobile_number": event.data.mobile_number,
        "address_line1": event.data.addressLine1,
        "address_line2": event.data.addressLine2,
        "work_location_pincode": event.data.workLocationPincode,   // m
        "area": event.data.area, // m
        "district": event.data.district, // m
        "range_officer_id": event.data.rangeOfficerId , // m
        "updated_by": event.data.updatedBy  // get from admin details  - admin id
      }
      // let editFunction = await this.apiService.nurseryDelete(id,payload);
      // console.log(editFunction,'edit the data');
    }

    //delete senario

    if(event.type === "delete"){
      const id = event.data.nurseryId;
      let payload = {
        "nursery_name": event.data.nursery_name,   // m
        "nursery_name_tamil": event.data.nurseryNameTamil,
        "owner": event.data.owner,
        "email_id": event.data.email,
        "mobile_number": event.data.mobile_number,
        "address_line1": event.data.addressLine1,
        "address_line2": event.data.addressLine2,
        "work_location_pincode": event.data.workLocationPincode,   // m
        "area": event.data.area, // m
        "district": event.data.district, // m
        "range_officer_id": event.data.rangeOfficerId , // m
        "updated_by": event.data.updatedBy  // get from admin details  - admin id
      }
      let deleteFunction = await this.apiService.nurseryDelete(id,payload);
      // console.log(deleteFunction,'deleted the data');
      await this.getList();
    }
    
  }

  async pageOnChange(event: any) { 
    this.getIndex = (event.activePage - 1) * event.listPerPage;
    await this.getList();    
  }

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
  
  cancelOnClick(event: any) {
    this.myForm.get('nurseryName')?.setValue('');
    this.myForm.get('status')?.setValue('');
    this.myForm.get('ownerName')?.setValue('');
    this.myForm.get('mobileNumber')?.setValue('');
    this.myForm.get('email')?.setValue('');
    this.myForm.get('pinCode')?.setValue('');
    this.myForm.get('district')?.setValue('');
    this.myForm.get('area')?.setValue('');
    this.myForm.get('address')?.setValue('');
    this.myForm.get('rangeOfficer')?.setValue('');
    this.myForm.markAsPristine();
    this.myForm.markAsUntouched();
    this.submitted = false; 
    this.requiredMsg = '';
    this.requiredMsgPincode = '';
    this.requiredMsgDistrict = '';
    this.requiredMsgArea = '';
    this.requiredMsgRangeOfficer = '';
    this.isSlideOverVisible = false;
  }

  async onSubmit() {
    this.submitted = true;
    if (this.myForm.valid) {
      let payload = {
        "nursery_name": this.myForm.get('nurseryName')?.value,
        "nursery_name_tamil": "",
        "owner": this.myForm.get('ownerName')?.value,
        "email_id": this.myForm.get('email')?.value,
        "mobile_number": this.myForm.get('mobileNumber')?.value,
        "address_line1": this.myForm.get('address')?.value,
        "address_line2": "",
        "work_location_pincode": this.myForm.get('pinCode')?.value,
        "area": this.myForm.get('area')?.value,
        "district": this.myForm.get('district')?.value,
        "range_officer_id": 40,
        "updated_by": 33
      };
      try {
        let addNew = await this.apiService.addNursery(payload);
        this.myForm.reset();
        this.isSlideOverVisible = false;
        this.cancelOnClick(addNew);
        await this.getList();
      } catch (error) {
        console.error(error);
      }
    }
  }

  isFormControlCheck(key: string, name: string): boolean {
    const control = this.myForm.get(key);
    if (control?.invalid && (control.touched || control.dirty || this.submitted)) {
      switch (key) {
        case 'nurseryName':
          this.requiredMsg = `The ${name} is required`;
          break;
        case 'mobileNumber':
          this.requiredMsg = `Please enter a valid 10-digit mobile number`;
          break;
        case 'email':
          if (control.errors?.["required"]) {
            this.requiredMsg = `The ${name} is required`;
          } else if (control.errors?.["email"]) {
            this.requiredMsg = `Please enter a valid email address`;
          }
          break;
        case 'pinCode':
          if (control.errors?.["required"]) {
            this.requiredMsgPincode = `The ${name} is required`;
          } else if (control.errors?.["minlength"] || control.errors?.["maxlength"]) {
            this.requiredMsgPincode = `Please enter a 6-digit pincode`;
          }
          break;
        case 'district':
          this.requiredMsgDistrict = `The ${name} is required`;
          break;
        case 'area':
          this.requiredMsgArea = `The ${name} is required`;
          break;
        case 'rangeOfficer':
          this.requiredMsgRangeOfficer = `The ${name} is required`;
          break;
        default:
          break;
      }
      return true;
    }
    return false;
  }

  async pincode(event: any) {
    this.requiredMsgPincode = '';
    const pinCodeControl = this.myForm.get('pinCode');
    if (pinCodeControl?.touched || pinCodeControl?.dirty) {
      if (event === '' || event === null || event === undefined) {
        this.required_pincode = true;
        this.requiredMsgPincode = "The Pincode is required";
        return;
      }
      if (event.length !== 6) {
        this.required_pincode = true;
        this.requiredMsgPincode = "Please enter a 6-digit pincode";
        return;
      }
      try {
        let getPin = await this.apiService.getPincodes(event);
        this.pincodeData = getPin.pincodesDetail;
        const area = this.myForm.get('area');
        const areaValue = this.pincodeData?.areaList[0];
        const newValue = this.pincodeData?.areaList.find(value => value === area?.value) || ''
        this.areaChange(newValue ? newValue : areaValue, 'external');
      } catch (error) {
        console.error(error);
      }
    }
  }


  closeSlideover(event: any) {
    this.isSlideOverVisible = false;
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
  dataInput(event:any, type: String){
        if (event && event.target) {
      if(type === 'nurseryName'){
          const checkname = event.target.value;
          // debugger;
        if(checkname === null || checkname === undefined || checkname === ''){
            // this.required_nursery = true;
            }else{
          // this.required_nursery = false;
          const name = this.myForm.get('nurseryName');
          name?.setValue(checkname);
        }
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
