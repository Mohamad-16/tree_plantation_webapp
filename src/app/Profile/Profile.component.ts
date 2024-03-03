import { ChangeDetectorRef, Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import { FormBuilder, FormGroup, ValidationErrors, Validators } from "@angular/forms";
import { CommonService } from "@app/Services/common.service";
import { ValidateService } from "@app/Services/validate.service";
import { AuthService } from "@app/Services/auth.service";
import { TimeFormatService } from "@app/Services/time-formate.service";
import { ApiService } from "@app/api.service";
import { HmTextarea } from "@app/shared/HmTextarea/HmTextarea";

@Component({
  selector: "editprofile-component, EditprofileComponent",
  templateUrl: './Profile.component.html',
  styleUrls: ['./Profile.component.css'],

})
export class ProfileComponent implements OnInit {

  roleId!: number
  adminId!: number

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
      href: 'layout/profile',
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


  constructor(private apiService: ApiService,  private authService: AuthService,private router: Router, private fb: FormBuilder, private commonService: CommonService, private validService: ValidateService, private authservice: AuthService, private timeFormat: TimeFormatService, private cdr: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.initAdminDetails()
    this.initPasswordForm();
    this.initProfileForm();
    this.fillProfileForm()

  }


  initAdminDetails() {
    const userData = this.authservice.getUserData();
    this.adminId = userData.adminsDetail.adminId;
    this.roleId = userData.adminsDetail.roleId;
  }

  async fillProfileForm() {
    const adminId = this.authservice.getUserData().adminsDetail.adminId
    const response = await this.apiService.getDFODetails(adminId)
    if (response) {
      this.authService.storeUserData(response)
      const detail = response.adminsDetail
      this.assignValuesToProfileForm(detail)
    }
  }


  initProfileForm() {

    // date with time : 2024-02-20 17:37:40  
    const currentDate = this.commonService.getCurrentDateTime(1)




    this.profileForm = this.fb.group({

      roleId: [this.roleId, Validators.required],
      photo: [],
      adminId: [null],
      firstName: ['', Validators.required],
      lastName: [''],
      mobileNumber: ['', [Validators.required, this.validService.indianMobileValidator()]],
      emailId: ['', [Validators.email, Validators.required]],
      department: ['Tamil Nadu Forest Department'],
      workLocationDistrict: ['',],
      workLocationPincode: [''],
      workLocationAddress: [''],
      departmentId: [''],
      updated_on: [currentDate],
      isActive: [false],
      updated_by: [this.adminId],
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
    const currentDate = this.commonService.getCurrentDateTime(1);

    const dateOfBirth = profileData.dateOfBirth ? this.timeFormat.formatDate(profileData.dateOfBirth) : ''
    const profileImageUrl = profileData.photo ? baseUrl + profileData.photo : 'assets/profile.png'; // Concatenate with baseUrl if necessary


    // const id = 2


    // Assign values to form controls
    this.profileForm.setValue({


      adminId: profileData.adminId,
      roleId: this.roleId,
      role: profileData.roleId == 2 ? 'DFO' : 'Super Admin',
      firstName: profileData.firstName,
      lastName: profileData.lastName || '',
      mobileNumber: profileData.mobileNumber,
      emailId: profileData.emailId,
      department: profileData.department || 'Tamil Nadu Forest Department',
      departmentId: profileData.departmentId || "",


      workLocationDistrict: profileData.workLocationDistrict,
      workLocationAddress: profileData.workLocationAddress || '',
      workLocationPincode: profileData.workLocationPincode,

      isActive: profileData.isActive,
      photo: profileImageUrl,
      updated_on: currentDate,
      updated_by: this.adminId,

    });

    console.log("Assigned value", this.profileForm.value, profileData)

    this.cdr.detectChanges();

  }


  initPasswordForm() {
    this.passwordForm = this.fb.group({
      password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(11)]]
    });
    this.setPassword()

  }

  setPassword() {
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
        photo: baseUrl + response['fileName']
      });

      console.log("profile image", this.profileForm.value);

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
    this.isChangepwdClick = false
    this.setPassword()


  }

  async updateOnClick(event: any) {
    try {
      this.profileForm.markAllAsTouched();
      console.log("Form data111", this.profileForm.value);

      if (this.profileForm.valid) {
        const image = this.profileForm.value.photo
        const baseUrl = this.apiService.getApiUrl()

        const imageConverted = this.commonService.removePrefix(image, baseUrl)

        this.profileForm.get('photo')?.setValue(imageConverted)
        const editPayload = this.profileForm.value
        delete editPayload.role

        let response;

        if (this.roleId == 3) {
          console.log("editpa", editPayload)
          response = await this.apiService.updateSuperAdmin(editPayload, this.adminId);
        } else {
          response = await this.apiService.editDFO(this.profileForm.value, this.adminId);
        }

        if (response && response['error'] === false) {
          this.isEditSenario = false;
          this.fillProfileForm()
          this.isChangepwdClick = false
          this.setPassword()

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

  async savePswdOnClick(event: any) {
    try {
      this.passwordForm.get('password')?.markAsTouched();

      if (this.passwordForm.valid) {
        console.log("Change password saved.");

        const response = await this.apiService.changePassword(this.passwordForm.value, this.adminId);
        if (response && response['error'] === false) {
          this.isChangepwdClick = false;
          this.setPassword()


          return;
        }
      }
    } catch (error) {
      // Handle errors here
      console.error("An error occurred:", error);
    }
  }



  changePswdOnClick(event: any) {
    this.isChangepwdClick = !this.isChangepwdClick;
    if (this.isChangepwdClick) {
      this.passwordForm.get('password')?.setValue('')
    }
  }
}
