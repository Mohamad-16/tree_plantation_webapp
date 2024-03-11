import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { addDFO } from "@app/Interface/Dfo/addDFO";
import { statusUpdate } from "@app/Interface/Dfo/statusUpdate";
import { QueryParam } from "@app/Interface/QueryParams/query-param";
import { AuthService } from "@app/Services/Common/auth.service";
import { environment } from "environments/environment";
import { Observable } from "rxjs";

@Injectable({
  providedIn: "root",
})
export class DfoService {
  private readonly encryptionKey = environment.securityKey;
  private readonly apiUrl = environment.baseApiUrl;

  private token: string = "";

  constructor(private http: HttpClient, private authservice: AuthService) {
    this.initToken();
  }

  initToken(): void {
    this.token = this.authservice.getUserData()?.token;

  }

  getDFOList(
    limit: number | null,
    index: number | null,
    search_by: any | null,
    circle: string | null,
    division: string | null
  ): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    const searchByParam = search_by ?? "";
    const circleParam = circle ?? "";
    const divisionParam = division ?? "";

    return this.http.get<any>(
      this.apiUrl +
        `webAdmin/listAdmin?roleTypeId=1&index=${index}&limit=${limit}&searchBy=${searchByParam}&circle=${circleParam}&division=${divisionParam}`,
      { headers: headers }
    );
  }

  createDFO(payload: addDFO): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.post<any>(this.apiUrl + `webAdmin/addDFO`, payload, {
      headers: headers,
    });
  }

  getDFODetails(id: number): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.get<any>(this.apiUrl + `admins/${id}`, {
      headers: headers,
    });
  }

  updateDFO(payload: addDFO, id: number): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.put<any>(this.apiUrl + `webAdmin/editDFO/${id}`, payload, {
      headers: headers,
    });
  }

  deleteDFO(id: number): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.delete<any>(this.apiUrl + `webAdmin/deleteAdmin/${id}`, {
      headers: headers,
    });
  }

  updateDFOStatus(payload: statusUpdate, id: number): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.put<any>(this.apiUrl + `admins/${id}`, payload, {
      headers: headers,
    });
  }

  isEmailExist(payload: any) : Observable<any>  {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.post<any>(this.apiUrl + `admins/list`, payload, {
      headers: headers,
    });
  }

  // async isEmailExist(payload: any) : Promise<number> {
  //   const headers = new HttpHeaders({
  //     "content-type": "application/json",
  //     Authorization: `Bearer ${this.token}`,
  //   });

  //   try {
  //     const response = await this.http.post<any>(this.apiUrl + `admins/list`, payload, {
  //       headers: headers,
  //     }).toPromise();

  //     return response.total
  //   } catch (error) {
  //     console.error('Error occurred:', error);
  //     throw error;  
  //   }
  // }
}
