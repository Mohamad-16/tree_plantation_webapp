import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'environments/environment';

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
  async getUserManagementRO(limit: number,index:number,searchBy: string|null|undefined, circle:string, division:string):  Promise<any> {                  
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });
      
    try {
      const response = await this.http.get<any>(this.apiUrl + `webAdmin/listAdmin?roleTypeId=2&index=${index}&limit=${limit}&searchBy=${searchBy?searchBy:''}&circle=${circle}&division=${division}` , {
        headers: headers,                                        
      }).toPromise();
      return response;
    } catch (error) {
      // Handle error here if needed
      console.error('Error adding nursery:', error);
      throw error; // Rethrow the error to be handled by the caller
    }
  }
}
