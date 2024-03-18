import { Injectable } from "@angular/core";
import { environment } from "environments/environment";
import * as CryptoJS from "crypto-js";
import { Observable, catchError, throwError } from "rxjs";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { QueryParam } from "@app/Interface/QueryParams/query-param";
import { AuthService } from "../Common/auth.service";

@Injectable({
  providedIn: "root",
})
export class NurseryService {
  private readonly encryptionKey = environment.securityKey;
  apiUrl = environment.baseApiUrl;
  private token: string = "";

  constructor(private http: HttpClient, private authservice: AuthService) {
    this.initToken();
  }

  initToken(): void {
    this.token = this.authservice.getAdminToken()
  }

  // Get nursery List

  getNurseryList(body: any): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.post<any>(this.apiUrl + "webAdmin/nurseryList", body, {
      headers: headers,
    });
  }

  // Add nursery data

  addNursery(body: any): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http
      .post<any>(this.apiUrl + "webAdmin/nurseryAdd", body, {
        headers: headers,
      })
      .pipe(
        catchError((error) => {
          throw error; // Rethrow the error to be handled by the calling code
        })
      );
  }

  // add sapling data in nursery mgnt

  getNurserySaplingList(payload: QueryParam): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http
      .post<any>(this.apiUrl + `nurserySaplings/list`, payload, {
        headers: headers,
      })
      .pipe(
        catchError((error) => {
          console.error("Error get scheme by id:", error);
          return throwError(error); // Rethrow the error to be handled by the calling code
        })
      );
  }

  // update nursery mgnt data

  nurseryUpdate(id: any, body: any): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http
      .put<any>(this.apiUrl + `nurseries/${id}`, body, { headers: headers })
      .pipe(
        catchError((error) => {
          throw error; // Rethrow the error to be handled by the calling code
        })
      );
  }

  // delete nursery mgnt data

  nurseryDelete(id: number): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http
      .delete<any>(this.apiUrl + "webAdmin/deleteNursery/" + id, {
        headers: headers,
      })
      .pipe(
        catchError((error) => {
          throw error; // Rethrow the error to be handled by the calling code
        })
      );
  }

  setNurseryId(nurseryId: number): void {
    const existingSchemeId = this.getNurseryId();
    if (existingSchemeId) {
      this.removeNurseryId();
    }
    const encryptedNurseryId = CryptoJS.AES.encrypt(
      String(nurseryId),
      this.encryptionKey
    ).toString();
    localStorage.setItem("nurseryId", encryptedNurseryId);
  }

  getNurseryId(): number | null {
    const encryptedNurseryId = localStorage.getItem("nurseryId");
    if (encryptedNurseryId) {
      const decryptedNurseryId = CryptoJS.AES.decrypt(
        encryptedNurseryId,
        this.encryptionKey
      ).toString(CryptoJS.enc.Utf8);
      return parseInt(decryptedNurseryId);
    }
    return null;
  }

  removeNurseryId() {
    localStorage.removeItem("nurseryId");
  }
}
