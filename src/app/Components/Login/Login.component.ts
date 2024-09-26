import { Component, EventEmitter, OnInit, Output } from "@angular/core";
import { FormBuilder, FormControl, FormGroup, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import { AlertService } from "@app/Services/Common/alert.service";
import { AuthService } from "@app/Services/Common/auth.service";
import { ApiService } from "@app/api.service";
import * as CryptoJS from 'crypto-js'; // Import CryptoJS
import { environment } from 'environments/environment';


@Component({
  selector: "app-Login",
  templateUrl: "./Login.component.html",
  styleUrls: ["./Login.component.css"],
})
export class LoginComponent implements OnInit{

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
          Validators.minLength(8),
        ],
      ],
    });
    this.form1 = this.formBuilder.group(
      {
        newPassword: [
          "",
          [
            Validators.required,
            Validators.minLength(8) as any,
            Validators.pattern(/^(?=.*[A-Z])(?=.*[!@#$%^&*])(?=.*[0-9]).{8,}$/),
          ],
        ],
        confirmPassword: ["", [Validators.required]],
      },
      { validators: this.passwordsMatchValidator }
    );
  }
  ngOnInit() {
    this.checkLockoutStatus(); // Check lockout status on initialization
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
  
  checkLockoutStatus() {
    const lockoutData = localStorage.getItem('lockoutData');
    if (lockoutData) {
      const { isLocked, remainingTime } = JSON.parse(lockoutData);
      this.isLocked = isLocked;
      this.remainingTime = remainingTime;

      if (this.isLocked) {
        this.startLockoutTimer(); // Start the timer if locked
      }
    }
  }

  startLockoutTimer() {
    this.lockoutTimer = setInterval(() => {
      this.remainingTime--;
      if (this.remainingTime <= 0) {
        clearInterval(this.lockoutTimer);
        this.isLocked = false; // Unlock after specified time
        this.loginAttempts = 0; // Reset attempts
        this.errorMessageLogin = ""; // Clear the error message
        localStorage.removeItem('lockoutData'); // Clear lockout data from local storage
      }
      // Update lockout data in local storage
      localStorage.setItem('lockoutData', JSON.stringify({ isLocked: this.isLocked, remainingTime: this.remainingTime }));
    }, 1000);
  }

  //  login form 
  public loginAttempts: number = 0; // Track login attempts
  public maxAttempts: number = 4; // Maximum allowed attempts
  public isLocked: boolean = false; // Lock status
  public lockoutTimer: any; // Timer reference
  public remainingTime: number = 0; // Remaining time for lockout display
  async onSubmit(data: FormGroup) {
    if (this.isLocked) {
      this.errorMessageLogin;
      return; // Prevent further attempts if locked
    }

    if (data.valid) {
      const enteredEmail = data.value.username;
      const enteredPassword = data.value.password;

      // Encrypt the password
      const encryptedPassword = CryptoJS.AES.encrypt(enteredPassword, environment.securityKey).toString(); // New logic
      const payload1 = { emailId: enteredEmail, password: encryptedPassword }; // Use encrypted password

      try {
        const response = await this.apiService.getlogin(payload1).toPromise();

        // Handle successful login response
        this.authService.removeToken();
        this.authService.removeUserData();
        this.authService.storeUserData(response.adminsDetail);
        this.authService.storeToken(response.token);

        this.router.navigate(["/layout/dashboard"]); // Example navigation

        const messageType = "successNew"; // Example message type
        const position = "topCenter"; // Example position
        const message = "Login successful"; // Dynamic message
        this.alertService.show(messageType, position, message, 5000);
      } catch (error: any) {
        if (error.error.statusCode === 429) {
          // Handle the 429 error response
          this.errorMessageLogin = error.error.message; // Get the error message from the response
          this.remainingTime = Math.floor(error.error.reset / 1000); // Convert reset time from milliseconds to seconds
          this.isLocked = true; // Lock the account
          this.startLockoutTimer(); // Start the lockout timer
          localStorage.setItem('lockoutData', JSON.stringify({ isLocked: this.isLocked, remainingTime: this.remainingTime })); // Store lockout data
        } else {
          
          this.errorMessageLogin = error.error.message;
        }
      }
    } else {
      console.error("Form is invalid. Please enter valid credentials.");
      this.checkEmailError();
      this.checkPasswordError();
    }
  }
 
  ngOnDestroy() {
    if (this.lockoutTimer) {
      clearInterval(this.lockoutTimer); // Clear timer on component destroy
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
          this.passwordErrorLogin = "try again";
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
      this.form1.reset();
      const response = await this.apiService.emailcheck(this.payloads);
      if (response && response.adminsList.length > 0) {
        this.toggleForgotPasswordMode();

        this.emailaddress = enteredEmail;
      } else {
        this.emailErrorLogin = "Enter the EmailId. Please try again.";
      }
    } catch (error: any) {
      console.error("An error occurred while checking email validity:", error);
      this.emailErrorLogin =
        "An error occurred while checking email validity. Please try again.";
    }
  }


  //Forgetpassword-newpassword validation
  ValidationForNewPassword() {
    const newPasswordControl = this.form1.get("newPassword");
    if (newPasswordControl?.hasError("required")) {
      this.passwordErrorForget = "Password is required";
    } else if (newPasswordControl?.hasError("minlength")) {
      this.passwordErrorForget = "Password must be at least 8 characters";
    } else if(newPasswordControl?.hasError("pattern")){
      this.passwordErrorForget = "Password must contain at least one uppercase letter, one special character, and one number";
    }
    else {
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
      const emailControl = this.form.get("username");
      if (emailControl?.hasError("required")) {
        this.emailErrorLogin = "Email is required";
      } else if (emailControl?.hasError("email")) {
        this.emailErrorLogin = "Invalid Email format";
      } else {
        this.emailErrorLogin = "";
      }
  }

  //Forgetpassword-passwordcheck function for password
  checkPasswordError() {
    const passwordControl = this.form.get("password");
    if (passwordControl?.hasError("required")) {
      this.passwordErrorLogin = "Password is required";
    } else if (passwordControl?.hasError("minlength")) {
      this.passwordErrorLogin = "Password must be at least 8 characters";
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
