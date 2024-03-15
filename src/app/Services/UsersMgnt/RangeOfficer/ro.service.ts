import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from '@app/Services/Common/auth.service';
import { environment } from 'environments/environment';
import { catchError, throwError } from 'rxjs';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root'
})
export class RoService {
  private readonly encryptionKey = environment.securityKey;
  apiUrl = environment.baseApiUrl;
  private token: string = "";
  
  constructor(private http: HttpClient, private authservice: AuthService) {
    this.initToken();
  }

  initToken(): void {
    this.token = this.authservice.getAdminToken()
  }

  // Usermanagement ro module
  getUserManagementRO(limit: number, index: number, searchBy: string|null|undefined, circle: string, division: string): Observable<any> {                  
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });
      
    return this.http.get<any>(this.apiUrl + `webAdmin/listAdmin?roleTypeId=2&index=${index}&limit=${limit}&searchBy=${searchBy?searchBy:''}&circle=${circle}&division=${division}`, {
      headers: headers,                                        
    });
  }

  addRO(payload: any): Observable<any> {
    const headers = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.post<any>(this.apiUrl + `webAdmin/addRO`, payload, {
      headers: headers,
    });
  }

  editRO(payload: any, id: number): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.put<any>(`${this.apiUrl}webAdmin/editRO/${id}`, payload, { headers }).pipe(
      catchError((error) => {
        return throwError(error);
      })
    );
  }

  divisionbyRange(division: string): Observable<any> {                  
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });
      
    return this.http.get<any>(this.apiUrl + `user/rangeListByDivision?division=${division}`, {
      headers: headers,                                        
    });
    
  }
  
  getFieldOfficer(body: any): Observable<any> {
    const headers = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.post<any>(this.apiUrl + 'officerAreas/list', body, { headers: headers })
      .pipe(
        catchError(error => {
          return throwError(error); // Rethrow the error to be handled by the calling code
        })
      );
  }
}
