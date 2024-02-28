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
import { NurseryService } from "@app/Services/nursery.service";
import { NurserySaplingList } from "@app/Interface/nursery-sapling-list";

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
  bageValue: string = ''

  // Sapling Table
  saplingDataList: NurserySaplingList[] = []


  nurseryDetailForm!: FormGroup

  breadCrumbList = [
    {
      name: "All Nursery",
      href: 'layout/nurserymanagement',
      current: false
    },
    {
      name: "View Details",
      href: 'layout/nurseryDetail',
      current: true
    },

  ];


  queryNurserySaplingList: QueryParam = {
    "index": 0,
    "limit": 30,
    "orderByTable": "nurserySaplings",
    "orderByField": "nurseryId",
    "sort": "asc",
    "aggregator": "and",
    "filters": [
        {
            "tableName": "nurserySaplings",
            "fieldName": "nurseryId",
            "operator": "=",
            "fieldValue": 0
        }
    ]
}


  constructor(private apiService: ApiService, private nurseryService: NurseryService, private router: Router, private fb: FormBuilder, private commonService: CommonService, private validService: ValidateService, private authservice: AuthService, private timeFormat: TimeFormatService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.initNurseryDetailForm()
    this.getNurseryDetailById()
    this.getNurserySablingList()

  }

  async getNurseryDetailById() {
    // const nurseryId = await this.nurseryService.getNurseryId()
    const nurseryId = 81
    console.log("nurseryId", nurseryId);


    const response = await this.apiService.getNurseryById(nurseryId)

    console.log("Res", response);

    this.assignValuesToNurseryDetails(response.nurseriesDetail)

  }

  async getNurserySablingList() {
    try {
      const nurseryId = await this.nurseryService.getNurseryId()

      this.queryNurserySaplingList.filters[0].fieldValue = nurseryId;

      const response = await this.apiService.getNurserySaplingList(this.queryNurserySaplingList);
      console.log("Response", response,this.queryNurserySaplingList,nurseryId);
      this.saplingDataList = [];

      this.assignNurserySaplingDataList(this.mapToNurserySaplingsTableList(response.nurserySaplingsList))

   

    } catch (error) {
      // Handle error here
      console.error('Error fetching schemessAPLING table list:', error);
    }
  }

  mapToNurserySaplingsTableList(data: any[]): NurserySaplingList[] {
    if (!Array.isArray(data)) {
      console.error('Data is not an array:', data);
      return [];
    }

    return data.map(item => ({
      saplingId: parseInt(item.saplingId),
      saplingName: item.saplingName || '',
      totalQuantity: item.saplingQuantity || 0,
      nurserySaplingId: parseInt(item.schemeSaplingId)
    }));
  }


  assignNurserySaplingDataList(value: NurserySaplingList[]): void {
    this.saplingDataList = value;
    console.log("sapling data list", this.saplingDataList);

    this.cdr.detectChanges()
  }


  initNurseryDetailForm() {
    this.nurseryDetailForm = this.fb.group({
      nurseryId: [],
      nurseryName: ['' ],
      
      nurseryNameTamil: [''],
      owner: ['' ],

      emailId: [''],
      mobileNumber: ['' ],

      rangeOfficerId: [],
      rangeOfficerName:[''],
      state:['Tamil Nadu,'],
      addressLine1: [''],
      area: ['' ],
      workLocationPincode: ['' ],
      latitudeLongtitude: [],
      
      isActive: [true],
     
      district: [''],
    });

  }
 

  assignValuesToNurseryDetails(nurseryData: any) {
    if (!nurseryData) {
      console.error('Error: nurseryData is undefined.');
      return;
    }
  
    const latLong = (nurseryData.latitude || '') + ' ' + (nurseryData.longitude || '');
    const name = (nurseryData.firstName || '') + ' ' + (nurseryData.lastName || '');
  
    // Assign values to form controls
    this.nurseryDetailForm.patchValue({
      nurseryId: nurseryData.nurseryId || '',
      nurseryName: nurseryData.nurseryName || '',
      nurseryNameTamil: nurseryData.nurseryNameTamil || '',
      emailId: nurseryData.emailId || '',
      mobileNumber: nurseryData.mobileNumber || '',
      rangeOfficerId: nurseryData.rangeOfficerId || '',
      rangeOfficerName: name,
      addressLine1: nurseryData.addressLine1 || '',
      area: nurseryData.area || '',
      state: 'Tamil Nadu',
      workLocationPincode: nurseryData.workLocationPincode || '',
      latitudeLongtitude: latLong,
      isActive: nurseryData.isActive || false,
      district: nurseryData.district || '',
      owner: nurseryData.owner || '',
    });
  
    console.log("Assigned value to nursery details", this.nurseryDetailForm.value);
  
    this.setBadgeValue(nurseryData.isActive);
  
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
    this.router.navigate(['layout/nurserymanagement']);
    }



  breadCrumbData(event: any) {

    this.router.navigate([event.href]);

  }






}
