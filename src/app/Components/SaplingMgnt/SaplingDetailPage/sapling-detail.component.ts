import { ChangeDetectorRef, Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Router } from '@angular/router';
import { QueryParam } from '@app/Interface/QueryParams/query-param';
import { saplingList } from '@app/Interface/SaplingRequest/saplingList';

import { AuthService } from '@app/Services/Common/auth.service';
import { CommonService } from '@app/Services/Common/common.service';
import { SaplingServiceService } from '@app/Services/SaplingRequest/sapling-service.service';
import { ValidateService } from '@app/Services/Common/validate.service';
import { ApiService } from '@app/api.service';
import { TimeFormatService } from '@app/Services/Common/time-formate.service';
import { environment } from 'environments/environment';

@Component({
  selector: 'app-sapling-detail',
  templateUrl: './sapling-detail.component.html',
  styleUrls: ['./sapling-detail.component.css']
})
export class SaplingDetailComponent {
  executedStatus: string = '';// Define saplingData property here


  headerFontSize: string = 'sm'
  headerFontWeight: string = '600'
  headerTextColor: string = 'text-gray-500'

  // field style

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


  saplingDataList: saplingList[] = []

  saplingDetailForm!: FormGroup;

  constructor(private apiService: ApiService, private saplingService: SaplingServiceService, private router: Router, private fb: FormBuilder, private commonService: CommonService, private validService: ValidateService, private authservice: AuthService, private timeFormat: TimeFormatService, private cdr: ChangeDetectorRef) { }


  ngOnInit(): void {
    this.initSaplingForm()
    this.getSaplingsDetailById()
    this.getSablingsListDetail()

  }
  initSaplingForm() {
    this.saplingDetailForm = this.fb.group({
      saplingRequestId: [],
      userId: [''],
      eventName: [''],
      eventStartDate: [],
      eventEndDate: [],
      eventStartTime: [],
      eventEndTime: [],
      location: [''],
      landAvailablity: [''],
      waterFacility: [''],
      fencing: [false],
      requestedLatitude: [],
      requestedLongitude: [],
      attachment: [''],
      nurseryId: [''],
      requestedOn: [],
      assignedTo: [''],
      executedStatus: [''],
      approvedBy: [],
      approvedOn: [],
      collectedDate: [],
      currentBooking: [],
      description: [''],
      saplingTotalCount: [],
      autoApproved: [],
      plantingDate: [],
      noOfLikes: [],
      landType: [''],
      advSaplingList: [''],
      rejectedResaon: [''],
      userTypeId: [''],
      fullName: [''],
      lastName: [''],
      gender: [''],
      dateOfBirth: [],
      emailId: [''],
      mobileNumber: [''],
      addressLine1: [''],
      addressLine2: [''],
      area: [''],
      pincode: [],
      defaultLanguageCode: [],
      longitude: [],
      photo: [''],
      isActive: [],
      verifiedBy: [],
      isDeleted: [],
      updatedBy: [],
      updatedOn: [],
      createdOn: [],
      verifiedOn: [],
      district: [''],
      nurseryName: [''],
      nurseryNameTamil: [''],
      rangeOfficerId: [''],
      city: [''],
      workLocationPincode: [''],
      latitude: [],
      longtitude: [],
      owner: [''],
      userType: ['']
    });
  }

  breadCrumbList = [
    {
      name: "All Saplings",
      href: 'layout/saplingmanagement',
      current: false
    },
    {
      name: "View Details",
      href: 'layout/saplingDetail',
      current: true
    },

  ];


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

  async getSablingsListDetail() {
    console.log("getsaplinglistdetails");

    try {
      const saplingId = await this.saplingService.getSaplingId()
      console.log("saplinggg", saplingId);


      this.querySaplingList.filters[0].fieldValue = parseInt(saplingId);

      const response = await this.apiService.getSablingListDetail(this.querySaplingList);
      console.log("Responses", response);
      this.saplingDataList = [];

      this.assignSaplingDataList(this.mapToSaplingsTableList(response.saplingRequestDetailsList))

      console.log("sss", (response.saplingRequestDetailsList));


    } catch (error) {
      // Handle error here
      console.error('Error fetching sAPLING table list:', error);
    }
  }
  mapToSaplingsTableList(data: any[]): saplingList[] {
    if (!Array.isArray(data)) {
      // If data is not an array, return an empty array or handle the error accordingly
      console.error('Data is not an array:', data);
      return [];
    }

    // Now you can safely call map on data
    return data.map(item => ({
      saplingId: parseInt(item.saplingId),
      saplingName: item.saplingName || '',
      quantity: item.saplingQuantity || 0,
      SaplingId: parseInt(item.SaplingId)
    }));
  }

  assignSaplingDataList(value: saplingList[]): void {
    this.saplingDataList = value;
    console.log("sapling data list", this.saplingDataList);

    this.cdr.detectChanges()
  }

  assignValuesToSaplingDetails(saplingData: any) {
    if (!saplingData) {
      console.error('Error: saplingData is undefined.');
      return;
    }
    console.log("scheme Data", saplingData);



    const eventStartDate = saplingData.eventStartDate ? this.timeFormat.formatDate(saplingData.eventStartDate) : ''
    const eventEndDate = saplingData.eventEndDate ? this.timeFormat.formatDate(saplingData.eventEndDate) : ''

    const eventStartTimeValue = saplingData.eventStartTime ? this.timeFormat.formatTime(saplingData.eventStartTime) : '';
    const eventEndTimeValue = saplingData.eventEndTime ? this.timeFormat.formatTime(saplingData.eventEndTime) : '';

    const collecteddate = saplingData.collectedDate?this.timeFormat.formatDate(saplingData.collectedDate):'';
    const baseUrl = environment.imageApiUrl;


    const profileImageUrl = saplingData.photo ? baseUrl + saplingData.photo : 'assets/forest1.png'; // Concatenate with baseUrl if necessary


    // Assign values to form controls
    this.saplingDetailForm.setValue({
      saplingRequestId: saplingData.saplingRequestId || '',
      userId: saplingData.userId || '',
      eventName: saplingData.eventName || '',
      eventStartDate: eventStartDate,
      eventEndDate: eventEndDate,
      eventStartTime: eventStartTimeValue,
      eventEndTime: eventEndTimeValue,
      location: saplingData.location || '',
      landAvailablity: saplingData.landAvailablity || null,
      waterFacility: saplingData.waterFacility || null,
      fencing: saplingData.fencing || null,
      requestedLatitude: saplingData.requestedLatitude || null,
      requestedLongitude: saplingData.requestedLongitude || null,
      attachment: saplingData.attachment || null,
      nurseryId: saplingData.nurseryId || '',
      requestedOn: saplingData.requestedOn || null,
      assignedTo: saplingData.assignedTo || '',
      executedStatus: saplingData.executedStatus || '',
      approvedBy: saplingData.approvedBy || '',
      approvedOn: saplingData.approvedOn || null,
      collectedDate: collecteddate,
      currentBooking: saplingData.currentBooking || false,
      description: saplingData.description || '',
      saplingTotalCount: saplingData.saplingTotalCount || 0,
      autoApproved: saplingData.autoApproved || false,
      plantingDate: saplingData.plantingDate || null,
      noOfLikes: saplingData.noOfLikes || 0,
      landType: saplingData.landType || '',
      advSaplingList: saplingData.advSaplingList || null,
      rejectedResaon: saplingData.rejectedResaon || null,
      userTypeId: saplingData.userTypeId || '',
      fullName: saplingData.fullName || '',
      lastName: saplingData.lastName || null,
      gender: saplingData.gender || '',
      dateOfBirth: saplingData.dateOfBirth || null,
      emailId: saplingData.emailId || '',
      mobileNumber: saplingData.mobileNumber || '',
      addressLine1: saplingData.addressLine1 || '',
      addressLine2: saplingData.addressLine2 || '',
      area: saplingData.area || '',
      pincode: saplingData.pincode || '',
      defaultLanguageCode: saplingData.defaultLanguageCode || null,
      longitude: saplingData.longitude || null,
      photo: profileImageUrl,
      isActive: saplingData.isActive || false,
      verifiedBy: saplingData.verifiedBy || null,
      isDeleted: saplingData.isDeleted || false,
      updatedBy: saplingData.updatedBy || null,
      updatedOn: saplingData.updatedOn || null,
      createdOn: saplingData.createdOn || null,
      verifiedOn: saplingData.verifiedOn || null,
      district: saplingData.district || '',
      nurseryName: saplingData.nurseryName || '',
      nurseryNameTamil: saplingData.nurseryNameTamil || '',
      rangeOfficerId: saplingData.rangeOfficerId || '',
      city: saplingData.city || '',
      workLocationPincode: saplingData.workLocationPincode || '',
      latitude: saplingData.latitude || null,
      longtitude: saplingData.longtitude || null,
      owner: saplingData.owner || '',
      userType: saplingData.userType || ''
    });

    console.log("Assigned value to scheme details", this.saplingDetailForm.value);

    this.setBadgeValue(saplingData.executedStatus)

    this.cdr.detectChanges();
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
            this.bageValue = 'Transferred to RO';
            break;
        case 'Pending':
            this.badgeVarient = 'primary';
            this.bageValue = 'Pending';
            break;
        default:
            this.badgeVarient = 'default'; // Set default variant if needed
            this.bageValue = 'Transfered to RO'; // Set default value if needed
            break;
    }
}


  cancelOnClick(event: any) {
    this.router.navigate(['layout/saplingmanagement']);
  }



  breadCrumbData(event: any) {

    this.router.navigate([event.href]);

  }


}
