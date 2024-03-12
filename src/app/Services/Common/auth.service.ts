import { Injectable } from "@angular/core";

import * as CryptoJS from "crypto-js";
import { environment } from "environments/environment";
import { Subject } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class AuthService {
  private readonly encryptionKey = environment.securityKey;

  private dataUpdatedSource = new Subject<void>();
  dataUpdated$ = this.dataUpdatedSource.asObservable();

  isLoggedIn: boolean = false;


  constructor() {}

  storeUserData(data: any) {
    const adminsDetail = {
      adminID: data["adminId"],
      roleId: data["roleId"],
      workLocationDistrict : data["workLocationDistrict"]
    };
    console.log("Admin",adminsDetail);


    const encryptedAdminDetail = CryptoJS.AES.encrypt(
      JSON.stringify(adminsDetail),
      this.encryptionKey
    ).toString();

    localStorage.setItem("adminsDetail", encryptedAdminDetail);

    this.isLoggedIn = true;
  }

  storeToken(token: string) {
    const encryptedToken = CryptoJS.AES.encrypt(
      JSON.stringify(token),
      this.encryptionKey
    ).toString();

    localStorage.setItem("token", encryptedToken);

    this.isLoggedIn = true;
  }

  getAdminId(): any {
    const encryptedAdminDetail = localStorage.getItem("adminsDetail");

    if (encryptedAdminDetail) {
      const bytes = CryptoJS.AES.decrypt(
        encryptedAdminDetail,
        this.encryptionKey
      );
      const decryptedData = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
      console.log(decryptedData.adminID, "decryptedData.adminID");

      return decryptedData.adminID;
    }
    return null;


  }

  getWorkLocationDistrict(): any {
    const encryptedAdminDetail = localStorage.getItem("adminsDetail");

    if (encryptedAdminDetail) {
      const bytes = CryptoJS.AES.decrypt(
        encryptedAdminDetail,
        this.encryptionKey
      );
      const decryptedData = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
      console.log(decryptedData.adminID, "decryptedData.workLocationDistrict");

      return decryptedData.workLocationDistrict;
    }
    return null;
  }

  getAdminRoleID(): any {
    const encryptedAdminDetail = localStorage.getItem("adminsDetail");

    if (encryptedAdminDetail) {
      const bytes = CryptoJS.AES.decrypt(
        encryptedAdminDetail,
        this.encryptionKey
      );
      const decryptedData = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
      console.log(decryptedData.roleId, "decryptedData.roleId");

      return decryptedData.roleId;
    }
    return null;
  }

  isAdmin(): boolean {
    console.log(this.getAdminRoleID(),"roleid");
    const roleId = this.getAdminRoleID();
    return roleId !== 3; // Assuming role id 3 represents the "superadmin" role
  }


  getAdminToken(): any {
    const encryptedToken = localStorage.getItem("token");

    if (encryptedToken) {
      const bytes = CryptoJS.AES.decrypt(encryptedToken, this.encryptionKey);
      const decryptedToken = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
      console.log(decryptedToken, "encryptedToken");

      return decryptedToken;
    }
    return null;
  }

  removeUserData() {
    localStorage.removeItem("adminsDetail");
    this.isLoggedIn = false;
  }

  removeToken() {
    localStorage.removeItem("token");
    this.isLoggedIn = false;
  }

  isAuthenticated(): boolean {
    const encryptedResponse = localStorage.getItem("user");
    if (encryptedResponse) {
      const bytes = CryptoJS.AES.decrypt(encryptedResponse, this.encryptionKey);
      const decryptedData = JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
      return !!decryptedData;
    }
    return this.isLoggedIn;
  }

  notifyDataUpdated() {
    this.dataUpdatedSource.next();
  }
}
