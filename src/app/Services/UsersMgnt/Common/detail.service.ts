import { Injectable, OnInit } from '@angular/core';
import * as CryptoJS from 'crypto-js';

@Injectable({
  providedIn: 'root'
})
export class DetailService {
  userData:any[]=[];
  userROdata:any[]=[];
  userDFOdata:any[]=[];
  constructor() { 
  }



  UserDetails(event:any, type:any, details:any){
    if(type === "User page Details")
    {
      localStorage.removeItem("details-RO-user");
      localStorage.removeItem("details-DFO-user");
      this.userData = [];
      this.userData.push({ event: event, type: type });
      const userDataString = JSON.stringify(this.userData);
      const encryptedTitle = CryptoJS.AES.encrypt(userDataString, 'details-user').toString();
      localStorage.setItem('details-user', encryptedTitle);
      this.userROdata = [];
      this.userDFOdata = [];
      return;
    }
    if(type === "User RO page Details"){
      localStorage.removeItem("details-user");
      localStorage.removeItem("details-DFO-user");
      this.userROdata = [];
      this.userROdata.push({ event: event, type: type, areas: details });
      const userDataString = JSON.stringify(this.userROdata);
      const encryptedTitle = CryptoJS.AES.encrypt(userDataString, 'details-RO-user').toString();
      localStorage.setItem('details-RO-user', encryptedTitle);
      this.userData = [];
      this.userDFOdata = [];
      return;
    }
    if(type === "User Admin Details page"){
      localStorage.removeItem("details-user");
      localStorage.removeItem("details-RO-user");
      this.userDFOdata = [];
      this.userDFOdata.push({ event: event, type: type });
      const userDataString = JSON.stringify(this.userDFOdata);
      const encryptedTitle = CryptoJS.AES.encrypt(userDataString, 'details-DFO-user').toString();
      localStorage.setItem('details-DFO-user', encryptedTitle);
      this.userROdata = [];
      this.userData = [];
      return;
    }
  }

  getItem(type: string): any[] {
    let decryptedData: any[] = [];
    const encryptedData = localStorage.getItem('details-' +type);
    if (encryptedData) {
      const bytes = CryptoJS.AES.decrypt(encryptedData, 'details-' + type);
      const decryptedString = bytes.toString(CryptoJS.enc.Utf8);
      decryptedData = JSON.parse(decryptedString);
    }
    return decryptedData;
  }
  
}
