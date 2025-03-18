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
  adminId: string = "";

  constructor() { }

  storeUserData(data: any) {
    const adminsDetail = {
      adminID: data["adminId"],
      roleId: data["roleId"],
      workLocationDistrict: data["workLocationDistrict"],
    };

    const encryptedAdminDetail = CryptoJS.AES.encrypt(
      JSON.stringify(adminsDetail),
      this.encryptionKey
    ).toString();

    localStorage.setItem("adminsDetail", encryptedAdminDetail);

    this.isLoggedIn = true;
  }

  storeToken(adminToken: string) {
    const existingToken = this.getAdminToken();

    if (existingToken) {
      this.removeToken();
    }

    const encryptedToken = CryptoJS.AES.encrypt(
      JSON.stringify(adminToken),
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
      this.adminId = decryptedData.adminID;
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
      return decryptedData.roleId;
    }
    return null;
  }

  isAdmin(): boolean {
    const roleId = this.getAdminRoleID();
    return roleId !== 3; // Assuming role id 3 represents the "superadmin" role
  }

  getAdminToken(): any {
    const encryptedToken = localStorage.getItem("token");

    if (encryptedToken) {
      const bytes = CryptoJS.AES.decrypt(encryptedToken, this.encryptionKey);
      const decryptedToken = bytes.toString(CryptoJS.enc.Utf8);

      try {
        const parsedToken = JSON.parse(decryptedToken);
        return parsedToken;
      } catch (error) {
        console.error("Error parsing decrypted token:", error);
        return null;
      }
    }
    return null;
  }

  removeToken() {
    localStorage.removeItem("token");
    this.isLoggedIn = false;
  }

  removeUserData() {
    localStorage.removeItem("adminsDetail");
    this.isLoggedIn = false;
  }

  isAuthenticated(): boolean {
    const encryptedResponse = localStorage.getItem("token");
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

  getCurrentFinancialYear(): string {
    const today = new Date();
    const month = today.getMonth() + 1; // Months are 0-based in JavaScript
    const year = today.getFullYear();

    // If current month is before April (start of FY), use previous year as start
    if (month < 4) {
      return `${year - 1}-${year.toString().slice(-2)}`; // e.g., "2023-24"
    } else {
      return `${year}-${(year + 1).toString().slice(-2)}`; // e.g., "2024-25"
    }
  }

  getFinancialYear(): string {
    return this.getCurrentFinancialYear();
  }

  storeFinancialYear(financialYear: string) {
    const encryptedFinancialYear = CryptoJS.AES.encrypt(
      financialYear,
      this.encryptionKey
    ).toString();

    localStorage.setItem('financialYear', encryptedFinancialYear);
  }

  getStoredFinancialYear(): string {
    const encryptedFinancialYear = localStorage.getItem('financialYear');

    if (encryptedFinancialYear) {
      const bytes = CryptoJS.AES.decrypt(encryptedFinancialYear, this.encryptionKey);
      return bytes.toString(CryptoJS.enc.Utf8);
    }

    const currentFY = this.getCurrentFinancialYear();
    this.storeFinancialYear(currentFY);
    return currentFY;
  }
}
