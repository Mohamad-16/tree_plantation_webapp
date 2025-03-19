import { Injectable } from "@angular/core";
import { AuthService } from "../Common/auth.service";
import { HttpClient } from "@angular/common/http";
import { environment } from "environments/environment";
import { Observable, catchError, throwError } from "rxjs";
import {
  QueryParam,
  multiApproval,
  multiReject,
} from "@app/Interface/QueryParams/query-param";

@Injectable({
  providedIn: "root",
})
export class SaplingServiceService {
  private readonly saplingIdKey = "saplingId";
  private readonly tabNameKey = "Name";
  private tabDetails: boolean = false;
  private readonly apiUrl = environment.baseApiUrl;
  constructor(private http: HttpClient) { }

  setSaplingId(saplingId: any): void {
    localStorage.setItem(this.saplingIdKey, JSON.stringify(saplingId));
  }
  setTabName(name: string): void {
    sessionStorage.setItem(this.tabNameKey, JSON.stringify(name));
  }

  getTabName(): any {
    const tabName = sessionStorage.getItem(this.tabNameKey);
    return tabName ? JSON.parse(tabName) : null;
  }

  getSaplingId(): any {
    const saplingId = localStorage.getItem(this.saplingIdKey);
    return saplingId ? JSON.parse(saplingId) : null;
  }

  removeSaplingId(): void {
    localStorage.removeItem(this.saplingIdKey);
    this.tabDetails = true
  }
  removeTabName(): void {
    sessionStorage.removeItem(this.tabNameKey);
    this.tabDetails = true
  }
  getTabDetails() {
    return this.tabDetails
  }

  // In sapling-service.service.ts
  // getFinancialYearList(params: any): Observable<any> {
  //   return this.http.post<any>(`${this.apiUrl}webAdmin/sapReqList`, params);
  //   // return this.http.post<any>(`${this.apiUrl}webAdmin/sapReqList`, null);
  // }

  getSaplingRequestTableData(payload: QueryParam): Observable<any> {
    return this.http
      .post<any>(this.apiUrl + `webAdmin/sapReqList`, payload)
      .pipe(
        catchError((error) => {
          console.error("Error in get Sapling Request list:", error);
          return throwError(error);
        })
      );
  }

  getSaplingRequestExport(payload: QueryParam): Observable<any> {
    return this.http
      .post<any>(this.apiUrl + `webAdmin/saplingRequestExport`, payload)
      .pipe(
        catchError((error) => {
          console.error("Error in get Sapling Export:", error);
          return throwError(error);
        })
      )
  }

  multiApproval(payload: multiApproval): Observable<any> {
    return this.http
      .post<any>(this.apiUrl + "webAdmin/multiApproved", payload)
      .pipe(
        catchError((error) => {
          console.error("Error in multiApproval:", error);
          return throwError(error);
        })
      );
  }

  multiReject(payload: multiReject): Observable<any> {
    return this.http
      .post<any>(this.apiUrl + "webAdmin/multiRejected", payload)
      .pipe(
        catchError((error) => {
          console.error("Error in multiReject:", error);
          return throwError(error);
        })
      );
  }

  multiTransfertoRO(payload: multiApproval): Observable<any> {
    return this.http
      .post<any>(this.apiUrl + "webAdmin/multiTransferToRO", payload)
      .pipe(
        catchError((error) => {
          console.error("Error in multiTransfertoRO:", error);
          return throwError(error);
        })
      );
  }

  singleApproved(id: number): Observable<any> {
    return this.http.put<any>(this.apiUrl + `webAdmin/saplingRequestApproved/${id}`, null);
  }

  singleRejected(id: number, body: any): Observable<any> {
    return this.http.put<any>(this.apiUrl + `webAdmin/saplingRequestRejected/${id}`, body);
  }

  singleTransfertoRO(id: number, payload: any): Observable<any> {
    return this.http.put<any>(this.apiUrl + `webAdmin/saplingRequesTransferred/${id}`, payload);
  }

}
