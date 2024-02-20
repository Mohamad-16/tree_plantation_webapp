import { HttpClient } from '@angular/common/http';
import { Component,EventEmitter,Output } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '@app/api.service';
import { dataTool } from 'echarts';
import { FormGroup, FormBuilder, FormControl,Validators, AbstractControl } from '@angular/forms';
import { QueryParam1 } from '@app/Interface/query-param';
@Component({
  selector: 'app-Login',
  templateUrl: './Login.component.html',
  styleUrls: ['./Login.component.css']
})
export class LoginComponent {
ValidationForConfirmPassword($event: Event) {
throw new Error('Method not implemented.');
}
ValidationForNewPassword($event: Event) {
throw new Error('Method not implemented.');
}

  @Output() dashBoard = new EventEmitter<boolean>();
  forgotPasswordMode = false;

public submitted = false;
  form : FormGroup = new FormGroup({
    usernameLogin: new FormControl(""),
    password: new FormControl("")
  })

  form1 : FormGroup = new FormGroup({
    username: new FormControl(""),
    Newpassword: new FormControl(""),
    confirmPassword: new FormControl("")
  })
  showPassword: boolean = false;
  required_email:boolean = false;
  inputData= [
    {
      title: 'Remember Me',
      description: ''
    }
  ] ;
  errorMessage: any;
  getlogin: any;
forgotPasswordTemplate: any;

  constructor(public router: Router,private http:HttpClient, public apiService: ApiService, public formBuilder: FormBuilder){

  }
  ngOnInit():void{
this.form = this.formBuilder.group({
  usernameLogin: [ "", [Validators.required,Validators.email]],
  password: [ "", [Validators.required,Validators.minLength(6),Validators.maxLength(20)]],
  // confirmPassword: ["", Validators.required]
}, 
);
this.form1 = this.formBuilder.group({
  username: [ "", [Validators.required,Validators.email]],
  Newpassword: [ "", [Validators.required,Validators.minLength(6),Validators.maxLength(20)]],
  confirmPassword: ["", Validators.required]
});
}


  login(){
    
  }
  onToggleShowPassword(){
    this.showPassword = !this.showPassword;
 
  }
  signUp(event: any) {}
  EmailOnCLick(event: any) {}
  passwordOnClick(event: any) {}
  rememberOnChange(event: any) {}
 
  loginOnClick(event: any) {

  

    
  }
//   onSubmit(){
// this.submitted =true;
// if(this.form.invalid){
//   return
// }
// this.form.value;
// let value  = {
//   "email_id": this.form.value.username,
//   "password": this.form.value.password
// }
// // this.apiService.signUp(value).subscribe(data =>{
// //   console.log('verification',data)
// // })

// this.router.navigate(['dashboard']);

//   }

  // Retrieve the entered username and password from the form


  // Prepare payload for login
  async onSubmit(data:FormGroup) {
    console.log(data,'form',this.form.value,'form valuee');
    
    debugger
    if (data.valid) {
      const enteredEmail = data.value.usernameLogin;
      const enteredPassword = data.value.password;
      const payload1 = { emailId: enteredEmail, password: enteredPassword };
      try {
        const response = await this.apiService.getlogin(payload1).toPromise();
        // handle successful response
        console.log('Credentials matched. Navigating to dashboard...');
        this.router.navigate(['/layout/dashboard']); // Example navigation
      } catch (error) {
        console.error('An error occurred while logging in:', error);
        // handle error
      }
    } else {
      console.error('Form is invalid. Please enter valid credentials.');
      console.log('Form Errors:', this.form.errors);
    }
  }
  ValidationForEmail(event: Event) {
    const email = this.form.get('username');
    if (email?.errors && (email.errors['required'] || email.errors['email'])) {
      return true;
    }
    return false;
  }

    passwordValidate(){

    }




  passwordsMatchValidator(form: FormGroup) {
    const password = form.get('newpassword');
    const confirmPassword = form.get('confirmPassword');

    // Use optional chaining to safely access confirmPassword control
    if (password?.value !== confirmPassword?.value) {
      confirmPassword?.setErrors({ mismatch: true });
    } else {
      confirmPassword?.setErrors(null);
    }
  }



  // get f ():{[key : string]: AbstractControl}{
  //   return this.form.controls;
  // }
  get f() {
    return this.form.controls;
  }

  privacyOnClick(event: any) {}
  troubleOnClick(event: any) {}
  forgotOnClick(event:any) {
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
