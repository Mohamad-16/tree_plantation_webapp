import { Injectable } from "@angular/core";
import { AuthService } from "../Common/auth.service";
import { HttpClient } from "@angular/common/http";

@Injectable({
  providedIn: "root",
})
export class SaplingServiceService {
  private readonly saplingIdKey = "saplingId"; // Define a key for storing saplingId in localStorage
  private token: string = "";
  
  constructor(private http: HttpClient, private authservice: AuthService) {
    this.initToken();
  }

  initToken(): void {
    this.token = this.authservice.getAdminToken();
  }

  setSaplingId(saplingId: any): void {
    localStorage.setItem(this.saplingIdKey, JSON.stringify(saplingId)); // Store saplingId in localStorage
  }

  getSaplingId(): any {
    const saplingId = localStorage.getItem(this.saplingIdKey); // Retrieve saplingId from localStorage
    return saplingId ? JSON.parse(saplingId) : null; // Parse and return saplingId if it exists, otherwise return null
  }
}
