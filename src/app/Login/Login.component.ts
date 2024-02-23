import { HttpClient } from '@angular/common/http';
import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '@app/api.service';
import { dataTool } from 'echarts';
import { FormGroup, FormBuilder, FormControl, Validators, AbstractControl, ValidatorFn } from '@angular/forms';
import { QueryParam1 } from '@app/Interface/query-param';
import { AuthService } from '@app/Services/auth.service';
@Component({
  selector: 'app-Login',
  templateUrl: './Login.component.html',
  styleUrls: ['./Login.component.css']
})
export class LoginComponent {

  emailInputBlur: boolean = false;
  confirmPasswordError: string = '';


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
  showPassword: boolean = false;
  required_email: boolean = false;
  inputData = [
    {
      title: 'Remember Me',
      description: ''
    }
  ];
  errorMessage: any;
  getlogin: any;
  forgotPasswordTemplate: any;

  constructor(private router: Router, private apiService: ApiService, private formBuilder: FormBuilder,private authService : AuthService) {
    this.form = this.formBuilder.group({
      username: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(11)]]
    });

    this.form1 = this.formBuilder.group({
      username: ['', [Validators.required, Validators.email]],
      newPassword: ['', [Validators.required, Validators.minLength(6) as any, Validators.maxLength(11) as any]], // Casting as any to avoid TypeScript error
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordsMatchValidator });
  }



  login() {

  }
  onToggleShowPassword() {
    this.showPassword = !this.showPassword;

  }


  signUp(event: any) { }
  EmailOnCLick(event: any) { }
  passwordOnClick(event: any) { }
  rememberOnChange(event: any) { }

  loginOnClick(event: any) {




  }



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
      const enteredEmail = data.value.username;
      const enteredPassword = data.value.password;
      const payload1 = { emailId: enteredEmail, password: enteredPassword };
      try {
        const response = await this.apiService.getlogin(payload1).toPromise();
        if (response) {
          console.log(response)
          this.authService.removeUserData()
          this.authService.storeUserData(response)
          // handle successful response
          console.log('Credentials matched. Navigating to dashboard...');
          this.router.navigate(['/layout/dashboard']); // Example navigation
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
          this.emailError = 'please enter the valid email';
        }
      }
    } else {
      console.error('Form is invalid. Please enter valid credentials.');
      this.checkEmailError();
      this.checkPasswordError();
    }
  }
  async onSubmit1(data1: FormGroup) {
    if (data1.valid) {
      const enteredEmail = data1.value.username;
      const enterednewPassword = data1.value.newPassword;
      const enteredconfirmPassword = data1.value.confirmPassword;
      const payload1 = { emailId: enteredEmail, password: enterednewPassword };
      // console.log("enteredEmail",enteredEmail);
      // console.log("passworddd",enterednewPassword);


      try {
        // debugger;
        const response = await this.apiService.getforgetpassword(payload1).toPromise();
        if (response) {
          // console.log("response",response);


          // handle successful response
          // console.log('Credentials matched. Navigating to dashboard11...');
          this.router.navigate(['/layout/dashboard']);
          // Example navigation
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
          this.errorMessage = 'please enter the valid emailid';
        }
      }
    } else {
      console.error('Form is invalid. Please enter valid credentials.');
      this.checkEmailErrors()
      this.ValidationForNewPassword()
      this.ValidationForConfirmPassword()
    }
  }


  checkEmailError() {
    if (this.errorMessage) {
      // If there's an error message from the server, display it
      this.emailError = this.errorMessage;
      // console.log("this.emailerror",this.emailError)

    } else {
      // Otherwise, check for form validation errors
      const emailControl = this.form.get('username');
      if (emailControl?.hasError('required')) {
        this.emailError = 'Email is required';
      } else if (emailControl?.hasError('email')) {
        this.emailError = 'Invalid email format';
      } else {
        this.emailError = '';
      }
    }
  }


  checkEmailErrors() {
    const emailControl = this.form1.get('username');
    if (emailControl?.hasError('required')) {
      this.emailError = 'Email is required';
    } else if (emailControl?.hasError('email')) {
      this.emailError = 'Invalid email format';
    } else {
      this.emailError = '';
    }

  }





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
