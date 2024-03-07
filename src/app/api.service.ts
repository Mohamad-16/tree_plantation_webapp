// api.service.ts

import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
<<<<<<< HEAD
import { Observable } from "rxjs";
import { BehaviorSubject, catchError, tap } from "rxjs";
import CryptoJS from 'crypto-js';
=======
import { BehaviorSubject, Observable, catchError, tap } from "rxjs";
import { QueryParam, multiApproval, multiReject } from "./Interface/QueryParams/query-param";
import { QueryDeleteParam } from "./Interface/QueryParams/query-delete-param";
import CryptoJS from 'crypto-js';
import { addDFO } from "./Interface/Dfo/addDFO";
import { addRO } from "./Interface/Ro/addRo";
import { createSchemes } from "./Interface/Schemes/createSchemes";
import { AuthService } from "./Services/Common/auth.service";
>>>>>>> working

@Injectable({
  providedIn: "root",
})
export class ApiService {
  deleteUser(id: any, dltData: { is_deleted: boolean; updated_by: number; updated_on: string; }) {
    throw new Error("Method not implemented.");
  }
  resetPassword(payload: { email: any; newPassword: any; }) {
    throw new Error('Method not implemented.');
  }

  private token: string = ''
  private apiUrl = "https://tsserver.hakunamatatatech.io/";

  constructor(private http: HttpClient, private authservice: AuthService) {

<<<<<<< HEAD
  private currentTitleSubject = new BehaviorSubject<string>('');
  currentTitle$: Observable<string> = this.currentTitleSubject.asObservable();


// dashboard GET request

getDashboardUserCount(): Observable<any> {
  const headers = new HttpHeaders({
    "content-type": "application/json",
    Authorization: `Bearer ${this.token}`,
  });
  return this.http.get<any>(this.apiUrl + "users/list", {
    headers: headers,
  });
}


setCurrentTitle(title: string) {
  this.currentTitleSubject.next(title);
  const encryptedTitle = CryptoJS.AES.encrypt(title, 'secret passphrase').toString();
  localStorage.setItem('activeMenu', encryptedTitle);
}

getCurrentTitle(): Observable<string> {
  return this.currentTitle$;
}








  // GET request
  getDashboardDetails(): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });
    return this.http.get<any>(this.apiUrl + "apiserver/web/dashboard", {
      headers: headers,
    });
  }
  
  // GET request
  getDashboardschemes(): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });
    return this.http.get<any>(this.apiUrl + "webAdmin/monthSchemeList?district", {
      headers: headers,
    });
=======
   this.token= "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhZG1pbklkIjoiMzMiLCJpYXQiOjE3MDkwMjcxNjZ9.EOVO1H_TI1gNS4augvO1ly3j21e1cmHTrAnZAzE8nvY";
>>>>>>> working
  }

  private currentTitleSubject = new BehaviorSubject<string>('');
  currentTitle$: Observable<string> = this.currentTitleSubject.asObservable();


  getApiUrl(){
    return this.apiUrl
  }


  // active header name

  setCurrentTitle(title: string) {
    this.currentTitleSubject.next(title);
    const encryptedTitle = CryptoJS.AES.encrypt(title, 'secret passphrase').toString();
    sessionStorage.setItem('activeMenu', encryptedTitle);
  }

  getCurrentTitle(): Observable<string> {
    return this.currentTitle$;
  }


  async updateSuperAdmin(payload :any,id : number): Promise<any>{
    const headers = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.put<any>(this.apiUrl + `admins/${id}` ,payload, {
        headers: headers,
      }).toPromise();

      return response;
    } catch (error) {
      throw error; 
    }
  }


  async getUpcomingschemes(): Promise<any> {
    const headers = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.get<any>(this.apiUrl + 'webAdmin/monthSchemeList?district', {
        headers: headers,
      }).toPromise();

      // You can modify the response here if needed
      return response;
    } catch (error) {
      throw error; // Rethrow the error to be handled by the calling code
    }
  }

  async getSaplingRequest(): Promise<any> {
    const headers = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.get<any>(this.apiUrl + 'webAdmin/monthRequestList?district', {
        headers: headers,
      }).toPromise();

      // You can modify the response here if needed
      return response;
    } catch (error) {
      throw error; // Rethrow the error to be handled by the calling code
    }
  }

  async getTotalUsers(body: any): Promise<any> {
    const headers = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.post<any>(this.apiUrl + 'users/list', body, {
        headers: headers,
      }).toPromise();

      // You can modify the response here if needed
      return response;
    } catch (error) {
      throw error; // Rethrow the error to be handled by the calling code
    }
  }

  async getTotalSchemes(body: any): Promise<any> {
    const headers = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.post<any>(this.apiUrl + 'schemes/list', body, {
        headers: headers,
      }).toPromise();

      // You can modify the response here if needed
      return response;
    } catch (error) {
      throw error; // Rethrow the error to be handled by the calling code
    }
  }

  async getSaplingPlanted(body: any): Promise<any> {
    const headers = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.post<any>(this.apiUrl + 'plantings/list', body, {
        headers: headers,
      }).toPromise();

      // You can modify the response here if needed
      return response;
    } catch (error) {
      throw error; // Rethrow the error to be handled by the calling code
    }
  }

  // user management user api 

  async getActiveFarmer(): Promise<any> {
    const headers = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.get<any>(this.apiUrl + 'webAdmin/activeUserCount?userTypeId=3', {
        headers: headers,
      }).toPromise();

      // You can modify the response here if needed
      return response;
    } catch (error) {
      throw error; // Rethrow the error to be handled by the calling code
    }
  }

  async getActiveNGO(): Promise<any> {
    const headers = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.get<any>(this.apiUrl + 'webAdmin/activeUserCount?userTypeId=2', {
        headers: headers,
      }).toPromise();

      // You can modify the response here if needed
      return response;
    } catch (error) {
      throw error; // Rethrow the error to be handled by the calling code
    }
  }

  async getActiveInd(): Promise<any> {
    const headers = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.get<any>(this.apiUrl + 'webAdmin/activeUserCount?userTypeId=1', {
        headers: headers,
      }).toPromise();

      // You can modify the response here if needed
      return response;
    } catch (error) {
      throw error; // Rethrow the error to be handled by the calling code
    }
  }

  async getUsersList(body: any): Promise<any> {
    const headers = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.post<any>(this.apiUrl + 'users/list', body, {
        headers: headers,
      }).toPromise();

      // You can modify the response here if needed
      return response;
    } catch (error) {
      throw error; // Rethrow the error to be handled by the calling code
    }
  }

  // delete api user management in user

  async updateUser(id: number, body: any): Promise<any> {
    const headers = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.token}`,
    });

    const url = `${this.apiUrl}users/${id}`;

    try {
      const response = await this.http.put<any>(url, body, {
        headers: headers,
      }).toPromise();

      // You can modify the response here if needed
      return response;
    } catch (error) {
      throw error; // Rethrow the error to be handled by the calling code
    }
  }

  // Usermanagement dfo api


  async getDFOList(limit: number, index: number, search_by: any | null | undefined): Promise<any> {
    const headers = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.get<any>(this.apiUrl + `webAdmin/listAdmin?roleTypeId=1&index=${index}&limit=${limit}&searchBy=${search_by ? search_by : ""}`, {
        headers: headers,
      }).toPromise();
      return response;
    } catch (error) {
      throw error;
    }
  }

  async isMailIdExistOrNot(payload: QueryParam): Promise<any> {
    const headers = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.post<any>(this.apiUrl + `admins/list`, payload, {
        headers: headers,
      }).toPromise();
      return response;
    } catch (error) {
      throw error;
    }
  }

  async addDFO(payload: addDFO): Promise<any> {
    const headers = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.post<any>(this.apiUrl + `webAdmin/addDFO`, payload, {
        headers: headers,
      }).toPromise();
      return response;
    } catch (error) {
      throw error;
    }
  }

  // async getGetDetails()
  async getDFODetails(id: number): Promise<any> {
    const headers = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.get<any>(this.apiUrl + `admins/${id}`, {
        headers: headers,
        
      }).toPromise();
      // console.log("DFO response",response);
      
      return response;
    } catch (error) {
      throw error;
    }
  }
  async getRODetails(id: number): Promise<any> {
    const headers = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.get<any>(this.apiUrl + `admins/${id}`, {
        headers: headers,
        
      }).toPromise();
      // console.log("DFO response",response);
      
      return response;
    } catch (error) {
      throw error;
    }
  }



  async editDFO(payload: addDFO, id: number): Promise<any> {
    const headers = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.put<any>(this.apiUrl + `webAdmin/editDFO/${id}`, payload, {
        headers: headers,
      }).toPromise();
      return response;
    } catch (error) {
      throw error;
    }
  }
  async editRO(payload: addRO, id: number): Promise<any> {
    const headers = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.put<any>(this.apiUrl + `webAdmin/editRO/${id}`, payload, {
        headers: headers,
      }).toPromise();
      return response;
    } catch (error) {
      throw error;
    }
  }

  async deleteDFO(id: number): Promise<any> {
    const headers = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.delete<any>(this.apiUrl + `webAdmin/deleteAdmin/${id}`,  {
        headers: headers,
      }).toPromise();
      return response;
    } catch (error) {
      throw error;
    }
  }
// Change password
  async changePassword(payload: any, id: number): Promise<any> {
    const headers = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.put<any>(this.apiUrl + `webAdmin/changePassword/${id}`, {
        headers: headers,
        body: payload
      }).toPromise();
      return response;
    } catch (error) {
      throw error;
    }
  }
  async getSablingListDetail(payload: QueryParam): Promise<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.post<any>(this.apiUrl + `saplingRequestDetails/list`, payload, {
        headers: headers,
      }).toPromise();
      return response;
    } catch (error) {
      console.error('Error getting sapling list:', error);
      throw error; 
    }
  }



  async getSaplingById(value: number): Promise<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.get<any>(this.apiUrl + `saplingRequests/${value}`, {
        headers: headers,
      }).toPromise();
      // console.log(response,"response id scheme");
      
      return response;
    } catch (error) {
      console.error('Error get scheme by id:', error);
      throw error;  
    }
  }




// Usermanagement ro module
  async getUserManagementRO(limit: number,index:number,searchBy: string|null|undefined):  Promise<any> {                  
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });
      
    try {
      const response = await this.http.get<any>(this.apiUrl + `webAdmin/listAdmin?roleTypeId=2&index=${index}&limit=${limit}&searchBy=${searchBy?searchBy:''}` , {
        headers: headers,
      }).toPromise();
      return response;
    } catch (error) {
      // Handle error here if needed
      console.error('Error adding nursery:', error);
      throw error; // Rethrow the error to be handled by the caller
    }
  }

  // nursery management api

  async getNurseryList(body: any): Promise<any> {
    const headers = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.post<any>(this.apiUrl + 'nurseries/list', body, {
        headers: headers,
      }).toPromise();

      // You can modify the response here if needed
      return response;
    } catch (error) {
      throw error; // Rethrow the error to be handled by the calling code
    }
  }

  async getPincodes(pincode: string): Promise<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.get<any>(this.apiUrl + 'pincodes/' + pincode, {
        headers: headers,
      }).toPromise();

      // You can modify the response here if needed
      return response;
    } catch (error) {
      throw error; // Rethrow the error to be handled by the calling code
    }

  }

  async getFieldOfficer(body: any): Promise<any> {
    const headers = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.post<any>(this.apiUrl + 'officerAreas/list', body, {
        headers: headers,
      }).toPromise();

      // You can modify the response here if needed
      return response;
    } catch (error) {
      throw error; // Rethrow the error to be handled by the calling code
    }
  }

  async addNursery(body: any): Promise<any> {
    const headers = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.post<any>(this.apiUrl + 'webAdmin/nurseryAdd', body, {
        headers: headers,
      }).toPromise();

      // You can modify the response here if needed
      return response;
    } catch (error) {
      throw error; // Rethrow the error to be handled by the calling code
    }
  }

  async nurseryUpdate(id: any, body: any): Promise<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.put<any>(this.apiUrl + `nurseries/${id}`, body, {
        headers: headers,
      }).toPromise();

      return response;
    } catch (error) {
      throw error;
    }
  }

  async getNurseryById(value: number): Promise<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.get<any>(this.apiUrl + `nurseries/${value}`, {
        headers: headers,
      }).toPromise();
      
      return response;
    } catch (error) {
      console.error('Error get nursery by id:', error);
      throw error;  
    }
  }

  async getNurserySaplingList(payload: QueryParam): Promise<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.post<any>(this.apiUrl + `nurserySaplings/list`, payload,{
        headers: headers,
      }).toPromise();
      // console.log(response,"response id scheme");
      
      return response;
    } catch (error) {
      console.error('Error get scheme by id:', error);
      throw error;  
    }
  }
  async emailcheck(payload:QueryParam):Promise<any>{
    const headers = new HttpHeaders({
      "content-type":"application/json",
      Authorization:`Bearer ${this.token}`,
    });
    try{
      const response = await this.http.post<any>(this.apiUrl + `admins/list`,payload,{
        headers:headers,
      }).toPromise();
      return response;
    }catch(error){
      console.error('Error while getemailcheck');
      throw error;
    }
  }

  async nurseryDelete(id: number): Promise<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.delete<any>(this.apiUrl + 'webAdmin/deleteNursery/' + id, {
        headers: headers,
      }).toPromise();

      return response;
    } catch (error) {
      throw error;
    }
  }



  getDistricts(): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });
    return this.http.get<any>(
      this.apiUrl + `apiserver/web/getDistricts`,
      {
        headers: headers,
      }
    );
  }

  getFliterUser(value: any): Observable<any> {
<<<<<<< HEAD
    // console.log("value_for_Filter", value);
=======
>>>>>>> working

    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });
    return this.http.get<any>(
      this.apiUrl + `apiserver/web/userManagement?role_type_id=4&limit=2&offset=0&search_by=${value}`,
      {
        headers: headers,
      }
    );

  }
  getFliterRO(value: any): Observable<any> {
<<<<<<< HEAD
    // console.log("value_for_Filter", value);
=======
>>>>>>> working

    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });
    return this.http.get<any>(
      this.apiUrl + `apiserver/web/userManagement?role_type_id=2&limit=2&offset=0&search_by=${value}`,
      {
        headers: headers,
      }
    );

  }

  async userROareaDelete(id: any, body: any): Promise<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.delete<any>(this.apiUrl +`officerAreas/${id}`, {
        headers: headers,
        body: body
      }).toPromise();

      return response;
    } catch (error) {
      throw error;
    }
  }

  getFliterAdmin(role_type_id: number, limit: number, offset: number, search_by: any, search_role_type_id: number): Observable<any> {
<<<<<<< HEAD
    // console.log("value_for_Filter", search_by);
=======
>>>>>>> working

    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });
    return this.http.get<any>(
      this.apiUrl + `apiserver/web/userManagement?role_type_id=${role_type_id}&limit=${limit}&offset=${offset}&search_by=${search_by}&search_role_type_id=${search_role_type_id ? search_role_type_id : ""}`,
      {
        headers: headers,
      }
    );

  }
  getRole(): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });
    return this.http.get<any>(
      this.apiUrl + 'crud/public/roles?fields[roles]=role_id,role,is_active&timezone=Asia/kolkata&filters={"field":"role_id","operator":"equal","value":1}',
      {
        headers: headers,
      }
    );
  }


  async getSaplingsTableList(payload: any): Promise<any>  {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.post(this.apiUrl + `saplingRequests/list`, payload, {
        headers: headers,
      }).toPromise();
      return response;
    } catch (error) {

      console.error('Error adding nursery:', error);
      throw error;
    }
  }
 
  async getSablingsList(payload: QueryParam): Promise<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.post<any>(this.apiUrl + `saplings/list`, payload, {
        headers: headers,
      }).toPromise();
      return response;
    } catch (error) {
      console.error('Error in get sabling list:', error);
      throw error; 
    }
  }


  async multiApproval(payload: multiApproval): Promise<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.post<any>(this.apiUrl + `webAdmin/multiApproved`, payload, {
        headers: headers,
      }).toPromise();
      return response;
    } catch (error) {
      console.error('Error in get sabling list:', error);
      throw error; 
    }
  }
  async multiReject(payload: multiReject): Promise<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.post<any>(this.apiUrl + `webAdmin/multiRejected`, payload, {
        headers: headers,
      }).toPromise();
      return response;
    } catch (error) {
      console.error('Error in get sabling list:', error);
      throw error; 
    }
  }
  async multiTransfertoRO(payload: multiApproval): Promise<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.post<any>(this.apiUrl + `webAdmin/multiTranferToRO`, payload, {
        headers: headers,
      }).toPromise();
      return response;
    } catch (error) {
      console.error('Error in get sabling list:', error);
      throw error; 
    }
  }
  // async getUserManagementRO(): Promise<any> {
  //   const headers = new HttpHeaders({
  //     'content-type': 'application/json',
  //     Authorization: `Bearer ${this.token}`,
  //   });

  //   try {
  //     const response = await this.http.get<any>(this.apiUrl + 'webAdmin/listAdmin?roleTypeId=2&index=0&limit=10&search', {
  //       headers: headers,
  //     }).toPromise();
      
  //     // You can modify the response here if needed
  //     return response;
  //   } catch (error) {
  //     console.log("error in this");
      
  //     throw error; // Rethrow the error to be handled by the calling code
  //   }
  // }
 
  getlogin(payload1: any): Observable<any> {
    return this.http.post<any>(this.apiUrl + 'webAdmin/adminlogin', payload1);
  }
  getforgetpassword(payload1: any): Observable<any> {
    return this.http.post<any>(this.apiUrl + 'webAdmin/forgotPassword', payload1)
      .pipe(
        tap((response: any) => {
          // console.log('API response:', response);
        }),
        catchError(error => {
          console.error('API error:', error);
          throw error; // Rethrow the error to propagate it to the caller
        })
      );
  }
 


  async getPincodeDistrictAreaList(value: number): Promise<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.get<any>(this.apiUrl + `pincodes/${value}`, {
        headers: headers,
      }).toPromise();
      return response;
    } catch (error) {
      console.error('Error getting distrist & area list:', error);
      throw error; 
    }
  }


  async deleteRO(payload:any, id: number): Promise<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.delete<any>(this.apiUrl + `webAdmin/deleteAdmin/${id}`, {
        headers: headers,
        body: payload
      }).toPromise();

      return response;
    } catch (error) {
      throw error;
    }
  }


  getUserManagementDetails(role_type_id: number, limit: number, offset: number, search_by: any | null | undefined, search_role_type_id: number | undefined): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });
    return this.http.get<any>(this.apiUrl + `webAdmin/listAdmin?roleTypeId=2&index=0&limit=10&searchBy`, {
      headers: headers,
    });
  }





 
  // getUserManagementRO(): Observable<any> {
  //   const headers = new HttpHeaders({
  //     "content-type": "application/json",
  //     Authorization: `Bearer ${this.token}`,
  //   });
  //   return this.http.get<any>(this.apiUrl + "getUserManagementRO", {
  //     headers: headers,
  //   });
  // }


<<<<<<< HEAD
  getUserManagementDetails(role_type_id: number, limit: number, offset: number, search_by: any | null|undefined, search_role_type_id: number | undefined): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });
    // console.log("Get_User_list_BY,Roleid", role_type_id, limit, offset);
    return this.http.get<any>(this.apiUrl + `apiserver/web/userManagement?role_type_id=${role_type_id}&limit=${limit}&offset=${offset}&search_by=${search_by ? search_by : ""}&search_role_type_id=${search_role_type_id ? search_role_type_id : ""}`, {
      headers: headers,
    });
  }
  // getUserManagementAdminDetails(): Observable<any> {
  //   const headers = new HttpHeaders({
  //     "content-type": "application/json",
  //     Authorization: `Bearer ${this.token}`,
  //   });


  //   return this.http.get(this.apiUrl + `apiserver/web/userManagement?role_type_id=1&limit=2&offset=0&search_by=&search_role_type_id=`, {
  //     headers: headers,
  //   })
=======
  // getlogin(payload1: any): Observable<any> {
  //   return this.http.post<any>(this.apiUrl + 'webAdmin/adminlogin', payload1);
>>>>>>> working
  // }


  getRoDetails(area: string, pincode: string): Observable<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });
<<<<<<< HEAD
    // console.log(area, 'aresssss');
=======
>>>>>>> working

    return this.http.get(this.apiUrl + `crud/public/officer_areas?fields[officer_areas]=officer_area_id,pincode,area,district&timezone=Asia/kolkata&fields[admins]=user_name&filters={"aggregator": "and","conditions": [{"field": "officer_areas.pincode","operator": "equal","value": 626001},{"field": "officer_areas.area","operator": "equal","value":${area} },{"field": "admins.is_active","operator": "equal","value":true },{"field": "admins.is_deleted","operator": "equal","value":false}]}`, {
      headers: headers,
    })
  }


  addAdmin(payload: any) {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });
    return this.http.post(this.apiUrl + `apiserver/web/addAdmin`, {
      headers: headers,
    })
  }
  addSaplings(payload: any) {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });
    return this.http.post(this.apiUrl + `saplings/list`, payload, {
      headers: headers,
    })
  }




  // PUT request
  putData(id: number, data: any): Observable<any> {
    const putUrl = `${this.apiUrl}/${id}`;
    return this.http.put<any>(putUrl, data);
  }




  // Get Admin Details by id

  getAdminDetailsById(id: number): Observable<any> {
    const getUrl = `${this.apiUrl}crud/public/admins/${id}`;

    return this.http.get<any>(getUrl)
  }















  // Image upload
  async uploadImage(imageFile: File): Promise<any> {
    try {
      const formData = new FormData();
      formData.append('files', imageFile);

      const response = await this.http.post<any>(this.apiUrl + 'webAdmin/imageUpload', formData).toPromise();
      return response;
    } catch (error) {
      console.error('Error uploading image:', error);
      throw error; // Propagate the error back to the caller
    }
  }

  
  // Multiple image upload
  async uploadImages(imageFiles: FileList): Promise<any> {
    const formData = new FormData();
    for (let i = 0; i < imageFiles.length; i++) {
      formData.append('files', imageFiles[i]);
    }
    try {
      const response = await this.http.post<any>(this.apiUrl + 'webAdmin/multiImageUpload', formData).toPromise();
      return response;
    } catch (error) {
      throw error;
    }
  }
  async addRO(payload: addRO): Promise<any> {
    const headers = new HttpHeaders({
      'content-type': 'application/json',
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.post<any>(this.apiUrl + `webAdmin/addRO`, payload, {
        headers: headers,
      }).toPromise();
      return response;
    } catch (error) {
      throw error;
    }
  }







  // advance request 
  async getadvanceRequest(payload1: QueryParam): Promise<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });
  
    try {
      const response = await this.http.post<any>(this.apiUrl + `saplingRequests/list`, payload1, {
        headers: headers,
      }).toPromise();
  
        
      return response;
    } catch (error) {
      // Handle error here if needed
      console.error('Error adding sapling:', error);
      throw error; // Rethrow the error to be handled by the caller
    }
  }
  
}
