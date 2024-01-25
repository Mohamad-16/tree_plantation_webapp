// api.service.ts

import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'https://tsserver.hakunamatatatech.io/'; 
  public token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhZG1pbl9pZCI6IjE5IiwiaWF0IjoxNzA1NTYyODUxfQ.hnmWQPjjGkoapvF1llo4f0X9h1TxHjXVet16sZxg-f8'  

  constructor(private http: HttpClient) { }

  // GET request
  getDashboardDetails(): Observable<any> {

    
      const headers =  new HttpHeaders({ 'content-type': 'application/json',
    'Authorization':  `Bearer ${this.token}`})
    return this.http.get<any>(this.apiUrl + 'apiserver/web/dashboard',{headers:headers});
  }

  getSaplingDetails(): Observable<any> {

    
    const headers =  new HttpHeaders({ 'content-type': 'application/json',
  'Authorization':  `Bearer ${this.token}`})
  return this.http.get<any>(this.apiUrl + 'apiserver/web/saplingManagement?limit=10&offset=0&executed_status=Rejected&search_by=anand',{headers:headers});
}

  // POST request
  signUp(data: any): Observable<any> {
    const headers = { 'content-type': 'application/json'}  
    return this.http.post<any>(this.apiUrl + 'apiserver/web/signup', data,{'headers':headers});
  }

  // PUT request
  putData(id: number, data: any): Observable<any> {
    const putUrl = `${this.apiUrl}/${id}`;
    return this.http.put<any>(putUrl, data);
  }
}
