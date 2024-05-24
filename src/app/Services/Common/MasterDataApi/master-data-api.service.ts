import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "environments/environment";
import { Observable } from "rxjs";
import { changePassword } from "@app/Interface/Common/changePassword";

@Injectable({
  providedIn: "root",
})
export class MasterDataApiService {
  private readonly encryptionKey = environment.securityKey;
  private readonly apiUrl = environment.baseApiUrl;

  constructor(private http: HttpClient) { }

  getCircleList(): Observable<any> {
    return this.http.get<any>(this.apiUrl + "webAdmin/circleList");
  }

  getDivisionList(): Observable<any> {
    return this.http.get<any>(this.apiUrl + "webAdmin/divisionList");
  }

  getCircleListByDistrictNursery(district: any): Observable<any> {
    return this.http.get<any>(
      this.apiUrl + `webAdmin/circleListByDistrict?district=${district}`
    );
  }

  getCircleListByDistrict(): Observable<any> {
    return this.http.get<any>(
      this.apiUrl + `webAdmin/circleListByDistrict`
    );
  }

  getDivisionListByCircle(district: string, circle: string): Observable<any> {
    return this.http.get<any>(
      this.apiUrl + `webAdmin/divisionListByCircle?district=${district}&circle=${circle}`
    );
  }

  getRangeListByDivision(district: string, division: string): Observable<any> {
    return this.http.get<any>(
      this.apiUrl + `user/rangeListByDivision?district=${district}&division=${division}`
    );
  }

  changePassword(payload: changePassword, adminId: number): Observable<any> {
    return this.http.post<any>(
      this.apiUrl + `/webAdmin/changePassword/${adminId}`,
      payload
    );
  }

  getDistrictDetail(): Observable<any> {
    return this.http.get<any>(this.apiUrl + `webAdmin/districtList`);
  }
}
