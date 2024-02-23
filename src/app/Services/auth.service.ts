import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private userData: any;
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
        "updatedOn": "2024-02-20T13:12:35.236Z",
        "isActive": true,
        "photo": "",
        "isDeleted": false,
        "workLocationAddress": "test",
        "firstName": "",
        "lastName": "",
        "oraganization": "",
        "userId": ""
      },
      "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhZG1pbklkIjoiMzMiLCJpYXQiOjE3MDg0NDIzNzB9.bH8o_QEx7uLe4CJGlxSttosY3Cfw3fYeU6XzZQt0QSM"
    }
    this.storeWebUserData(data)
  }
  storeWebUserData(userData: any): void {
    this.userData = userData;
    
  }
  getWebUserDetails(): any {
    return this.userData;
  }

  getUseremail(): any {
    return this.emailId;
  }

}
