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
  private readonly apiUrl = environment.baseApiUrl;
  constructor(private http: HttpClient) {}

  setSaplingId(saplingId: any): void {
    localStorage.setItem(this.saplingIdKey, JSON.stringify(saplingId));
  }

  getSaplingId(): any {
    const saplingId = localStorage.getItem(this.saplingIdKey);
    return saplingId ? JSON.parse(saplingId) : null;
  }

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

 
  
  multiApproval(payload: multiApproval): Observable<any> {
    return this.http.post<any>(this.apiUrl + 'webAdmin/multiApproved', payload).pipe(
      catchError(error => {
        console.error('Error in multiApproval:', error);
        return throwError(error);
      })
    );
  }
  
  multiReject(payload: multiReject): Observable<any> {
    return this.http.post<any>(this.apiUrl + 'webAdmin/multiRejected', payload).pipe(
      catchError(error => {
        console.error('Error in multiReject:', error);
        return throwError(error);
      })
    );
  }
  
  multiTransfertoRO(payload: multiApproval): Observable<any> {
    return this.http.post<any>(this.apiUrl + 'webAdmin/multiTransferToRO', payload).pipe(
      catchError(error => {
        console.error('Error in multiTransfertoRO:', error);
        return throwError(error);
      })
    );
  }
  
}
