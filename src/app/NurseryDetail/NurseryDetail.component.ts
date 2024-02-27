import { ChangeDetectorRef, Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { FormBuilder, FormGroup, ValidationErrors, Validators } from "@angular/forms";
import { CommonService } from "@app/Services/common.service";
import { ValidateService } from "@app/Services/validate.service";
import { AuthService } from "@app/Services/auth.service";
import { TimeFormatService } from "@app/Services/time-formate.service";
import { ApiService } from "@app/api.service";
import { SchemeService } from "@app/Services/scheme.service";
import { QueryParam } from "@app/Interface/query-param";
import { SchemesSaplingsTableList } from "@app/Interface/schemes-saplings-table-list";

@Component({
  selector: "schemesDetail-component, SchemesDetailComponent",
  templateUrl: './NurseryDetail.component.html',
  styleUrls: ['./NurseryDetail.component.css']
})
export class NurseryDetailComponent implements OnInit {



  // title style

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

  // Sapling Table
  saplingDataList: SchemesSaplingsTableList[] = []


  schemesDetailForm!: FormGroup

  breadCrumbList = [
    {
      name: "All Nursery",
      href: 'layout/nurseryDetail',
      current: false
    },
    {
      name: "View Details",
      href: 'layout/nurseryDetail',
      current: true
    },

  ];


  querySchemeSaplingList: QueryParam = {
    "index": 0,
    "limit": 30,
    "orderByTable": "schemeSaplings",
    "orderByField": "schemeId",
    "sort": "asc",
    "aggregator": "and",
    "filters": [
      {
        "tableName": "schemeSaplings",
        "fieldName": "schemeId",
        "operator": "=",
        "fieldValue": 0
      }
    ]
  }


  constructor(private apiService: ApiService, private schemesService: SchemeService, private router: Router, private fb: FormBuilder, private commonService: CommonService, private validService: ValidateService, private authservice: AuthService, private timeFormat: TimeFormatService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.initProfileForm()
    this.getSchemesDetailById()
    this.getSchemeSablingList()

  }

  async getSchemesDetailById() {
    const schemeId = await this.schemesService.getSchemeId()
    console.log("Scheme", schemeId);


    const response = await this.apiService.getSchemeById(schemeId)

    console.log("Res", response);

    this.assignValuesToSchemeDetails(response.schemesDetail)

  }

  async getSchemeSablingList() {
    try {
      const schemeId = await this.schemesService.getSchemeId()

      this.querySchemeSaplingList.filters[0].fieldValue = schemeId;

      const response = await this.apiService.getSchemesSablingList(this.querySchemeSaplingList);
      console.log("Response", response);
      this.saplingDataList = [];

      this.assignSchemesSaplingDataList(this.mapToSchemesSaplingsTableList(response.schemeSaplingsList))

   

    } catch (error) {
      // Handle error here
      console.error('Error fetching schemessAPLING table list:', error);
    }
  }

  mapToSchemesSaplingsTableList(data: any[]): SchemesSaplingsTableList[] {
    // Check if data is an array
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
      schemeSaplingId: parseInt(item.schemeSaplingId)
    }));
  }


  assignSchemesSaplingDataList(value: SchemesSaplingsTableList[]): void {
    this.saplingDataList = value;
    console.log("sapling data list", this.saplingDataList);

    this.cdr.detectChanges()
  }


  initProfileForm() {
    this.schemesDetailForm = this.fb.group({
      schemeId: [],
      schemeName: [''],
      attachment: [''],
      description: [''],
      venue: [''],
      addressLine1: [''],
      pincode: [],
      schemeStartDate: [''],
      schemeEndDate: [''],
      schemeStartTime: [''],
      schemeEndTime: [''],
      organizerName: [''],
      organizerMobileNumber: [],
      isActive: [true],
      district: [''],
      area: [''],
      profileImage: ['']
    });

  }
  assignValuesToSchemeDetails(schemeData: any) {
    if (!schemeData) {
      console.error('Error: schemeData is undefined.');
      return;
    }
    console.log("scheme Data", schemeData);



    const schemeStartDate = schemeData.schemeStartDate ? this.timeFormat.formatDate(schemeData.schemeStartDate) : ''
    const schemeEndDate = schemeData.schemeEndDate ? this.timeFormat.formatDate(schemeData.schemeEndDate) : ''

    const schemeStartTimeValue = schemeData.schemeStartTime ? this.timeFormat.formatTime(schemeData.schemeStartTime) : '';
    const schemeEndTimeValue = schemeData.schemeEndTime ? this.timeFormat.formatTime(schemeData.schemeEndTime) : '';


    const baseUrl = this.apiService.getApiUrl()

   
    const profileImageUrl = schemeData.profileImage ? baseUrl + schemeData.profileImage : 'assets/forest1.png'; // Concatenate with baseUrl if necessary


    // Assign values to form controls
    this.schemesDetailForm.setValue({
      schemeId: schemeData.schemeId || '',
      schemeName: schemeData.schemeName || '',
      attachment: schemeData.attachment || '',
      description: schemeData.description || '',
      venue: schemeData.venue || '',
      addressLine1: schemeData.addressLine1 || '',
      pincode: schemeData.pincode || '',
      schemeStartDate: schemeStartDate,
      schemeEndDate: schemeEndDate,
      schemeStartTime: schemeStartTimeValue,
      schemeEndTime: schemeEndTimeValue,
      organizerName: schemeData.organizerName || '',
      organizerMobileNumber: schemeData.organizerMobileNumber || '',
      isActive: schemeData.isActive || true,
      district: schemeData.district || '',
      area: schemeData.area || '',
      profileImage: profileImageUrl  
    });

    console.log("Assigned value to scheme details", this.schemesDetailForm.value);

    this.setBadgeValue(schemeData.isActive)

    this.cdr.detectChanges();
  }


  setBadgeValue(value: boolean) {
    if (value) {
      this.badgeVarient = 'noIssue';
      this.bageValue = 'Active';
    } else {
      this.badgeVarient = 'danger';
      this.bageValue = 'InActive';
    }
  }



  cancelOnClick(event: any) {
    this.router.navigate(['layout/nurseryDetail']);
    }



  breadCrumbData(event: any) {

    this.router.navigate([event.href]);

  }






}
