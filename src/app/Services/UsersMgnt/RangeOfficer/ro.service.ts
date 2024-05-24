import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { AuthService } from "@app/Services/Common/auth.service";
import { environment } from "environments/environment";
import { catchError, throwError } from "rxjs";
import { Observable } from "rxjs/internal/Observable";

@Injectable({
  providedIn: "root",
})
export class RoService {
  apiUrl = environment.baseApiUrl;

  constructor(private http: HttpClient) {}

  // Usermanagement ro module
  getUserManagementRO(
    limit: number,
    index: number,
    searchBy: string | null | undefined,
    circle: string,
    division: string
  ): Observable<any> {
    return this.http.get<any>(
      this.apiUrl +
        `webAdmin/listAdmin?roleTypeId=2&index=${index}&limit=${limit}&searchBy=${
          searchBy ? searchBy : ""
        }&circle=${circle}&division=${division}`
    );
  }

  addRO(payload: any): Observable<any> {
    return this.http.post<any>(this.apiUrl + `webAdmin/addRO`, payload);
  }

  editRO(payload: any, id: number): Observable<any> {
    return this.http
      .put<any>(`${this.apiUrl}webAdmin/editRO/${id}`, payload)
      .pipe(
        catchError((error) => {
          return throwError(error);
        })
      );
  }

  divisionbyRange(district:string ,division: string): Observable<any> {
    return this.http.get<any>(
      this.apiUrl + `user/rangeListByDivision?district=${district}&division=${division}`
    );
  }

  getFieldOfficer(body: any): Observable<any> {
    return this.http.post<any>(this.apiUrl + "officerAreas/list", body).pipe(
      catchError((error) => {
        return throwError(error);
      })
    );
  }
}
