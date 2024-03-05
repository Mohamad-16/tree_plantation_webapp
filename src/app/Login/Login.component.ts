import { HttpClient } from '@angular/common/http';
import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '@app/api.service';
import { dataTool } from 'echarts';
import { FormGroup, FormBuilder, FormControl, Validators, AbstractControl, ValidatorFn } from '@angular/forms';
import { QueryParam1 } from '@app/Interface/query-param';
import { AuthService } from '@app/Services/auth.service';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { AlertService } from '@app/Services/alert.service';


@Component({
  selector: 'app-Login',
  templateUrl: './Login.component.html',
  styleUrls: ['./Login.component.css']
})
export class LoginComponent {
  emailaddress:string='';

  checkBox(data: any) {
    this.rememberMe = !this.rememberMe;
  }
  payloads:any={
      "index": 0,
      "limit": 10,
      "orderByTable": "admins",
      "orderByField": "admin_id",
      "sort": "asc",
      "aggregator": "and",
      "filters": [
          {
              "tableName": "admins",
              "fieldName": "email_id",
              "operator": "=",
              "fieldValue": ""
          },
          {
              "tableName": "admins",
              "fieldName": "is_deleted",
              "operator": "=",
              "fieldValue": false
          }
      ]
  
  }

  emailInputBlur: boolean = false;
  confirmPasswordError: string = '';
  rememberMe: boolean = false;
  showPassword: boolean = false;
  ValidationForNewPassword() {
    const newPasswordControl = this.form1.get('newPassword');
    if (newPasswordControl?.hasError('required')) {
      this.passwordError = 'Password is required';
    } else if (newPasswordControl?.hasError('minlength')) {
      this.passwordError = 'Password must be at least 6 characters';
    } else if (newPasswordControl?.hasError('maxlength')) {
      this.passwordError = 'Password must not exceed 11 characters';
    } else {
      this.passwordError = '';
    }
  }
  ValidationForConfirmPassword() {
    const newPasswordControl = this.form1.get('newPassword');
    const confirmPasswordControl = this.form1.get('confirmPassword');

    if (newPasswordControl && confirmPasswordControl) {
      const newPassword = newPasswordControl.value;
      const confirmPassword = confirmPasswordControl.value;

      if (!confirmPassword) {
        this.confirmPasswordError = 'Confirm Password is required';
      } else if (confirmPassword !== newPassword) {
        this.confirmPasswordError = 'Passwords do not match';
      } else {
        this.confirmPasswordError = '';
      }
    }
  }




  passwordsMatchValidator(form1: FormGroup) {
    const newPassword = form1.get('newPassword')?.value;
    const confirmPassword = form1.get('confirmPassword')?.value;
    return newPassword === confirmPassword ? null : { mismatch: true };
  }


  emailError: string = ""
  passwordError: string = ""



  @Output() dashBoard = new EventEmitter<boolean>();
  forgotPasswordMode = false;

  public submitted = false;
  form: FormGroup = new FormGroup({
    username: new FormControl(""),
    password: new FormControl("")
  })

  form1: FormGroup = new FormGroup({
    username: new FormControl(""),
    newPassword: new FormControl(""),
    confirmPassword: new FormControl("")
  })

  required_email: boolean = false;
 
  errorMessage: any;
  getlogin: any;
  forgotPasswordTemplate: any;

  constructor(private router: Router, private apiService: ApiService, private formBuilder: FormBuilder, private authService: AuthService,private alertService: AlertService) {
    this.form = this.formBuilder.group({
      username: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(11)]]
    });
    this.form1 = this.formBuilder.group({
      // username: [{ value: '', disabled: false }, [Validators.required, Validators.email]],
      newPassword: ['', [Validators.required, Validators.minLength(6) as any, Validators.maxLength(11) as any]], // Casting as any to avoid TypeScript error
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordsMatchValidator });
  }


  ngOnInit() {
    // this.checkEmailValidity(data) 
    const email = history.state.email;
    console.log("dfvdf",email);
    
    if (email) {
      this.form1.patchValue({ username: email });
      this.form1.get('username')?.disable();
    }
  }
  


  onToggleShowPassword() {
    this.showPassword = !this.showPassword;

  }



  signUp(event: any) { }
  EmailOnCLick(event: any) { }
  passwordOnClick(event: any) { }
  rememberOnChange(event: any) { }





  // Retrieve the entered username and password from the form
  getError(controlName: string): string {
    const control = this.form1.get(controlName);
    if (control && control.errors) {
      if (control.errors['required']) {
        return 'This field is required';
      }
      // Add other error checks as needed
    }
    return '';
  }


  // Prepare payload for login
  async onSubmit(data: FormGroup) {
    if (data.valid) {
      console.log("datatta",data);
      
      const enteredEmail = data.value.username;
      const enteredPassword = data.value.password;
      const payload1 = { emailId: enteredEmail, password: enteredPassword };
      try {
        const response = await this.apiService.getlogin(payload1).toPromise();
        if (response) {

          this.authService.removeUserData()
          this.authService.storeUserData(response)

          console.log(response)
          // if (this.rememberMe) {
          //   localStorage.setItem('username', this.form.value.username);
          //   localStorage.setItem('password', this.form.value.password);
          // } else {
          //   localStorage.removeItem('username');
          //   localStorage.removeItem('password');
          // }
          // handle successful response
          this.router.navigate(['/layout/dashboard']); // Example navigation

          const messageType = 'successNew'; // Example message type
          const position = 'topCenter'; // Example position
          const message = "Login successful 🎉"; // Dynamic message
          this.alertService.show(messageType, position, message, 5000);
        } else {
          this.errorMessage = 'Invalid email or password. Please try again.';
        }
      } catch (error: any) {
        console.error('An error occurred while logging in:', error);
        // handle error
        if (error.status === 401) {
          // Unauthorized - Invalid email or password
          this.errorMessage = 'Invalid email or password. Please try again.';
        } else {
          // Other server errors
          this.emailError = 'please enter the valid email or password';
        }
      }
    } 
  //   else if (data:FormGroup) {
  //     try {
  //       const enteredEmail = data.value.username;
  //       // this.payloads.filters[0].fieldValue = this.enteredEmail
  //         const response = await this.apiService.emailcheck(this.payloads).toPromise();
  //         if (response && response.valid) {
  //             console.log('Email is valid.');
  //             // Proceed with navigation or any other actions
  //         } else {
  //             console.log('Email is invalid.');
  //             this.errorMessage = 'Invalid email. Please try again.';
  //         }
  //     } catch (error: any) {
  //         console.error('An error occurred while checking email validity:', error);
  //         // Handle error
  //         this.errorMessage = 'An error occurred while checking email validity. Please try again.';
  //     }
  // }
    
    
    
    else {
      console.error('Form is invalid. Please enter valid credentials.');
      this.checkEmailError();
      this.checkPasswordError();
    }
  }
  async onSubmit1(data1: FormGroup) {
    console.log("dataaa1",data1);
    
    if (data1.valid) {
       const enteredEmail = this.emailaddress;

      const enterednewPassword = data1.value.newPassword;
      console.log("eeee",enteredEmail);
      
      const payload1 = { emailId: this.emailaddress, password: enterednewPassword };
  
      try {
        const response = await this.apiService.getforgetpassword(payload1).toPromise();
        if (response) {
          // Password reset successful, navigate back to the login page
          this.forgotPasswordMode = !this.forgotPasswordMode;
        } else {
          this.errorMessage = 'Invalid email or password. Please try again.';
        }
      } catch (error: any) {
        console.error('An error occurred while resetting password:', error);
        if (error.status === 401) {
          // Unauthorized - Invalid email or password
          this.errorMessage = 'Invalid email or password. Please try again.';
        } else {
          // Other server errors
          this.errorMessage = 'Please enter a valid email or password';
        }
      }
    } else {
      console.error('Form is invalid. Please enter valid credentials.');
      // this.checkEmailErrors();
      this.ValidationForNewPassword();
      this.ValidationForConfirmPassword();
    }
  }
  
  async checkEmailValidity(data: FormGroup) {
    console.log("form2",data);
    
    // if (data.valid) {
      console.log("formm2");
      const enteredEmail= data.value.username;
      console.log("usernameres",enteredEmail);
      
      //  const enteredEmail = response.ad
      try {
         this.payloads.filters[0].fieldValue = enteredEmail
        const response = await this.apiService.emailcheck(this.payloads);
        if (response && response.adminsList.length > 0) {
          this.forgotPasswordMode = !this.forgotPasswordMode ,{ state: { email: enteredEmail } };
console.log("sss",{state:{email:enteredEmail}});
this.emailaddress = enteredEmail;
           data.patchValue({ username: enteredEmail });
           data.get('username')?.disable();
          console.log("responseee",response);      
        } else {
          this.emailError = 'Invalid email. Please try again.';
          console.log("else");
          
        }
      } catch (error: any) {
        console.error('An error occurred while checking email validity:', error);
        this.emailError = 'An error occurred while checking email validity. Please try again.';
        console.log("catch");
        
      }
    // }
  }
  




  checkEmailError() {
    if (this.errorMessage) {
      // If there's an error message from the server, display it
      this.emailError = this.errorMessage;

    } else {
      // Otherwise, check for form validation errors
      const emailControl = this.form.get('username');
      if (emailControl?.hasError('required')) {
        this.emailError = 'email is required';
      } else if (emailControl?.hasError('email')) {
        this.emailError = 'Invalid email format';
      } else {
        this.emailError = '';
      }
    }
  }


  // checkEmailErrors() {
  //   const emailControl = this.form1.get('username');
  //   if (emailControl?.hasError('required')) {
  //     this.emailError = 'email is required';
  //   } else if (emailControl?.hasError('email')) {
  //     this.emailError = 'Invalid email format';
  //   } else {
  //     this.emailError = '';
  //   }

  // }





  checkPasswordError() {
    const passwordControl = this.form.get('password');
    if (passwordControl?.hasError('required')) {
      this.passwordError = 'Password is required';
    } else if (passwordControl?.hasError('minlength')) {
      this.passwordError = 'Password must be at least 6 characters';
    } else if (passwordControl?.hasError('maxlength')) {
      this.passwordError = 'Password must not exceed 10 characters';
    } else {
      this.passwordError = '';
    }
  }




  // get f ():{[key : string]: AbstractControl}{
  //   return this.form.controls;

  get f() {
    return this.form.controls;
  }

  privacyOnClick(event: any) { }
  troubleOnClick(event: any) { }
  forgotOnClick(event: any) {
    this.forgotPasswordMode = true; // Switch to forgot password mode
  }
  toggleLoginMode() {
    this.forgotPasswordMode = false;
  }
  toggleForgotPasswordMode(): void {
    this.forgotPasswordMode = !this.forgotPasswordMode;
  }
  goToForgotPasswordPage() {
    // Navigate to the Forgot Password page
    this.router.navigate(['/forgot-password']);
  }

}
