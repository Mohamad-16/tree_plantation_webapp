import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Policy } from '@app/Interface/Policy/policy';
import { environment } from 'environments/environment';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PolicyService {
  constructor(private http: HttpClient) { }

  getPolicyData(): Observable<Policy> {
    const apiUrl = `${environment.baseApiUrl}user/privacyPolicy`;
    console.log('Policy service API URL:', apiUrl);
    return this.http.get<Policy>(apiUrl).pipe(
      catchError(error => {
        console.error('Policy service error:', error);
        return throwError(() => error);
      })
    );
  }
}