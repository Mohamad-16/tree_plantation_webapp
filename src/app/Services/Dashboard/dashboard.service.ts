import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, throwError } from 'rxjs';
import { AuthService } from '../Common/auth.service';
import { environment } from 'environments/environment';

@Injectable({
  providedIn: 'root'
})


export class DashboardService {

  token: string = "";
  apiUrl = environment.baseApiUrl;

  constructor(private http: HttpClient, private authservice: AuthService) {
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

  getSaplingPlanted(params: string): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });
    // console.log("ro params:", params);
    return this.http.get<any>(`${this.apiUrl}webAdmin/plantingCont?planting_type=${params}`, { headers })
      .pipe(
        catchError(error => {
          return throwError(error);
        })
      );
  }

  getROCount(params: any): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    // Convert params object to query string
    const queryParams = Object.keys(params)
      .map(key => `${key}=${params[key]}`)
      .join('&');
    console.log("Query Params RO count: ", queryParams)

    return this.http.get<any>(`${this.apiUrl}webAdmin/listAdmin?${queryParams}`, { headers })
      .pipe(
        catchError(error => {
          return throwError(error);
        })
      );
  }

  getNurseryCount(body: any): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.post<any>(this.apiUrl + "webAdmin/nurseryList", body, { headers })
      .pipe(
        catchError(error => {
          return throwError(error);
        })
      );
  }

  getSaplingPlantedByRO(params: string): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.get<any>(`${this.apiUrl}webAdmin/plantingCont?planting_type=${params}`, { headers })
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

  getFinancialYearList(financialYear: string): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });
    const url = `${this.apiUrl}webAdmin/executedStatus?roleId=2&financialYear=${financialYear}`;
    console.log('Fetching financial year list from:', url); // Log the URL
    return this.http.get(url, { headers }).pipe(
      catchError(error => {
        console.error('Error fetching financial year list:', error);
        return throwError(error);
      })
    );
  }

  getRequestExecutedByRO(params: any): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    // Convert params object to query string
    const queryParams = Object.keys(params)
      .map(key => `${key}=${params[key]}`)
      .join('&');
    console.log("Query Params request executed by RO: ", queryParams)

    return this.http.get<any>(`${this.apiUrl}webAdmin/executedStatus?${queryParams}`, { headers })
      .pipe(
        catchError(error => {
          return throwError(error);
        })
      );
  }

  getRequestExecutedByDFO(params: any): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    // Convert params object to query string
    const queryParams = Object.keys(params)
      .map(key => `${key}=${params[key]}`)
      .join('&');
    console.log("Query Params request executed by DFO: ", queryParams)

    return this.http.get<any>(`${this.apiUrl}webAdmin/executedStatus?${queryParams}`, { headers })
      .pipe(
        catchError(error => {
          return throwError(error);
        })
      );
  }

}
