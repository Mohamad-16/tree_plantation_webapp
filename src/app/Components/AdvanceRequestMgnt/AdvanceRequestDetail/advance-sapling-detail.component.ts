import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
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
import { AdvancesaplingServiceService } from '@app/Services/AdvanceSaplingRequest/advancesapling-service.service';

@Component({
  selector: 'app-advance-sapling-detail',
  templateUrl: './advance-sapling-detail.component.html',
  styleUrls: ['./advance-sapling-detail.component.css']
})
export class AdvanceSaplingDetailComponent implements OnInit {

  // title style 

  headerFontSize: string = "sm";
  headerFontWeight: string = "600";
  headerTextColor: string = "text-[#475467]";
  // field style
  labelHeaderColor: string = "text-[#475467]";
  labelHeaderFontSize: string = "sm";
  labelHeaderFontWeight: string = "500";
  labelTextColor: string = "text-[#101828]";
  labelTextFontSize: string = "sm";
  labelTextFontWeight: string = "600";
  labeGap: string = "gap-[5px]";
  // header text
  headerText: string = "Nuresery";
  badgeVarient: string = "noIssue";
  bageValue: string = "text";
  isDfoRole: boolean = false;
  saplingDataList: saplingList[] = []
  saplingDetailForm!: FormGroup;
  advSaplingList: any;
  executedStatus: string = '';
  autoApproved: string = "";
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

  constructor(private apiService: ApiService, private saplingService: SaplingServiceService, private router: Router, private fb: FormBuilder, private commonService: CommonService, private validService: ValidateService, private authservice: AuthService, private timeFormat: TimeFormatService, private cdr: ChangeDetectorRef, private advanceSapling: AdvancesaplingServiceService) { }


  ngOnInit(): void {
    this.initSaplingForm()
    this.getSaplingsDetailById();
    this.checkRole();
  }


  checkRole() {
    let roleID = this.authservice.getAdminRoleID();
    const tab = this.advanceSapling.getTabName();
    if (roleID != 3 && tab === "Request") {
      this.isDfoRole = true;
    } else {
      this.isDfoRole = false;
    }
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
      landType: [''],
      locationType: [''],
      subLocationType: [''],
      waterFacilitys: [''],
      fencings: [false],
      requestedLatitude: [''],
      requestedLongitude: [''],
      attachment: [''],
      nurseryId: [''],
      requestedOnn: [''],
      assignedTo: [''],
      executedStatus: [''],
      approvedBy: [''],
      approvedOnn: [''],
      collectedDate: [''],
      currentBooking: [''],
      description: [''],
      saplingTotalCount: [''],
      autoApproved: [''],
      plantingDate: [''],
      noOfLikes: [''],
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
      roVisited: [''],
      owner: [''],
      userType: [''],
      first_name: [''],
      role: [''],
      last_name: [''],
      circle: [''],
      division: [''],
      ranges: [''],
      approvedName: ['']
    });
  }


  async getSaplingsDetailById() {
    const saplingId = await this.saplingService.getSaplingId()
    const response = await this.apiService.getSaplingById(saplingId)
    this.assignValuesToSaplingDetails(response.saplingRequestsDetail)
  }


  assignValuesToSaplingDetails(saplingData: any) {
    if (!saplingData) {
      console.error('Error: saplingData is undefined.');
      return;
    }
    const eventStartDatee = saplingData.eventStartDate ? this.timeFormat.formatDate(saplingData.eventStartDate) : ''
    const eventEndDatee = saplingData.eventEndDate ? this.timeFormat.formatDate(saplingData.eventEndDate) : ''
    const eventStartTimee = saplingData.eventStartTime ? this.timeFormat.formatTime(saplingData.eventStartTime) : '';
    const eventEndTimee = saplingData.eventEndTime ? this.timeFormat.formatTime(saplingData.eventEndTime) : '';
    const waterFacilitys = saplingData.waterFacility ? 'Yes' : 'No';
    const fencings = saplingData.fencing ? 'Yes' : 'No';

    const requestedOnn = saplingData.eventStartDate ? this.timeFormat.formatDate(saplingData.eventStartDate) : ''
    const approvedOnn = saplingData.approvedOn ? this.timeFormat.formatDate(saplingData.approvedOn) : ''

    const baseUrl = this.apiService.getApiUrl()
    //  const profileImageUrl = saplingData.profileImage ? baseUrl + saplingData.profileImage : 'assets/forest1.png'; // Concatenate with baseUrl if necessary
    const roVisit = saplingData?.roVisited;
    const fileList = roVisit?.map((file: any, index: number) => {
      // Check if file.fileName exists before accessing it
      const fileName = file.fileName ? file.fileName : `roVisited ${index + 1}`;

      return {
        fileName: `roVisited ${index + 1}`,
        filePath: file.fileName ? file.fileName : '', // Set filePath to empty string if fileName doesn't exist
      };
    });

    // Assign values to form controls
    this.saplingDetailForm.setValue({
      saplingRequestId: saplingData.saplingRequestId || '',
      userId: saplingData.userId || '',
      eventName: saplingData.eventName || '',
      eventStartDatee: eventStartDatee,
      eventEndDatee: eventEndDatee,
      eventStartTimee: eventStartTimee,
      eventEndTimee: eventEndTimee,
      location: saplingData.location || '',
      landAvailablity: saplingData.landAvailablity || '',
      locationType: saplingData.locationType || '',
      subLocationType: saplingData.subLocationType || '',
      waterFacilitys: waterFacilitys,
      fencings: fencings,
      requestedLatitude: saplingData.requestedLatitude || null,
      requestedLongitude: saplingData.requestedLongitude || null,
      attachment: fileList ? fileList : '-',
      roVisited: saplingData?.roVisited ? saplingData?.roVisited : '-',
      nurseryId: saplingData.nurseryId || '',
      requestedOnn: requestedOnn,
      assignedTo: saplingData.assignedTo || '',
      executedStatus: saplingData.executedStatus || '',
      approvedBy: saplingData.approvedBy || '',
      approvedOnn: approvedOnn,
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
      userType: saplingData.userType || '',
      first_name: saplingData.first_name || '',
      last_name: saplingData.last_name || '',
      role: saplingData.role || '',
      division: saplingData.division || '',
      circle: saplingData.circle || '',
      ranges: saplingData.ranges || '',
      approvedName: (saplingData.adminsFirstName + " " + saplingData.adminsLastName)
    });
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
    const newdata = this.saplingDetailForm?.value.advSaplingList;
    if (newdata && Array.isArray(newdata)) {
      newdata.forEach((data: any) => {
        const obj = {
          saplingName: data.saplingName,
          quantity: data.requestQuantity
        }
        this.saplingDataList.push(obj);
      })
    }
  }

  getImageUrl(image: string): string {
    const baseUrl = environment.imageApiUrl;
    return `${baseUrl}${image}`;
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
      case 'Direct':
        this.badgeVarient = 'noIssue';
        this.bageValue = 'Direct';
        break;
      default:
        this.badgeVarient = 'default'; //  default variant if needed
        this.bageValue = 'Unknown'; //  default value if needed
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
    if (event && event.name === "All Saplings") {
      this.advanceSapling.removeSaplingId();
    }
  }


  cancelOnClick(event: any) {
    this.router.navigate(['layout/advancerequest']);
  }


}

