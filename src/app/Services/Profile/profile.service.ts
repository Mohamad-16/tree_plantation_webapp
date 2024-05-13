import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "environments/environment";
import { AuthService } from "../Common/auth.service";
import { Observable } from "rxjs";
import { addDFO, editDFO } from "@app/Interface/Dfo/addDFO";
import { changePassword } from "@app/Interface/Common/changePassword";

@Injectable({
  providedIn: "root",
})
export class ProfileService {
  private readonly apiUrl = environment.baseApiUrl;

  constructor(private http: HttpClient) {}

  getDFODetails(id: number): Observable<any> {
    return this.http.get<any>(this.apiUrl + `admins/${id}`);
  }

  updateDFO(payload: addDFO, id: number): Observable<any> {
    return this.http.put<any>(this.apiUrl + `webAdmin/editDFO/${id}`, payload);
  }

  updateSuperAdmin(payload: addDFO, id: number): Observable<any> {
    return this.http.put<any>(this.apiUrl + `admins/${id}`, payload);
  }

  changePassword(payload: changePassword, id: number): Observable<any> {
    return this.http.put<any>(
      this.apiUrl + `webAdmin/changePassword/${id}`,
      payload
    );
  }
}
