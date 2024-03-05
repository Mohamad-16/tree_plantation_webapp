import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { QueryParam } from '@app/Interface/query-param';
import { SaplingList } from '@app/Interface/schemes-saplings-table-list';
import { AdvancesaplingServiceService } from '@app/Services/advancesapling-service.service';
import { AuthService } from '@app/Services/auth.service';
import { CommonService } from '@app/Services/common.service';
import { SaplingServiceService } from '@app/Services/sapling-service.service';
import { TimeFormatService } from '@app/Services/time-formate.service';
import { ValidateService } from '@app/Services/validate.service';
import { ApiService } from '@app/api.service';

@Component({
  selector: 'app-advance-sapling-detail',
  templateUrl: './advance-sapling-detail.component.html',
  styleUrls: ['./advance-sapling-detail.component.css']
})
export class AdvanceSaplingDetailComponent implements OnInit {

  headerFontSize: string = 'sm'
  headerFontWeight: string = '600'
  headerTextColor: string = 'text-gray-500'
  labelHeaderColor: string = 'text-gray-500'
  labelHeaderFontSize: string = 'sm'
  labelHeaderFontWeight: string = '600'
  labelTextColor: string = ''
  labelTextFontSize: string = 'sm'
  labelTextFontWeight: string = '600'
  labeGap: string = 'gap-[5px]'

  // header text
  headerText: string = 'Nuresery'
  badgeVarient: string = 'noIssue'
  bageValue: string = 'text'

  saplingDataList: SaplingList[] = []

  saplingDetailForm!: FormGroup;
advSaplingList: any;


  constructor(private apiService: ApiService, private saplingService: SaplingServiceService, private router: Router, private fb: FormBuilder, private commonService: CommonService, private validService: ValidateService, private authservice: AuthService, private timeFormat: TimeFormatService, private cdr: ChangeDetectorRef) { }
 
  

  ngOnInit():void{
    this.initSaplingForm()
    this.getSaplingsDetailById()
  }
  initSaplingForm() {
    this.saplingDetailForm = this.fb.group({
      saplingRequestId: [''],
      userId: [''],
      eventName: [''],
      eventStartDatee: [],
      eventEndDatee: [],
      eventStartTimee: [],
      eventEndTimee: [],
      location: [''],
      landAvailablity: [''],
      waterFacility: [''],
      fencing: [false],
      requestedLatitude: [''],
      requestedLongitude: [''],
      attachment: [''],
      nurseryId: [''],
      requestedOn: [''],
      assignedTo: [''],
      executedStatus: [''],
      approvedBy: [''],
      approvedOn: [''],
      collectedDate: [''],
      currentBooking: [''],
      description: [''],
      saplingTotalCount: [''],
      autoApproved: [''],
      plantingDate: [''],
      noOfLikes: [''],
      landType: [''],
      advSaplingList: [[{ 'saplingName': '', 'requestQuantity': '' }]],
      rejectedResaon: [''],
      userTypeId: [''],
      fullName: [''],
      lastName: [''],
      gender: [''],
      dateOfBirth: [''],
      emailId: [''],
      mobileNumber: [''],
      addressLine1: [''],
      addressLine2: [''],
      area: [''],
      pincode: [''],
      defaultLanguageCode: [''],
      longitude: [''],
      photo: [''],
      isActive: [''],
      verifiedBy: [''],
      isDeleted: [''],
      updatedBy: [''],
      updatedOn: [''],
      createdOn: [''],
      verifiedOn: [''],
      district: [''],
      nurseryName: [''],
      nurseryNameTamil: [''],
      rangeOfficerId: [''],
      city: [''],
      workLocationPincode: [''],
      latitude: [''],
      longtitude: [''],
      owner: [''],
      userType: ['']
    });
  }
  querySaplingList: QueryParam = {
    "index": 0,
    "limit": 30,
    "orderByTable": "saplingRequestDetails",
    "orderByField": "saplingRequestDetailId",
    "sort": "asc",
    "aggregator": "and",
    "filters": [
      {
        "tableName": "saplingRequestDetails",
        "fieldName": "saplingRequestId",
        "operator": "=",
        "fieldValue": 0
      }
    ]
  }
  async getSaplingsDetailById() {
    const saplingId = await this.saplingService.getSaplingId()
    console.log("Scheme", saplingId);


    const response = await this.apiService.getSaplingById(saplingId)

    console.log("Res", response);

    this.assignValuesToSaplingDetails(response.saplingRequestsDetail)
 
    


  }
  assignValuesToSaplingDetails(saplingData: any) {
    if (!saplingData) {
      console.error('Error: saplingData is undefined.');
      return;
    }
    console.log("sapling Data", saplingData);


    const eventStartDatee = saplingData.eventStartDate ? this.timeFormat.formatDate(saplingData.eventStartDate) : ''
    const eventEndDatee = saplingData.eventEndDate ? this.timeFormat.formatDate(saplingData.eventEndDate) : ''
    const eventStartTimee = saplingData.eventStartTime ? this.timeFormat.formatTime(saplingData.eventStartTime) : '';
    const eventEndTimee = saplingData.eventEndTime ? this.timeFormat.formatTime(saplingData.eventEndTime) : '';
    

    const baseUrl = this.apiService.getApiUrl()
console.log("eventstartdate",eventStartDatee);
console.log("eventEndDate",eventEndDatee);


   
    //  const profileImageUrl = saplingData.profileImage ? baseUrl + saplingData.profileImage : 'assets/forest1.png'; // Concatenate with baseUrl if necessary


    // Assign values to form controls
    this.saplingDetailForm.setValue({
      saplingRequestId: saplingData.saplingRequestId || '',
      userId: saplingData.userId || '',
      eventName: saplingData.eventName || '',
      eventStartDatee: eventStartDatee ,
      eventEndDatee: eventEndDatee,
      eventStartTimee: eventStartTimee ,
      eventEndTimee: eventEndTimee,
      location: saplingData.location || '',
      landAvailablity: saplingData.landAvailablity || '',
      waterFacility: saplingData.waterFacility || '',
      fencing: saplingData.fencing || false,
      requestedLatitude: saplingData.requestedLatitude || null,
      requestedLongitude: saplingData.requestedLongitude || null,
      attachment: saplingData.attachment || '',
      nurseryId: saplingData.nurseryId || '',
      requestedOn: saplingData.requestedOn || null,
      assignedTo: saplingData.assignedTo || '',
      executedStatus: saplingData.executedStatus || '',
      approvedBy: saplingData.approvedBy || '',
      approvedOn: saplingData.approvedOn || null,
      collectedDate: saplingData.collectedDate || null,
      currentBooking: saplingData.currentBooking || false,
      description: saplingData.description || '',
      saplingTotalCount: saplingData.saplingTotalCount || 0,
      autoApproved: saplingData.autoApproved || false,
      plantingDate: saplingData.plantingDate || null,
      noOfLikes: saplingData.noOfLikes || 0,
      landType: saplingData.landType || '',
      advSaplingList: saplingData.advSaplingList || [['']], // Assuming advSaplingList is an array of arrays containing objects
      rejectedResaon: saplingData.rejectedResaon || '',
      userTypeId: saplingData.userTypeId || '',
      fullName: saplingData.fullName || '',
      lastName: saplingData.lastName || '',
      gender: saplingData.gender || '',
      dateOfBirth: saplingData.dateOfBirth || null,
      emailId: saplingData.emailId || '',
      mobileNumber: saplingData.mobileNumber || '',
      addressLine1: saplingData.addressLine1 || '',
      addressLine2: saplingData.addressLine2 || '',
      area: saplingData.area || '',
      pincode: saplingData.pincode || '',
      defaultLanguageCode: saplingData.defaultLanguageCode || '',
      longitude: saplingData.longitude || '',
      photo: saplingData.photo || '',
      isActive: saplingData.isActive || '',
      verifiedBy: saplingData.verifiedBy || '',
      isDeleted: saplingData.isDeleted || '',
      updatedBy: saplingData.updatedBy || '',
      updatedOn: saplingData.updatedOn || '',
      createdOn: saplingData.createdOn || '',
      verifiedOn: saplingData.verifiedOn || '',
      district: saplingData.district || '',
      nurseryName: saplingData.nurseryName || '',
      nurseryNameTamil: saplingData.nurseryNameTamil || '',
      rangeOfficerId: saplingData.rangeOfficerId || '',
      city: saplingData.city || '',
      workLocationPincode: saplingData.workLocationPincode || '',
      latitude: saplingData.latitude || '',
      longtitude: saplingData.longtitude || '',
      owner: saplingData.owner || '',
      userType: saplingData.userType || ''
    });
    // console.log("eventdtae",this.eventStartDate);

    this.saplingDetailForm.patchValue(saplingData);
    this.setBadgeValue(saplingData.executedStatus)
    
    this.cdr.detectChanges();
    
    

    if (saplingData.advSaplingList) {
      const advSaplingList = saplingData.advSaplingList.map((item: any) => {
        return this.fb.group({
          saplingName: item.saplingName || '',
          requestQuantity: item.requestQuantity || ''
        });
      });
      this.saplingDetailForm.setControl('advSaplingList', this.fb.array(advSaplingList));
    }
    
    console.log("Assigned value to scheme details", this.saplingDetailForm.value);
    const newdata = this.saplingDetailForm?.value.advSaplingList;
    if(newdata && Array.isArray(newdata)){
      newdata.forEach((data:any)=>{
        const obj ={
          saplingName: data.saplingName,
          quantity: data.requestQuantity
        }
        this.saplingDataList.push(obj);
      })
    }
    
    
  }
  setBadgeValue(executedStatus: string) {
    switch (executedStatus) {
        case 'Approved':
            this.badgeVarient = 'noIssue';
            this.bageValue = 'Approved';
            break;
        case 'Rejected':
            this.badgeVarient = 'danger';
            this.bageValue = 'Rejected';
            break;
        case 'Transfer to RO':
            this.badgeVarient = 'lightblue';
            this.bageValue = 'Transfer to RO';
            break;
        case 'Pending':
            this.badgeVarient = 'primary';
            this.bageValue = 'Pending';
            break;
        default:
            this.badgeVarient = 'default'; // Set default variant if needed
            this.bageValue = 'Unknown'; // Set default value if needed
            break;
    }
}

  


  breadCrumbList = [
    {
      name: "All Saplings",
      href: 'layout/advancerequest',
      current: false
    },
    {
      name: "View Details",
      href: 'layout/advancesaplingDetail',
      current: true
    },

  ];


  breadCrumbData(event: any) {

    this.router.navigate([event.href]);

  }
  cancelOnClick(event: any) {
    this.router.navigate(['layout/advancerequest']);
    }
  //   getLabelColor(executedStatus: string): string {
  //     switch (executedStatus) {
  //         case "Approved":
  //             return "text-green-600" ;
  //         case "Rejected":
  //             return "text-red-600";
  //         case "Pending":
  //             return "text-orange-600";
  //         case "Transfer to Ro":
  //             return "text-indigo-700";
  //         default:
  //             return "";
  //     }
  // }
  executedStatus: string = ''; 
  autoApproved:string="";
  // getLabelSize(executedStatus: string): string {
  //     // You can define the font size logic based on executedStatus if needed
  //     // For simplicity, let's return "sm" for all cases
  //     return "sm";
  // }
  



}

