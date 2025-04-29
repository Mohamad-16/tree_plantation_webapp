import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { QueryParam } from '@app/Interface/QueryParams/query-param';
import { environment } from 'environments/environment';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AdvancesaplingServiceService {

  private saplingId: any;
  private readonly tabNameKey = "Name";
  private tabDetails: boolean = false;
  private readonly saplingIdKey = "saplingId";
  private readonly apiUrl = environment.baseApiUrl;

  constructor(private http: HttpClient) { }

  // advance request
  getadvanceRequest(payload: QueryParam): Observable<any> {
    return this.http
      .post<any>(this.apiUrl + `webAdmin/sapReqList`, payload)
      .pipe(
        catchError((error) => {
          console.error("Error in get Sapling Request list:", error);
          return throwError(error);
        })
      );
  }

  getadvanceRequestExport(payload: QueryParam): Observable<any> {
    return this.http
      .post<any>(this.apiUrl + `webAdmin/saplingRequestExport`, payload)
      .pipe(
        catchError((error) => {
          console.error("Error in get Sapling Request Export:", error);
          return throwError(error);
        })
      );
  }

  setSaplingId(saplingId: any): void {
    localStorage.setItem(this.saplingIdKey, JSON.stringify(saplingId));
  }

  getSaplingId(): any {
    const saplingId = localStorage.getItem(this.saplingIdKey);
    return saplingId ? JSON.parse(saplingId) : null;
  }

  removeSaplingId(): void {
    localStorage.removeItem(this.saplingIdKey);
    this.tabDetails = true
  }

  setTabName(name: string): void {
    sessionStorage.setItem(this.tabNameKey, JSON.stringify(name));
  }

  getTabName(): any {
    const tabName = sessionStorage.getItem(this.tabNameKey);
    return tabName ? JSON.parse(tabName) : null;
  }

  removeTabName(): void {
    sessionStorage.removeItem(this.tabNameKey);
    this.tabDetails = true
  }

  getTabDetails() {
    return this.tabDetails
  }
}
