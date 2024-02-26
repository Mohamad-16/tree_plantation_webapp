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


  passwordForm!: FormGroup;
  profileForm!: FormGroup;
  breadCrumbList = [
    {
      name: "Home",
      href: 'layout/dashboard',
      current: false
    },
    {
      name: "View profile",
      href: 'layout/Profile',
      current: true
    },

  ];

  isIconOpen: boolean = false;
  icon: string = 'i-[hm--eyeoff]';
  isChangepwdClick: boolean = false;
  inputtype: string = 'password';


  // profile image change 
  allowedTypes: any = ['image/png', 'image/jpeg'];
  isEditSenario: boolean = false;
  roleList: any[] = [
    {
      roleId: 3,
      role: "Super Admin"
    },
    {
      roleId: 2,
      role: "DFO"
    }
  ];


  constructor(private apiService: ApiService, private router: Router, private fb: FormBuilder, private commonService: CommonService, private validService: ValidateService, private authservice: AuthService, private timeFormat: TimeFormatService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.initPasswordForm();
    this.initProfileForm();
    this.fillProfileForm()
  }

  async fillProfileForm() {
    const adminId = this.authservice.getUserData().adminsDetail.adminId
    const response = await this.apiService.getDFODetails(adminId)
    if (response) {
      const detail = response.adminsDetail
      this.assignValuesToProfileForm(detail)
    }
  }


  initProfileForm() {

    const adminId = this.authservice.getUserData().adminsDetail.adminId
    // date with time : 2024-02-20 17:37:40  
    const currentDate = this.commonService.getCurrentDateTime(1)




    this.profileForm = this.fb.group({
      roleId: [null, Validators.required],
      profileImage: [],

      firstName: ['', Validators.required],
      lastName: [''],
      mobileNumber: ['', [Validators.required, this.validService.indianMobileValidator()]],
      emailId: ['', [Validators.email, Validators.required]],
      department: ['Tamil Nadu Forest Department'],
      // workLocationDistrict: ['', Validators.required],
      // workLocationPincode: ['', [Validators.required, this.validService.pincodeValidator()]],
      // workLocationAddress: [''],
      dateOfBirth: ['', Validators.required],
      departmentId: [''],
      updated_on: [currentDate],
      isActive: [false],
      updated_by: [adminId],
      role: [''],


    });

    // Set initial value for the password control
    this.passwordForm.patchValue({
      password: '***********'
    });
  }


  assignValuesToProfileForm(profileData: any) {

    if (!profileData) {
      console.error('Error: profileData is undefined.');
      return;
    }

    const baseUrl = this.apiService.getApiUrl()
    const adminId = this.authservice.getUserData().adminsDetail.adminId;
    const currentDate = this.commonService.getCurrentDateTime(1);

    const dateOfBirth = profileData.dateOfBirth ? this.timeFormat.formatDate(profileData.dateOfBirth) : ''
    const profileImageUrl = profileData.profileImage ? baseUrl + profileData.profileImage : 'assets/profile.png'; // Concatenate with baseUrl if necessary

    const id = profileData.roleId;
    // const id = 2


    // Assign values to form controls
    this.profileForm.setValue({



      roleId: id,
      role: profileData.roleId == 2 ? 'DFO' : 'Super Admin',
      firstName: profileData.firstName,
      lastName: profileData.lastName || '',
      mobileNumber: profileData.mobileNumber,
      emailId: profileData.emailId,
      department: profileData.department || 'Tamil Nadu Forest Department',
      departmentId: profileData.departmentId || "",


      // workLocationDistrict: profileData.workLocationDistrict,
      // workLocationAddress: profileData.workLocationAddress || '',
      // workLocationPincode: profileData.workLocationPincode,

      isActive: profileData.isActive,
      profileImage: profileImageUrl,
      dateOfBirth: dateOfBirth,
      updated_on: currentDate,
      updated_by: adminId,

    });

    console.log("Assigned value", this.profileForm.value)

    this.cdr.detectChanges();

  }


  initPasswordForm() {
    this.passwordForm = this.fb.group({
      password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(11)]]
    });

    // Set initial value for the password control
    this.passwordForm.patchValue({
      password: '***********'
    });
  }

  // Function to check if a control has errors
  profileControlHasErrors(controlName: string): boolean {
    const control = this.profileForm.get(controlName);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  // Function to get error message for a specific control
  getErrorMessageForProfileControl(controlName: string): string {
    const control = this.profileForm.get(controlName);
    if (!control || !control.errors) {
      return '';
    }

    const errors: ValidationErrors = control.errors;

    if (errors["required"]) {
      return 'This field is required.';
    }

    if (errors["email"]) {
      return 'Invalid email format.';
    }

    if (errors["minlength"]) {
      return `Value must be at least ${errors["minlength"].requiredLength} characters long.`;
    }

    if (errors["maxlength"]) {
      return `Value cannot exceed ${errors["maxlength"].requiredLength} characters.`;
    }

    if (errors["pattern"]) {
      return 'Invalid format.';
    }

    if (errors["indianMobile"]) {
      return 'Invalid mobile number or Enter 10 digit.';
    }

    return '';
  }


  controlHasErrors(controlName: string): boolean {
    const control = this.passwordForm.get(controlName);
    return !!control && control.invalid && (control.touched || control.dirty);
  }

  getErrorMessageForControl(controlName: string): string {
    const control = this.passwordForm.get(controlName);
    if (!control || !control.errors) {
      return '';
    }

    const errors = control.errors;

    if (errors["required"]) {
      return 'This field is required.';
    }

    if (errors["minlength"]) {
      return `Value must be at least ${errors["minlength"].requiredLength} characters long.`;
    }

    if (errors["maxlength"]) {
      return `Value cannot exceed ${errors["maxlength"].requiredLength} characters.`;
    }

    return '';
  }

  breadCrumbData(event: any) {

    this.router.navigate([event.href]);

  }



  handleError(event: any) {
  }

  async handleUpload(event: any) {
    console.log("FIle", event);
    const baseUrl = this.apiService.getApiUrl()
    const response = await this.apiService.uploadImage(event[0])
    if (response) {
      this.profileForm.patchValue({
        profileImage: baseUrl + response['fileName']
      });
    }
  }

  async editOnClick(event: any) {


    this.isEditSenario = true;





  }
  ViewDetailsClick(event: any) { }
  settingsClick(event: any) { }
  profileImageClick(event: any) { }

  firstNameChange(event: any) { }
  lastNameChange(event: any) { }
  dobChange(event: any) { }
  mobileChange(event: any) { }
  emailChange(event: any) { }
  passwordChange(event: any) {
  }
  changePasswordClick(event: any) { }
  organisationChange(event: any) { }
  userIdChange(event: any) { }
  roleChange(event: any) { }

  cancelOnClick(event: any) {
    // this.router.navigate(['/dashboard']);
    this.isEditSenario = false
    this.fillProfileForm()
  }

  async updateOnClick(event: any) {
    try {
      this.profileForm.markAllAsTouched();
      const userData = this.authservice.getUserData();
      const adminId = userData.adminsDetail.adminId;
      const roleId = userData.adminsDetail.roleId;
      console.log("Form data", this.profileForm.value);
  
      if (this.profileForm.valid) {
        console.log("Profile data", this.profileForm.value,roleId);
        
        let response;
  
        if (roleId == 3) {
          console.log("roe");
          
          response = await this.apiService.updateSuperAdmin(this.profileForm.value, adminId);
          console.log('res',response);
          
        } else {
          response = await this.apiService.editDFO(this.profileForm.value, adminId);
        }
  
        if (response && response['error'] === false) {
          this.isEditSenario = false;
        }
      }
    } catch (error) {
      // Handle errors here
      console.error("An error occurred:", error);
    }
  }
  

  PasswordIconClick(event: any) {
    if (this.isChangepwdClick) {
      this.isIconOpen = !this.isIconOpen;
      this.icon = this.isIconOpen ? 'i-[hm--eye]' : 'i-[hm--eyeoff]';
      this.inputtype = this.isIconOpen ? 'text' : 'password';
    }
  }

  savePswdOnClick(event: any) {
    // Mark the password control as touched
    this.passwordForm.get('password')?.markAsTouched();

    // Check if the form is valid
    if (this.passwordForm.valid) {
      console.log("Change password saved.");
      this.isChangepwdClick = false
    }
  }


  changePswdOnClick(event: any) {
    this.isChangepwdClick = !this.isChangepwdClick;
    if (this.isChangepwdClick) {
      this.passwordForm.get('password')?.setValue('')
    }
  }
}
