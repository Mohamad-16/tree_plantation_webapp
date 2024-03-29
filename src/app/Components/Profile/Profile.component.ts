import { ChangeDetectorRef, Component, OnInit } from "@angular/core";
import { Router } from "@angular/router";
import {
  FormBuilder,
  FormGroup,
  ValidationErrors,
  Validators,
} from "@angular/forms";
import { CommonService } from "@app/Services/Common/common.service";
import { ValidateService } from "@app/Services/Common/validate.service";
import { AuthService } from "@app/Services/Common/auth.service";
import { ApiService } from "@app/api.service";
import { HmTextarea } from "@app/shared/HmTextarea/HmTextarea";
import { environment } from "environments/environment";
import { AlertService } from "@app/Services/Common/alert.service";
import { TimeFormatService } from "@app/Services/Common/time-formate.service";
import { ProfileService } from "@app/Services/Profile/profile.service";
import { addDFO } from "@app/Interface/Dfo/addDFO";
import CryptoJS from "crypto-js";
@Component({
  selector: "editprofile-component, EditprofileComponent",
  templateUrl: "./Profile.component.html",
  styleUrls: ["./Profile.component.css"],
})
export class ProfileComponent implements OnInit {
  roleId!: number;
  adminId!: number;
  private readonly encryptionKey = environment.securityKey;
  passwordForm!: FormGroup;
  profileForm!: FormGroup;
  breadCrumbList = [
    {
      name: "Home",
      href: "layout/dashboard",
      current: false,
    },
    {
      name: "View profile",
      href: "layout/profile",
      current: true,
    },
  ];

  isIconOpen: boolean = false;
  icon: string = "i-[hm--eyeoff]";
  isChangepwdClick: boolean = false;
  inputtype: string = "password";

  // profile image change
  allowedTypes: any = ["image/png", "image/jpeg"];
  isEditSenario: boolean = false;
  roleList: any[] = [
    {
      roleId: 3,
      role: "Super Admin",
    },
    {
      roleId: 1,
      role: "DFO",
    },
  ];
  loading: boolean = false;
  httpClient: any;

  constructor(
    private profileService: ProfileService,
    private alertService: AlertService,
    private authService: AuthService,
    private apiService: ApiService,
    private router: Router,
    private fb: FormBuilder,
    private commonService: CommonService,
    private validatorService: ValidateService,
    private authservice: AuthService,
    private timeFormat: TimeFormatService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.initAdminDetails();
    this.initPasswordForm();
    this.initProfileForm();
    this.fillProfileForm();

    const encryptedTitle = sessionStorage.getItem('activeMenu');
    let decryptedTitle = '';
  
    if (encryptedTitle) {
      const bytes = CryptoJS.AES.decrypt(encryptedTitle, 'secret passphrase');
      decryptedTitle = bytes.toString(CryptoJS.enc.Utf8);
    }
  }

  initAdminDetails() {
    this.adminId = this.authservice.getAdminId()
    this.roleId = this.authservice.getAdminRoleID();
    if (this.roleId === 3 || this.roleId === 2) {
      this.roleList = this.roleList.filter(data => data.roleId === this.roleId);
    }    
  }

  fillProfileForm() {
     
    this.profileService.getDFODetails(this.adminId).subscribe((data: any) => {
      this.authService.notifyDataUpdated();
      const detail = data.adminsDetail;
      this.assignValuesToProfileForm(detail);
    });
  }

  initProfileForm() {

    const currentDate = this.commonService.getCurrentDateTime(1);

    this.profileForm = this.fb.group({
      roleId: [this.roleId, Validators.required],
      photo: ['assets/ProfileImage.jpg'],
      adminId: [null],
      firstName: ["", Validators.compose([Validators.required]), this.validatorService.noWhitespaceValidator()],
      lastName: [""],
      mobileNumber: [
        "",
        [Validators.required, this.validatorService.indianMobileValidator()],
      ],
      emailId: ["", [Validators.email, Validators.required]],
      department: ["Tamil Nadu Forest Department"],
      workLocationDistrict: [""],
      workLocationCircle: [""],
      workLocationAddress: [{ value: "", disabled: true }, Validators.required],
      departmentId: [""],
      updated_on: [currentDate],
      isActive: [false],
      updated_by: [this.adminId],
      role: [""],
    });

    // Set initial value for the password control
    this.passwordForm.patchValue({
      password: "***********",
    });
  }

 
assignValuesToProfileForm(profileData: any) {
  if (!profileData) {
    console.error("Error: profileData is undefined.");
    return;
  }

  const imageUrl = environment.imageApiUrl;
  const currentDate = this.commonService.getCurrentDateTime(1);

  const photoUrl = profileData && profileData.photo ? imageUrl + profileData.photo : "assets/ProfileImage.jpg";

  const img = new Image();
  img.onload = () => this.handleImage(photoUrl, profileData, currentDate);
  img.onerror = () => this.handleImage("assets/ProfileImage.jpg", profileData, currentDate);
  img.src = photoUrl;
}

private handleImage(photoUrl: string, profileData: any, currentDate: string) {
  this.profileForm.setValue({
    adminId: profileData.adminId,
    roleId: this.roleId,
    role: profileData.roleId == 1 ? "DFO" : "Super Admin",
    firstName: profileData.firstName,
    lastName: profileData.lastName || "",
    mobileNumber: profileData.mobileNumber,
    emailId: profileData.emailId,
    department: profileData.department || "Tamil Nadu Forest Department",
    departmentId: profileData.departmentId ? profileData.departmentId : this.roleId === 3 ? 'SA-0001': '-' ,
    workLocationDistrict: profileData.workLocationDistrict,
    workLocationAddress: profileData.workLocationAddress || "",
    workLocationCircle: profileData.workLocationCircle,
    isActive: profileData.isActive,
    photo: photoUrl,
    updated_on: currentDate,
    updated_by: this.adminId,
  });
  this.cdr.detectChanges();
}


  initPasswordForm() {
    this.passwordForm = this.fb.group({
      password: [
        "",
        [
          Validators.minLength(8),
          
         this.validatorService.passwordValidator()
        ],
      ],
    });
    this.setPassword();
  }

  setPassword() {
    // Set initial value for the password control
    this.passwordForm.patchValue({
      password: "***********",
    });
  }

  controlHasErrors(controlName: string): boolean {
    const control = this.passwordForm.get(controlName);
    return !!control && control.invalid && (control.touched || control.dirty);
  }
  // Function to check if a control has errors
  profileControlHasErrors(controlName: string): boolean {
   
    const control = this.profileForm.get(controlName);
    return !!control && control.invalid && (control.touched && control.dirty);
  }

  // Function to get error message for a specific control
  getErrorMessageForProfileControl(controlName: string): string {
    return this.validatorService.getErrorMessageForControl(controlName,this.profileForm)
    
  }
 
  getErrorMessageForControl(controlName: string): string {
    return this.validatorService.getErrorMessageForControl(controlName,this.passwordForm)
  }

  breadCrumbData(event: any) {
     // Retrieve the encrypted data from sessionStorage
     const encryptedData = sessionStorage.getItem("currentMenu");
      const temp = {
        "name": "Dashboard",
        "icon": "i-[hm--grid01]",
        "expanded": false,
        "routerLink": "/layout/dashboard",
        "children": []
      };
     // Check if encryptedData is not null
     if (encryptedData) {
       // Decrypt the encrypted data using the same encryption key
       const decryptedBytes = CryptoJS.AES.decrypt(encryptedData, this.encryptionKey);
 
       // Convert the decrypted bytes to a readable string
       const decryptedTitle = decryptedBytes.toString(CryptoJS.enc.Utf8);
 
       // Parse the decrypted JSON string to get the original event object
       event = JSON.parse(decryptedTitle);
       
       // Now you have the original event object
       this.router.navigate([event.routerLink]);
       this.apiService.setCurrentTitle(event.name);
     } else {
      this.router.navigate([temp.routerLink]);
      this.apiService.setCurrentTitle(temp.name);
     }
  }
 

  async handleUpload(event: any) {
    if (event) {
      this.profileForm.patchValue({
        photo: environment.imageApiUrl + event[0].fileName,
      });
    }
  }

  async editOnClick(event: any) {
    this.isEditSenario = true;
  }
 

  cancelOnClick(event: any) {
    this.isEditSenario = false;
    this.fillProfileForm();
    this.isChangepwdClick = false;
    this.setPassword();
    this.profileForm.reset();
    this.passwordForm.reset();
    this.fillProfileForm();
    this.isChangepwdClick = false;
    this.setPassword();
  }


  editDFO(payload: addDFO, id: number) {
    this.loading = true;
    this.profileService.updateDFO(payload, id).subscribe(
      (response: any) => {
        this.loading = false;

        if (response && response["error"] === false) {
          this.alertService.show(
            "successNew",
            "topCenter",
            "Profile updated successfully",
            3000
          );
          this.isEditSenario = false;
          this.fillProfileForm();
          this.isChangepwdClick = false;
          this.setPassword();
        } else if (response && response["error"] === true) {
          this.alertService.show(
            "dangerNew",
            "topCenter",
            "Failed to updated Profile. Try again.",
            3000
          );
        }

      },
      (error: any) => {
        this.loading = false;
        console.error("Error updated DFO:", error);

        this.alertService.show(
          "dangerNew",
          "topCenter",
          "Failed to updated DFO. Try again.",
          3000
        );
      }
    );
  }

  editSuperAdmin(payload: addDFO, id: number) {
    this.loading = true;
    this.profileService.updateSuperAdmin(payload, id).subscribe(
      (response: any) => {
        this.loading = false;

        if (response && response["error"] === false) {
          this.alertService.show(
            "successNew",
            "topCenter",
            "Profile updated successfully",
            3000
          );
          this.isEditSenario = false;
          this.fillProfileForm();
          this.isChangepwdClick = false;
          this.setPassword();
        } else if (response && response["error"] === true) {
          this.alertService.show(
            "dangerNew",
            "topCenter",
            "Failed to updated Profile. Try again.",
            3000
          );
        }

      },
      (error: any) => {
        this.loading = false;
        console.error("Error updated DFO:", error);

        this.alertService.show(
          "dangerNew",
          "topCenter",
          "Failed to updated DFO. Try again.",
          3000
        );
      }
    );
  }


  async updateOnClick(event: any) {
    this.profileForm.markAllAsTouched();

    if (this.profileForm.valid) {
      const imageUrl = environment.imageApiUrl;
      let editPayload = this.profileForm.value;
      editPayload.photo = this.commonService.removePrefix(editPayload.photo, imageUrl);
      delete editPayload.role;
      if (this.roleId == 3) {
        this.editSuperAdmin(editPayload, this.adminId);
      } else if(this.roleId == 1) {
        this.editDFO(editPayload, this.adminId);
      }
    }
  }

  PasswordIconClick(event: any) {
    if (this.isChangepwdClick) {
      this.isIconOpen = !this.isIconOpen;
      this.icon = this.isIconOpen ? "i-[hm--eye]" : "i-[hm--eyeoff]";
      this.inputtype = this.isIconOpen ? "text" : "password";
    }
  }

   savePswdOnClick(event: any) {
    try {
      this.passwordForm.get("password")?.markAsTouched();

      if (this.passwordForm.valid) {
        this.profileService
          .changePassword(this.passwordForm.value, this.adminId)
          .subscribe(
            (response: any) => {
              this.loading = false;

              if (response && response["error"] === false) {
                this.alertService.show(
                  "successNew",
                  "topCenter",
                  "Password updated successfully",
                  3000
                );
                // this.isEditSenario = false;
                this.fillProfileForm();
                this.isChangepwdClick = false;
                this.setPassword();
                this.passwordForm.reset();
              } else if (response && response["error"] === true) {
                this.alertService.show(
                  "dangerNew",
                  "topCenter",
                  "Failed to updated Password. Try again.",
                  3000
                );
              }

            },
            (error: any) => {
              this.loading = false;
              console.error("Error updated DFO:", error);

              this.alertService.show(
                "dangerNew",
                "topCenter",
                "Failed to updated Password. Try again.",
                3000
              );
            }
          );
      }
    } catch (error) {
      // Handle errors here
      console.error("An error occurred:", error);
    }
  }

  changePswdOnClick(event: any) {
    this.isChangepwdClick = !this.isChangepwdClick;
    if (this.isChangepwdClick) {
      this.passwordForm.get("password")?.setValue("");
    }
  }
}
