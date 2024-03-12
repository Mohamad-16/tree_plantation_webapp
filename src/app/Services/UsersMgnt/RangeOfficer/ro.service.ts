import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { addRO } from '@app/Interface/Ro/addRo';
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
  constructor(private http: HttpClient) { 
    this.token =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhZG1pbklkIjoiNjciLCJpYXQiOjE3MTAwNTQzOTB9.1vIIgKoQnyXV69Ss_Fcb8OJgHhWwC_ezxRmc05akcdI";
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
  
}
