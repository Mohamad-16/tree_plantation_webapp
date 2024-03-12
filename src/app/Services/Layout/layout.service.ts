import { Injectable } from "@angular/core";
import { environment } from "environments/environment";
import { AuthService } from "../Common/auth.service";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Observable } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class LayoutService {
  private readonly encryptionKey = environment.securityKey;
  private readonly apiUrl = environment.baseApiUrl;

  private token: string = "";

  constructor(private http: HttpClient, private authservice: AuthService) {
    this.initToken();
  }

  initToken(): void {
    this.token = this.authservice.getAdminToken();
  }

  getUserDetails(id: number): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.get<any>(this.apiUrl + `admins/${id}`, {
      headers: headers,
    });
  }
}
