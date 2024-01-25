import { HttpClient } from '@angular/common/http';
import { Component,EventEmitter,Output } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '@app/api.service';
import { dataTool } from 'echarts';
@Component({
  selector: 'app-Login',
  templateUrl: './Login.component.html',
  styleUrls: ['./Login.component.css']
})
export class LoginComponent {
  @Output() dashBoard = new EventEmitter<boolean>();
  
  inputData= [
    {
      title: 'Remember Me',
      description: ''
    }
  ] ;
  constructor(public router: Router,private http:HttpClient, public apiService: ApiService){

  }
  ngOnInit():void{

  }
  login(){
    
  }
  signUp(event: any) {}
  EmailOnCLick(event: any) {}
  passwordOnClick(event: any) {}
  rememberOnChange(event: any) {}
  forgotOnClick(event: any) {}
  loginOnClick(event: any) {

    let value  = {
      "email_id": "aghg@hakunamatata.in",
      "password": "1234567890"
  }
    this.apiService.signUp(value).subscribe(data =>{
      console.log('verification',data)
    })

    // this.router.navigate(['/dashboard']);
    // this.dashBoard.emit(false);
  }
  privacyOnClick(event: any) {}
  troubleOnClick(event: any) {}

}
