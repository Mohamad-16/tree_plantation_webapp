import { Injectable, OnInit } from "@angular/core";
import { environment } from "../../../environments/environment"; // Import environment

import * as CryptoJS from "crypto-js";
import { QueryParam } from "@app/Interface/QueryParams/query-param";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { createSchemes } from "@app/Interface/Schemes/createSchemes";
import { AuthService } from "../Common/auth.service";
import { QueryDeleteParam } from "@app/Interface/QueryParams/query-delete-param";
import { Observable, catchError, throwError } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class SchemeService {
  private readonly encryptionKey = environment.securityKey;
  private readonly apiUrl = environment.baseApiUrl;

  private token: string = "";
  constructor(private http: HttpClient, private authservice: AuthService) {
    this.initToken();
  }

  initToken(): void {
    this.token = this.authservice.getAdminToken()
  }

  storeSchemeId(schemeId: number) {
    const existingSchemeId = this.getSchemeId();
    if (existingSchemeId) {
      this.removeSchemeId();
    }
    const encryptedSchemeId = CryptoJS.AES.encrypt(
      String(schemeId),
      this.encryptionKey
    ).toString();
    localStorage.setItem("schemeId", encryptedSchemeId);
  }

  getSchemeId(): number | null {
    const encryptedSchemeId = localStorage.getItem("schemeId");
    if (encryptedSchemeId) {
      const decryptedSchemeId = CryptoJS.AES.decrypt(
        encryptedSchemeId,
        this.encryptionKey
      ).toString(CryptoJS.enc.Utf8);
      return parseInt(decryptedSchemeId);
    }
    return null;
  }

  removeSchemeId() {
    localStorage.removeItem("schemeId");
  }

  // schemes api

  createScheme(payload: any): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.post<any>(this.apiUrl + `webAdmin/schemeAdd`, payload, {
      headers: headers,
    });
  }

  updateScheme(payload: any, id: number): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.put<any>(
      this.apiUrl + `webAdmin/schemeEdit/${id}`,
      payload,
      { headers: headers }
    );
  }

  getSchemeById(value: number): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.get<any>(this.apiUrl + `schemes/${value}`, {
      headers: headers,
    });
  }

  getSchemesSablingList(payload: any): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.post<any>(this.apiUrl + `schemeSaplings/list`, payload, {
      headers: headers,
    });
  }

  deleteSchemes(payload: any, id: number): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.put<any>(this.apiUrl + `schemes/${id}`, payload, {
      headers: headers,
    });
  }

  deleteSchemesSapling(id: number): Observable<any> {
    const headers = new HttpHeaders({
      "Content-Type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });
  
    return this.http.delete<any>(this.apiUrl + `schemeSaplings/${id}`, {
      headers: headers,
    });
  }
  
  getSablingsList(payload: QueryParam): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http
      .post<any>(this.apiUrl + "saplings/list", payload, { headers: headers })
      .pipe(
        catchError((error) => {
          console.error("Error in get sapling list:", error);
          return throwError(error);
        })
      );
  }

  getSchemesTableList(payload: QueryParam): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });
    return this.http
      .post<any>(this.apiUrl + `schemes/list`, payload, { headers: headers })
      .pipe(
        catchError((error) => {
          console.error("Error in get schemes list:", error);
          return throwError(error);
        })
      );
  }
}
