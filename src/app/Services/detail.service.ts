import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DetailService {
  userData:any[]=[];
  userROdata:any[]=[];
  userDFOdata:any[]=[];
  constructor() { }

  UserDetails(event:any, type:any){
    if(type === "User page Details")
    {
      this.userData = [];
      this.userData.push({ event: event, type: type });
      this.userROdata = [];
      this.userDFOdata = [];
      return;
    }
    if(type === "User RO page Details"){
      this.userROdata = [];
      this.userROdata.push({ event: event, type: type });
      this.userData = [];
      this.userDFOdata = [];
      return;
    }
    if(type === "User Admin Details page"){
      this.userDFOdata = [];
      this.userDFOdata.push({ event: event, type: type });
      this.userROdata = [];
      this.userData = [];
      return;
    }
  }
}
