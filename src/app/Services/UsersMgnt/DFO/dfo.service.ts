import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { addDFO, editDFO } from "@app/Interface/Dfo/addDFO";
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

  constructor(private http: HttpClient) {}

  getDFOList(
    limit: number | null,
    index: number | null,
    search_by: any | null,
    // circle: string | null,
    // division: string | null
  ): Observable<any> {
    const searchByParam = search_by ?? "";
    // const circleParam = circle ?? "";
    // const divisionParam = division ?? "";

    return this.http.get<any>(
      this.apiUrl +
        `webAdmin/listAdmin?roleTypeId=1&index=${index}&limit=${limit}&searchBy=${searchByParam}`
    );
  }

  createDFO(payload: addDFO): Observable<any> {
    return this.http.post<any>(this.apiUrl + `webAdmin/addDFO`, payload);
  }

  getDFODetails(id: number): Observable<any> {
    return this.http.get<any>(this.apiUrl + `admins/${id}`);
  }

  getDFODistrictDetail(district : string): Observable<any>{
    return this.http.get<any>(this.apiUrl + `webAdmin/districtList?district=${district}`);
  }

  updateDFO(payload: editDFO, id: number): Observable<any> {
    return this.http.put<any>(this.apiUrl + `webAdmin/editDFO/${id}`, payload);
  }

  deleteDFO(id: number): Observable<any> {
    return this.http.delete<any>(this.apiUrl + `webAdmin/deleteAdmin/${id}`);
  }

  updateDFOStatus(payload: statusUpdate, id: number): Observable<any> {
    return this.http.put<any>(this.apiUrl + `admins/${id}`, payload);
  }

  isEmailExist(payload: any): Observable<any> {
    return this.http.post<any>(this.apiUrl + `admins/list`, payload);
  }
}
