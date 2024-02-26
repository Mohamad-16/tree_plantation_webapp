import { ChangeDetectorRef, Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { FormBuilder, FormGroup, ValidationErrors, Validators } from "@angular/forms";
import { CommonService } from "@app/Services/common.service";
import { ValidateService } from "@app/Services/validate.service";
import { AuthService } from "@app/Services/auth.service";
import { TimeFormatService } from "@app/Services/time-formate.service";
import { ApiService } from "@app/api.service";

@Component({
  selector: "schemesDetail-component, SchemesDetailComponent",
  templateUrl: './SchemesDetail.component.html',
  styleUrls: ['./SchemesDetail.component.css']
})
export class SchemesDetailComponent implements OnInit {

  badgeVarient: string = 'danger'

  // title style

  headerFontSize: string = 'sm'
  headerFontWeight: string = '600'
  headerTextColor: string = 'text-gray-500'

  // field style

  labelHeaderColor: string = 'text-gray-700'
  labelHeaderFontSize: string = 'sm'
  labelHeaderFontWeight: string = '600'
  labelTextColor: string = ''
  labelTextFontSize: string = 'sm'
  labelTextFontWeight: string = '600'
  labeGap: string = 'gap-[5px]'




  schemesDetailForm!: FormGroup

  breadCrumbList = [
    {
      name: "All Schemes",
      href: 'layout/dashboard',
      current: false
    },
    {
      name: "View Details",
      href: 'layout/schemesDetail',
      current: true
    },

  ];




  constructor(private apiService: ApiService, private router: Router, private fb: FormBuilder, private commonService: CommonService, private validService: ValidateService, private authservice: AuthService, private timeFormat: TimeFormatService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {

  }



  initProfileForm() {



    this.schemesDetailForm = this.fb.group({



    });


  }


  assignValuesToProfileForm(schemeData: any) {

    if (!schemeData) {
      console.error('Error: profileData is undefined.');
      return;
    }

    const baseUrl = this.apiService.getApiUrl()
    const adminId = this.authservice.getUserData().adminsDetail.adminId;
    const currentDate = this.commonService.getCurrentDateTime(1);




    // Assign values to form controls
    this.schemesDetailForm.setValue({






    });

    console.log("Assigned value", this.schemesDetailForm.value)

    this.cdr.detectChanges();

  }









  breadCrumbData(event: any) {

    this.router.navigate([event.href]);

  }






}
