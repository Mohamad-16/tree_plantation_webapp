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

  constructor(private http: HttpClient) {}

  // Get nursery List

  getNurseryList(body: any): Observable<any> {
   

    return this.http.post<any>(this.apiUrl + "webAdmin/nurseryList", body);
  }

  // Add nursery data

  addNursery(body: any): Observable<any> {
    return this.http.post<any>(this.apiUrl + "webAdmin/nurseryAdd", body).pipe(
      catchError((error) => {
        throw error;
      })
    );
  }

  // add sapling data in nursery mgnt

  getNurserySaplingList(payload: QueryParam): Observable<any> {
    return this.http
      .post<any>(this.apiUrl + `nurserySaplings/list`, payload)
      .pipe(
        catchError((error) => {
          console.error("Error get scheme by id:", error);
          return throwError(error);
        })
      );
  }
  // export data for nursery mgnt 
  getNurseryExport(payload:any): Observable<any> {
    return this.http
      .post<any>(this.apiUrl + `webAdmin/nurseryListExport`, payload)
      .pipe(
        catchError((error) => {
          console.error("Error in get Nursery Export:", error);
          return throwError (error);
        })
      )
  }

  // update nursery mgnt data

  nurseryUpdate(id: any, body: any): Observable<any> {
    return this.http.put<any>(this.apiUrl + `webAdmin/nurseryEdit/${id}`, body).pipe(
      catchError((error) => {
        throw error; // Rethrow the error to be handled by the calling code
      })
    );
  }

  // delete nursery mgnt data

  nurseryDelete(id: number): Observable<any> {
    return this.http
      .delete<any>(this.apiUrl + "webAdmin/deleteNursery/" + id)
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

  getSablingsList(payload: QueryParam): Observable<any> {
    return this.http.post<any>(this.apiUrl + `saplings/list`, payload)
      .pipe(
        catchError(error => {
          console.error('Error in getSablingsList:', error);
          return throwError(error);
        })
      );
  }
}
