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
  password: [ "", [Validators.required,Validators.minLength(6),Validators.maxLength(20)]]
})
  }
  login(){
    
  }
  signUp(event: any) {}
  EmailOnCLick(event: any) {}
  passwordOnClick(event: any) {}
  rememberOnChange(event: any) {}
  forgotOnClick(event: any) {}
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
//   // console.log('verification',data)
// })

this.router.navigate(['/dashboard']);
    this.dashBoard.emit(false);
// console.log(this.form.value)
  }

  get f ():{[key : string]: AbstractControl}{
    return this.form.controls;
  }
  privacyOnClick(event: any) {}
  troubleOnClick(event: any) {}

}
