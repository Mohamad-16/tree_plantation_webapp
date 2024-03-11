import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "environments/environment";
import { AuthService } from "../Common/auth.service";
import { Observable } from "rxjs";
import { addDFO } from "@app/Interface/Dfo/addDFO";
import { changePassword } from "@app/Interface/Common/changePassword";

@Injectable({
  providedIn: "root",
})
export class ProfileService {
  private readonly encryptionKey = environment.securityKey;
  private readonly apiUrl = environment.baseApiUrl;

  private token: string = "";


  constructor(private http: HttpClient, private authservice: AuthService) {
    this.initToken();
  }

  initToken(): void {
    this.token = this.authservice.getUserData().token;
    
  }

  

  getDFODetails(id: number): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.get<any>(this.apiUrl + `admins/${id}`, {
      headers: headers,
    });
  }

  updateDFO(payload: addDFO, id: number): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.put<any>(this.apiUrl + `webAdmin/editDFO/${id}`, payload, {
      headers: headers,
    });
  }

  updateSuperAdmin(payload: addDFO, id: number): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.put<any>(this.apiUrl + `admins/${id}`, payload, {
      headers: headers,
    });
  }

  changePassword(payload: changePassword, id: number): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.put<any>(
      this.apiUrl + `webAdmin/changePassword/${id}`,
      payload,
      {
        headers: headers,
      }
    );
  }
}
