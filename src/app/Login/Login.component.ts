import { HttpClient } from '@angular/common/http';
import { Component,EventEmitter,Output } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '@app/api.service';
import { dataTool } from 'echarts';
import { FormGroup, FormBuilder, FormControl,Validators, AbstractControl } from '@angular/forms';
@Component({
  selector: 'app-Login',
  templateUrl: './Login.component.html',
  styleUrls: ['./Login.component.css']
})
export class LoginComponent {
  @Output() dashBoard = new EventEmitter<boolean>();
  forgotPasswordMode = false;

public submitted = false;
  form : FormGroup = new FormGroup({
    username: new FormControl(""),
    password: new FormControl("")
  })
  
  inputData= [
    {
      title: 'Remember Me',
      description: ''
    }
  ] ;

  constructor(public router: Router,private http:HttpClient, public apiService: ApiService, public formBuilder: FormBuilder){

  }
  ngOnInit():void{
this.form = this.formBuilder.group({
  username: [ "", [Validators.required,Validators.email]],
  password: [ "", [Validators.required,Validators.minLength(6),Validators.maxLength(20)]],
  confirmPassword: ["", Validators.required]
}, {
  // Custom validator to check if passwords match
  validator: this.passwordsMatchValidator
});
}


  login(){
    
  }
  signUp(event: any) {}
  EmailOnCLick(event: any) {}
  passwordOnClick(event: any) {}
  rememberOnChange(event: any) {}
 
  loginOnClick(event: any) {

  

    
  }
  onSubmit(){
this.submitted =true;
if(this.form.invalid){
  return
}
this.form.value;
let value  = {
  "email_id": this.form.value.username,
  "password": this.form.value.password
}
// this.apiService.signUp(value).subscribe(data =>{
//   console.log('verification',data)
// })

this.router.navigate(['/dashboard']);
    this.dashBoard.emit(false);
console.log(this.form.value)
  }
  passwordsMatchValidator(form: FormGroup) {
    const password = form.get('password');
    const confirmPassword = form.get('confirmPassword');

    // Use optional chaining to safely access confirmPassword control
    if (password?.value !== confirmPassword?.value) {
      confirmPassword?.setErrors({ mismatch: true });
    } else {
      confirmPassword?.setErrors(null);
    }
  }



  get f ():{[key : string]: AbstractControl}{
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
