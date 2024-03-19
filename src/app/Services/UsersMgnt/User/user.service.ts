import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { AuthService } from "@app/Services/Common/auth.service";
import { environment } from "environments/environment";
import { throwError } from "rxjs";
import { Observable } from "rxjs/internal/Observable";
import { catchError } from "rxjs/internal/operators/catchError";

@Injectable({
  providedIn: "root",
})
export class UserService {
  apiUrl = environment.baseApiUrl;
  constructor(private http: HttpClient) {}

  getUserDetils(id: number): Observable<any> {
    return this.http.get<any>(this.apiUrl + `users/${id}`);
  }

  UserRODFODetils(id: number): Observable<any> {
    return this.http.get<any>(this.apiUrl + `admins/${id}`);
  }
  UserRODFODetilsfitler(id: number): Observable<any> {
    return this.http.get<any>(this.apiUrl + `admins/${id}`);
  }
  getUsersList(body: any): Observable<any> {
    return this.http.post<any>(this.apiUrl + 'webAdmin/usersList', body)
      .pipe(
        catchError(error => {
          return throwError(error); // Rethrow the error to be handled by the calling code
        })
      );
  }
}
