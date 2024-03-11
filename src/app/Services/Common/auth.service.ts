import { Injectable } from '@angular/core';

import * as CryptoJS from 'crypto-js';
import { environment } from 'environments/environment';
import { Subject } from 'rxjs';


@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly encryptionKey = environment.securityKey;


  private dataUpdatedSource = new Subject<void>();
  dataUpdated$ = this.dataUpdatedSource.asObservable();
  isLoggedIn: boolean = false;
  emailId: any;
  constructor() {
    const data = {
      "adminsDetail": {
        "adminId": 33,
        "roleId": 3,
        "userTypeId": 0,
        "department": "",
        "departmentId": "",
        "emailId": "superadmin@hakunamatata.in",
        "mobileNumber": 0,
        "phoneNumber": 0,
        "workLocationDistrict": "",
        "createdBy": 0,
        "createdOn": "2024-02-05T09:10:55.108Z",
        "updatedBy": 33,
        "updatedOn": "2024-02-23T05:55:10.246Z",
        "isActive": true,
        "photo": "",
        "isDeleted": false,
        "workLocationAddress": "test",
        "firstName": "",
        "lastName": "",
        "oraganization": "",
        "userId": ""
      },
      "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhZG1pbklkIjoiMzMiLCJpYXQiOjE3MDg2ODAwNjJ9._hcobMHjf2RGyCyjbWIVEvaP6EK6p_mZKGh4yzXL_ys"
    }

    // this.storeUserData(data)
  }
  storeUserData(response: any) {
    // Encrypt and store response in local storage
    const encryptedResponse = CryptoJS.AES.encrypt(JSON.stringify(response), this.encryptionKey).toString();
    localStorage.setItem('user', encryptedResponse);
    this.isLoggedIn = true;
  }

  getUserData(): any {
    // Retrieve and decrypt data from local storage
    const encryptedResponse = localStorage.getItem('user');
    if (encryptedResponse) {
      const bytes = CryptoJS.AES.decrypt(encryptedResponse, this.encryptionKey);
      const decryptedData = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
      console.log(decryptedData,"data");
      
      return decryptedData;
    }
    return null;
  }

  removeUserData() {
    // Clear user data from local storage on logout
    localStorage.removeItem('user');
    this.isLoggedIn = false;
  }

  getUseremail(): any {
    return this.emailId;
  }

  isAuthenticated(): boolean {
    const encryptedResponse = localStorage.getItem('user');
    if (encryptedResponse) {
      const bytes = CryptoJS.AES.decrypt(encryptedResponse, this.encryptionKey);
      const decryptedData = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
      return !!decryptedData; // Convert decryptedData to boolean
    }
    return this.isLoggedIn; // Return isLoggedIn if no encrypted data is found
  }
  

  notifyDataUpdated() {
    this.dataUpdatedSource.next();
  }
}
