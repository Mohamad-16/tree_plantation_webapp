import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';
import { AuthService } from '../Common/auth.service';
import { environment } from 'environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  token:string="";
  apiUrl = environment.baseApiUrl;

  constructor(private http:HttpClient, private authservice: AuthService) {
    this.token = this.authservice.getAdminToken()
  }

  getTotalUsers(body: any): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.post<any>(this.apiUrl + "users/list", body, { headers })
      .pipe(
        catchError(error => {
          return throwError(error);
        })
      );
  }

  getSaplingRequest(district: string): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.get<any>(`${this.apiUrl}webAdmin/monthRequestList?district=${district}`, { headers })
      .pipe(
        catchError(error => {
          return throwError(error);
        })
      );
  }

  getTotalSchemes(body: any): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.post<any>(this.apiUrl + "schemes/list", body, { headers })
      .pipe(
        catchError(error => {
          return throwError(error);
        })
      );
  }

  getSaplingPlanted(body: any): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.post<any>(this.apiUrl + "plantings/list", body, { headers })
      .pipe(
        catchError(error => {
          return throwError(error);
        })
      );
  }

  getUpcomingschemes(district: string): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.get<any>(`${this.apiUrl}webAdmin/monthSchemeList?district=${district}`, { headers })
      .pipe(
        catchError(error => {
          return throwError(error);
        })
      );
  }

}
