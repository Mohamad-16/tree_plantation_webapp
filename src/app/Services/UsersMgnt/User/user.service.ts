import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AuthService } from '@app/Services/Common/auth.service';
import { environment } from 'environments/environment';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  apiUrl = environment.baseApiUrl;
  token:any;
  constructor(private http: HttpClient, private authservice: AuthService) {
    // this.token = this.authservice.getUserData()?.token;
    this.token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhZG1pbklkIjoiMzMiLCJpYXQiOjE3MTAyMjc3MDd9.j2SrMFtPLftiRfDaNUJYz3KdEaRIPQPexMo894owzN0"
  }

  getUserDetils(id: number): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.get<any>(this.apiUrl + `users/${id}`, {
      headers: headers,
    });

  }

  UserRODFODetils(id: number): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.get<any>(this.apiUrl + `admins/${id}`, {
      headers: headers,
    });

  }
  UserRODFODetilsfitler(id: number): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    return this.http.get<any>(this.apiUrl + `admins/${id}`, {
      headers: headers,
    });

  }
}
