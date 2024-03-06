import { HttpClient } from "@angular/common/http";
import { Component, EventEmitter, Output } from "@angular/core";
import { Router } from "@angular/router";
import { ApiService } from "@app/api.service";
import { dataTool } from "echarts";
import {
  FormGroup,
  FormBuilder,
  FormControl,
  Validators,
  AbstractControl,
  ValidatorFn,
} from "@angular/forms";
import { QueryParam1 } from "@app/Interface/query-param";
import { AuthService } from "@app/Services/auth.service";
import { ReactiveFormsModule } from "@angular/forms";
import { FormsModule } from "@angular/forms";
import { AlertService } from "@app/Services/alert.service";

@Component({
  selector: "app-Login",
  templateUrl: "./Login.component.html",
  styleUrls: ["./Login.component.css"],
})
export class LoginComponent {
  @Output() dashBoard = new EventEmitter<boolean>();

  emailaddress: string = "";
  errorMessageLogin: string = "";
  errorMessageForget: string = "";
  emailErrorLogin: string = "";
  passwordErrorLogin: string = "";
  passwordErrorForget: string = "";
  forgotPasswordMode = false;
  required_email: boolean = false;
  showPasswords: boolean = false;
  showPasswordlogin: boolean = false;
  getlogin: any;
  forgotPasswordTemplate: any;
  emailInputBlur: boolean = false;
  confirmPasswordError: string = "";
  showPassword: boolean = false;
  public submitted = false;

  form: FormGroup = new FormGroup({
    username: new FormControl(""),
    password: new FormControl(""),
  });

  form1: FormGroup = new FormGroup({
    username: new FormControl(""),
    newPassword: new FormControl(""),
    confirmPassword: new FormControl(""),
  });

  constructor(
    private router: Router,
    private apiService: ApiService,
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private alertService: AlertService
  ) {
    this.form = this.formBuilder.group({
      username: ["", [Validators.required, Validators.email]],
      password: [
        "",
        [
          Validators.required,
          Validators.minLength(6),
          Validators.maxLength(11),
        ],
      ],
    });
    this.form1 = this.formBuilder.group(
      {
        newPassword: [
          "",
          [
            Validators.required,
            Validators.minLength(6) as any,
            Validators.maxLength(11) as any,
          ],
        ],
        confirmPassword: ["", [Validators.required]],
      },
      { validators: this.passwordsMatchValidator }
    );
  }

  payloads: any = {
    index: 0,
    limit: 10,
    orderByTable: "admins",
    orderByField: "admin_id",
    sort: "asc",
    aggregator: "and",
    filters: [
      {
        tableName: "admins",
        fieldName: "email_id",
        operator: "=",
        fieldValue: "",
      },
      {
        tableName: "admins",
        fieldName: "is_deleted",
        operator: "=",
        fieldValue: false,
      },
    ],
  };

  //  login form
  async onSubmit(data: FormGroup) {
    if (data.valid) {
      const enteredEmail = data.value.username;
      const enteredPassword = data.value.password;
      const payload1 = { emailId: enteredEmail, password: enteredPassword };
      try {
        const response = await this.apiService.getlogin(payload1).toPromise();
        if (response) {
          this.authService.removeUserData();
          this.authService.storeUserData(response);
          this.router.navigate(["/layout/dashboard"]); // Example navigation

          const messageType = "successNew"; // Example message type
          const position = "topCenter"; // Example position
          const message = "Login successful 🎉"; // Dynamic message
          this.alertService.show(messageType, position, message, 5000);
        } else {
          this.errorMessageLogin =
            "Invalid email or password. Please try again.";
        }
      } catch (error: any) {
        console.error("An error occurred while logging in:", error);
        // handle error
        if (error.status === 401) {
          // Unauthorized - Invalid email or password
          this.errorMessageLogin =
            "Invalid email or password. Please try again.";
        } else {
          // Other server errors
          this.emailErrorLogin = "please enter the valid email or password";
        }
      }
    } else {
      console.error("Form is invalid. Please enter valid credentials.");
      this.checkEmailError();
      this.checkPasswordError();
    }
  }

  // forget password form
  async onSubmit1(data1: FormGroup) {
    if (data1.valid) {
      const enteredEmail = this.emailaddress;
      const enterednewPassword = data1.value.newPassword;
      const payload1 = {
        emailId: this.emailaddress,
        password: enterednewPassword,
      };
      try {
        const response = await this.apiService
          .getforgetpassword(payload1)
          .toPromise();
        //when got response
        if (response) {
          this.emailaddress = "";
          // Password reset successful, navigate back to the login page
          this.toggleForgotPasswordMode();
        } else {
          this.errorMessageForget =
            "Invalid email or password. Please try again.";
        }
      } catch (error: any) {
        console.error("An error occurred while resetting password:", error);
        if (error.status === 401) {
          // Unauthorized - Invalid email or password
          this.errorMessageForget =
            "Invalid email or password. Please try again.";
        } else {
          // Other server errors
          this.errorMessageForget = "Please enter a valid email or password";
        }
      }
    } else {
      console.error("Form is invalid. Please enter valid credentials.");
      this.ValidationForNewPassword();
      this.ValidationForConfirmPassword();
    }
  }

  // email check with auto fill email
  async checkEmailValidity(data: FormGroup) {
    const enteredEmail = data.value.username;
    try {
      this.payloads.filters[0].fieldValue = enteredEmail;
      const response = await this.apiService.emailcheck(this.payloads);
      if (response && response.adminsList.length > 0) {
        this.toggleForgotPasswordMode();

        this.emailaddress = enteredEmail;
      } else {
        this.emailErrorLogin = "enter the emailId. Please try again.";
      }
    } catch (error: any) {
      console.error("An error occurred while checking email validity:", error);
      this.emailErrorLogin =
        "An error occurred while checking email validity. Please try again.";
    }
  }

  get f() {
    return this.form.controls;
  }

  //Forgetpassword-newpassword validation
  ValidationForNewPassword() {
    const newPasswordControl = this.form1.get("newPassword");
    if (newPasswordControl?.hasError("required")) {
      this.passwordErrorForget = "Password is required";
    } else if (newPasswordControl?.hasError("minlength")) {
      this.passwordErrorForget = "Password must be at least 6 characters";
    } else if (newPasswordControl?.hasError("maxlength")) {
      this.passwordErrorForget = "Password must not exceed 11 characters";
    } else {
      this.passwordErrorForget = "";
    }
  }

  //Forgetpassword-confirmpassword validation
  ValidationForConfirmPassword() {
    const newPasswordControl = this.form1.get("newPassword");
    const confirmPasswordControl = this.form1.get("confirmPassword");

    if (newPasswordControl && confirmPasswordControl) {
      const newPassword = newPasswordControl.value;
      const confirmPassword = confirmPasswordControl.value;

      if (!confirmPassword) {
        this.confirmPasswordError = "Confirm Password is required";
      } else if (confirmPassword !== newPassword) {
        this.confirmPasswordError = "Passwords do not match";
      } else {
        this.confirmPasswordError = "";
      }
    }
  }

  //Forgetpassword-passwordmatch validation
  passwordsMatchValidator(form1: FormGroup) {
    const newPassword = form1.get("newPassword")?.value;
    const confirmPassword = form1.get("confirmPassword")?.value;
    return newPassword === confirmPassword ? null : { mismatch: true };
  }

  //Forgetpassword-back button function
  back() {
    this.forgotPasswordMode = !this.forgotPasswordMode;
    this.form1.reset();
    this.form.reset();
    this.errorMessageForget = "";
    this.passwordErrorForget = "";
    this.confirmPasswordError = "";
  }



  //Forgetpassword-Eyechange function for newpassword
  onToggleShowPassword() {
    this.showPassword = !this.showPassword;
  }

  //Forgetpassword-Eyechange function for confirmpassword
  onToggleShowPasswords() {
    this.showPasswords = !this.showPasswords;
  }

  //Loginpassword-Eyechange function for password
  onToggleShowPasswordLogin() {
    this.showPasswordlogin = !this.showPasswordlogin;
  }


  //Forgetpassword-emailcheck function for password
  checkEmailError() {
    if (this.errorMessageLogin) {
      // If there's an error message from the server
      this.emailErrorLogin = this.errorMessageLogin;
    } else {
      // Otherwise, check for form validation errors
      const emailControl = this.form.get("username");
      if (emailControl?.hasError("required")) {
        this.emailErrorLogin = "email is required";
      } else if (emailControl?.hasError("email")) {
        this.emailErrorLogin = "Invalid email format";
      } else {
        this.emailErrorLogin = "";
      }
    }
  }

  //Forgetpassword-passwordcheck function for password
  checkPasswordError() {
    const passwordControl = this.form.get("password");
    if (passwordControl?.hasError("required")) {
      this.passwordErrorLogin = "Password is required";
    } else if (passwordControl?.hasError("minlength")) {
      this.passwordErrorLogin = "Password must be at least 6 characters";
    } else if (passwordControl?.hasError("maxlength")) {
      this.passwordErrorLogin = "Password must not exceed 10 characters";
    } else {
      this.passwordErrorLogin = "";
    }
  }


  //Forgetpassword/Login - reset value function
  toggleForgotPasswordMode(): void {
    this.forgotPasswordMode = !this.forgotPasswordMode;
    // Reset forms when switching between screens
    if (this.forgotPasswordMode) {
      this.form.reset();
      this.errorMessageLogin = ""; // Clear login error message
      this.emailErrorLogin = ""; // Clear email error message
      this.passwordErrorLogin = ""; //  clear password error message
    } else if ((this.forgotPasswordMode = false)) {
      this.form1.reset();
      this.errorMessageForget = ""; // Clear forgot password error message
      this.passwordErrorForget = ""; // Clear forgot password password error message
      this.confirmPasswordError = ""; //  clear forget confirmpassword error message
    } else {
      this.form.reset();
      this.form1.reset();
    }
  }
}
