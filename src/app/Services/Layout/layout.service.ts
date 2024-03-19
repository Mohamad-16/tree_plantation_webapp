import { Injectable } from "@angular/core";
import { environment } from "environments/environment";
import { AuthService } from "../Common/auth.service";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Observable } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class LayoutService {
  private readonly apiUrl = environment.baseApiUrl;

  constructor(private http: HttpClient) {}

  getUserDetails(id: number): Observable<any> {
    return this.http.get<any>(this.apiUrl + `admins/${id}`);
  }
}
