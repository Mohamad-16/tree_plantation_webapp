import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "environments/environment";
import { AuthService } from "../auth.service";
import { Observable } from "rxjs";
import { changePassword } from "@app/Interface/Common/changePassword";

@Injectable({
  providedIn: "root",
})
export class MasterDataApiService {
  private readonly encryptionKey = environment.securityKey;
  private readonly apiUrl = environment.baseApiUrl;

  private token: string = "";

  constructor(private http: HttpClient, private authservice: AuthService) {
    this.initToken();
  }

  initToken(): void {
    this.token = this.authservice.getAdminToken();
  }

  getCircleList(): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.get<any>(this.apiUrl + "webAdmin/circleList", {
      headers: headers,
    });
  }

  getDivisionList(): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.get<any>(this.apiUrl + "webAdmin/divisionList", {
      headers: headers,
    });
  }

  getDivisionListByCircle(circle: string): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.get<any>(
      this.apiUrl + `webAdmin/divisionListByCircle?circle=${circle}`,
      {
        headers: headers,
      }
    );
  }

  getRangeListByDivision(division: string): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.get<any>(
      this.apiUrl + `user/rangeListByDivision?division=${division}`,
      {
        headers: headers,
      }
    );
  }
  changePassword(payload: changePassword, adminId: number): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.post<any>(
      this.apiUrl + `/webAdmin/changePassword/${adminId}`,payload,
      {
        headers: headers,
      }
    );
  }
}
