// api.service.ts

import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { BehaviorSubject, Observable, catchError, tap } from "rxjs";
import {
  QueryParam3,
  QueryParam,
  multiApproval,
  multiReject,
} from "./Interface/QueryParams/query-param";
import { QueryDeleteParam } from "./Interface/QueryParams/query-delete-param";
import CryptoJS from "crypto-js";
import { addDFO } from "./Interface/Dfo/addDFO";
import { addRO } from "./Interface/Ro/addRo";
import { createSchemes } from "./Interface/Schemes/createSchemes";
import { AuthService } from "./Services/Common/auth.service";

@Injectable({
  providedIn: "root",
})
export class ApiService {
  private apiUrl = "https://tsserver.hakunamatatatech.io/";

  constructor(private http: HttpClient, private authservice: AuthService) {
 
  }

 
  private currentTitleSubject = new BehaviorSubject<string>("");
  currentTitle$: Observable<string> = this.currentTitleSubject.asObservable();

  getApiUrl() {
    return this.apiUrl;
  }

  // active header name

  setCurrentTitle(title: string) {
    this.currentTitleSubject.next(title);
    const encryptedTitle = CryptoJS.AES.encrypt(
      title,
      "secret passphrase"
    ).toString();
    sessionStorage.setItem("activeMenu", encryptedTitle);
  }

  getCurrentTitle(): Observable<string> {
    return this.currentTitle$;
  }

  async updateSuperAdmin(payload: any, id: number): Promise<any> {
    

    try {
      const response = await this.http
        .put<any>(this.apiUrl + `admins/${id}`, payload)
        .toPromise();

      return response;
    } catch (error) {
      throw error;
    }
  }

  async getUpcomingschemes(): Promise<any> {
    

    try {
      const response = await this.http
        .get<any>(this.apiUrl + "webAdmin/monthSchemeList?district")
        .toPromise();

      // You can modify the response here if needed
      return response;
    } catch (error) {
      throw error; // Rethrow the error to be handled by the calling code
    }
  }

  async getSaplingRequest(): Promise<any> {
    

    try {
      const response = await this.http
        .get<any>(this.apiUrl + "webAdmin/monthRequestList?district")
        .toPromise();

      // You can modify the response here if needed
      return response;
    } catch (error) {
      throw error; // Rethrow the error to be handled by the calling code
    }
  }

  async getTotalUsers(body: any): Promise<any> {
    

    try {
      const response = await this.http
        .post<any>(this.apiUrl + "users/list", body)
        .toPromise();

      // You can modify the response here if needed
      return response;
    } catch (error) {
      throw error; // Rethrow the error to be handled by the calling code
    }
  }

  async getTotalSchemes(body: any): Promise<any> {
    

    try {
      const response = await this.http
        .post<any>(this.apiUrl + "schemes/list", body)
        .toPromise();

      // You can modify the response here if needed
      return response;
    } catch (error) {
      throw error; // Rethrow the error to be handled by the calling code
    }
  }

  async getSaplingPlanted(body: any): Promise<any> {
    

    try {
      const response = await this.http
        .post<any>(this.apiUrl + "plantings/list", body)
        .toPromise();

      // You can modify the response here if needed
      return response;
    } catch (error) {
      throw error; // Rethrow the error to be handled by the calling code
    }
  }

  // user management user api

  async getActiveFarmer(): Promise<any> {
    

    try {
      const response = await this.http
        .get<any>(this.apiUrl + "webAdmin/activeUserCount?userTypeId=3")
        .toPromise();

      // You can modify the response here if needed
      return response;
    } catch (error) {
      throw error; // Rethrow the error to be handled by the calling code
    }
  }

  async getActiveNGO(): Promise<any> {
    

    try {
      const response = await this.http
        .get<any>(this.apiUrl + "webAdmin/activeUserCount?userTypeId=2")
        .toPromise();

      // You can modify the response here if needed
      return response;
    } catch (error) {
      throw error; // Rethrow the error to be handled by the calling code
    }
  }

  async getActiveInd(): Promise<any> {
    

    try {
      const response = await this.http
        .get<any>(this.apiUrl + "webAdmin/activeUserCount?userTypeId=1")
        .toPromise();

      // You can modify the response here if needed
      return response;
    } catch (error) {
      throw error; // Rethrow the error to be handled by the calling code
    }
  }

  async getUsersList(body: any): Promise<any> {
    

    try {
      const response = await this.http
        .post<any>(this.apiUrl + "users/list", body)
        .toPromise();

      // You can modify the response here if needed
      return response;
    } catch (error) {
      throw error; // Rethrow the error to be handled by the calling code
    }
  }

  // delete api user management in user

  async updateUser(id: number, body: any): Promise<any> {
    

    const url = `${this.apiUrl}users/${id}`;

    try {
      const response = await this.http.put<any>(url, body).toPromise();

      // You can modify the response here if needed
      return response;
    } catch (error) {
      throw error; // Rethrow the error to be handled by the calling code
    }
  }

  // Usermanagement dfo api

  async getDFOList(
    limit: number,
    index: number,
    search_by: any | null | undefined
  ): Promise<any> {
    

    try {
      const response = await this.http
        .get<any>(
          this.apiUrl +
            `webAdmin/listAdmin?roleTypeId=1&index=${index}&limit=${limit}&searchBy=${
              search_by ? search_by : ""
            }` 
        )
        .toPromise();
      return response;
    } catch (error) {
      throw error;
    }
  }

  async isMailIdExistOrNot(payload: QueryParam): Promise<any> {
    

    try {
      const response = await this.http
        .post<any>(this.apiUrl + `admins/list`, payload)
        .toPromise();
      return response;
    } catch (error) {
      throw error;
    }
  }

  async getRODetails(id: number): Promise<any> {
    

    try {
      const response = await this.http
        .get<any>(this.apiUrl + `admins/${id}`)
        .toPromise();
      // console.log("DFO response",response);

      return response;
    } catch (error) {
      throw error;
    }
  }

  async editDFO(payload: addDFO, id: number): Promise<any> {
    

    try {
      const response = await this.http
        .put<any>(this.apiUrl + `webAdmin/editDFO/${id}`, payload)
        .toPromise();
      return response;
    } catch (error) {
      throw error;
    }
  }

  async deleteDFO(id: number): Promise<any> {
    

    try {
      const response = await this.http
        .delete<any>(this.apiUrl + `webAdmin/deleteAdmin/${id}`)
        .toPromise();
      return response;
    } catch (error) {
      throw error;
    }
  }
  // Change password
  async changePassword(payload: any, id: number): Promise<any> {
    

    try {
      const response = await this.http
        .put<any>(this.apiUrl + `webAdmin/changePassword/${id}`, {
        
          body: payload,
        })
        .toPromise();
      return response;
    } catch (error) {
      throw error;
    }
  }
  async getSablingListDetail(payload: QueryParam): Promise<any> {
    

    try {
      const response = await this.http
        .post<any>(this.apiUrl + `saplingRequestDetails/list`, payload)
        .toPromise();
      return response;
    } catch (error) {
      console.error("Error getting sapling list:", error);
      throw error;
    }
  }

  async getSaplingById(value: number): Promise<any> {
    

    try {
      const response = await this.http
        .get<any>(this.apiUrl + `saplingRequests/${value}`)
        .toPromise();
      // console.log(response,"response id scheme");

      return response;
    } catch (error) {
      console.error("Error get scheme by id:", error);
      throw error;
    }
  }

  async getPincodes(pincode: string): Promise<any> {
    

    try {
      const response = await this.http
        .get<any>(this.apiUrl + "pincodes/" + pincode)
        .toPromise();

      // You can modify the response here if needed
      return response;
    } catch (error) {
      throw error; // Rethrow the error to be handled by the calling code
    }
  }

  async getNurseryById(value: number): Promise<any> {
    

    try {
      const response = await this.http
        .get<any>(this.apiUrl + `nurseries/${value}`)
        .toPromise();

      return response;
    } catch (error) {
      console.error("Error get nursery by id:", error);
      throw error;
    }
  }

  async getNurserySaplingList(payload: QueryParam): Promise<any> {
    

    try {
      const response = await this.http
        .post<any>(this.apiUrl + `nurserySaplings/list`, payload)
        .toPromise();
      // console.log(response,"response id scheme");

      return response;
    } catch (error) {
      console.error("Error get scheme by id:", error);
      throw error;
    }
  }
  async emailcheck(payload: QueryParam): Promise<any> {
    
    try {
      const response = await this.http
        .post<any>(this.apiUrl + `admins/list`, payload)
        .toPromise();
      return response;
    } catch (error) {
      console.error("Error while getemailcheck");
      throw error;
    }
  }

  getDistricts(): Observable<any> {
    
    return this.http.get<any>(this.apiUrl + `apiserver/web/getDistricts`  );
  }

  getFliterUser(value: any): Observable<any> {
    
    return this.http.get<any>(
      this.apiUrl +
        `apiserver/web/userManagement?role_type_id=4&limit=2&offset=0&search_by=${value}`
      
    );
  }
  getFliterRO(value: any): Observable<any> {
    
    return this.http.get<any>(
      this.apiUrl +
        `apiserver/web/userManagement?role_type_id=2&limit=2&offset=0&search_by=${value}`
      
    );
  }

  async userROareaDelete(id: any, body: any): Promise<any> {
    

    try {
      const response = await this.http
        .delete<any>(this.apiUrl + `officerAreas/${id}`, {
          
          body: body,
        })
        .toPromise();

      return response;
    } catch (error) {
      throw error;
    }
  }

  getFliterAdmin(
    role_type_id: number,
    limit: number,
    offset: number,
    search_by: any,
    search_role_type_id: number
  ): Observable<any> {
    
    return this.http.get<any>(
      this.apiUrl +
        `apiserver/web/userManagement?role_type_id=${role_type_id}&limit=${limit}&offset=${offset}&search_by=${search_by}&search_role_type_id=${
          search_role_type_id ? search_role_type_id : ""
        }`,
      
    );
  }
  getRole(): Observable<any> {
    
    return this.http.get<any>(
      this.apiUrl +
        'crud/public/roles?fields[roles]=role_id,role,is_active&timezone=Asia/kolkata&filters={"field":"role_id","operator":"equal","value":1}',
     
    );
  }

  async getSaplingsTableList(payload: any): Promise<any> {
    

    try {
      const response = await this.http
        .post(this.apiUrl + `saplingRequests/list`, payload)
        .toPromise();
      return response;
    } catch (error) {
      console.error("Error adding nursery:", error);
      throw error;
    }
  }

  async getSablingsList(payload: QueryParam): Promise<any> {
    

    try {
      const response = await this.http
        .post<any>(this.apiUrl + `saplings/list`, payload)
        .toPromise();
      return response;
    } catch (error) {
      console.error("Error in get sabling list:", error);
      throw error;
    }
  }


  async filtercircledivisionrange(payload: QueryParam3): Promise<any> {
    

    try {
      const response = await this.http
        .post<any>(this.apiUrl + `webAdmin/sapReqList`, payload)
        .toPromise();
      return response;
    } catch (error) {
      console.error("Error in get sabling list:", error);
      throw error;
    }
  }
 

  getlogin(payload1: any): Observable<any> {
    return this.http.post<any>(this.apiUrl + "webAdmin/adminlogin", payload1);
  }
  getforgetpassword(payload1: any): Observable<any> {
    return this.http
      .post<any>(this.apiUrl + "webAdmin/forgotPassword", payload1)
      .pipe(
        tap((response: any) => {
         
        }),
        catchError((error) => {
          console.error("API error:", error);
          throw error; 
        })
      );
  }

  async getPincodeDistrictAreaList(value: number): Promise<any> {
    

    try {
      const response = await this.http
        .get<any>(this.apiUrl + `pincodes/${value}`)
        .toPromise();
      return response;
    } catch (error) {
      console.error("Error getting distrist & area list:", error);
      throw error;
    }
  }

  async deleteRO(payload: any, id: number): Promise<any> {
    

    try {
      const response = await this.http
        .delete<any>(this.apiUrl + `webAdmin/deleteAdmin/${id}`, {
          body: payload,
        })
        .toPromise();

      return response;
    } catch (error) {
      throw error;
    }
  }

  getUserManagementDetails(
    role_type_id: number,
    limit: number,
    offset: number,
    search_by: any | null | undefined,
    search_role_type_id: number | undefined
  ): Observable<any> {
    
    return this.http.get<any>(
      this.apiUrl + `webAdmin/listAdmin?roleTypeId=2&index=0&limit=10&searchBy`
   
    );
  }

 

  getRoDetails(area: string, pincode: string): Observable<any> {
    

    return this.http.get(
      this.apiUrl +
        `crud/public/officer_areas?fields[officer_areas]=officer_area_id,pincode,area,district&timezone=Asia/kolkata&fields[admins]=user_name&filters={"aggregator": "and","conditions": [{"field": "officer_areas.pincode","operator": "equal","value": 626001},{"field": "officer_areas.area","operator": "equal","value":${area} },{"field": "admins.is_active","operator": "equal","value":true },{"field": "admins.is_deleted","operator": "equal","value":false}]}`
    );
  }

 
  addSaplings(payload: any) {
    
    return this.http.post(this.apiUrl + `saplings/list`, payload);
  }

  // PUT request
  putData(id: number, data: any): Observable<any> {
    const putUrl = `${this.apiUrl}/${id}`;
    return this.http.put<any>(putUrl, data);
  }

  // Get Admin Details by id

  getAdminDetailsById(id: number): Observable<any> {
    const getUrl = `${this.apiUrl}crud/public/admins/${id}`;

    return this.http.get<any>(getUrl);
  }

  // Image upload
  async uploadImage(imageFile: File): Promise<any> {
    try {
      const formData = new FormData();
      formData.append("files", imageFile);

      const response = await this.http
        .post<any>(this.apiUrl + "webAdmin/imageUpload", formData)
        .toPromise();
      return response;
    } catch (error) {
      console.error("Error uploading image:", error);
      throw error; // Propagate the error back to the caller
    }
  }

  // Multiple image upload
  async uploadImages(imageFiles: FileList): Promise<any> {
    const formData = new FormData();
    for (let i = 0; i < imageFiles.length; i++) {
      formData.append("files", imageFiles[i]);
    }
    try {
      const response = await this.http
        .post<any>(this.apiUrl + "webAdmin/multiImageUpload", formData)
        .toPromise();
      return response;
    } catch (error) {
      throw error;
    }
  }

  // advance request
  async getadvanceRequest(payload1: QueryParam): Promise<any> {
    

    try {
      const response = await this.http
        .post<any>(this.apiUrl + `saplingRequests/list`, payload1)
        .toPromise();

      return response;
    } catch (error) {
      // Handle error here if needed
      console.error("Error adding sapling:", error);
      throw error; // Rethrow the error to be handled by the caller
    }
  }
  async getfilterdivision(circle: string): Promise<any> {
    

    try {
      const response = await this.http
        .get<any>(
          `${this.apiUrl}webAdmin/divisionListByCircle?circle=${circle}`
        )
        .toPromise();

      // You can modify the response here if needed
      return response;
    } catch (error) {
      throw error; // Rethrow the error to be handled by the calling code
    }
  }

  async getfiltercircle(): Promise<any> {
    

    try {
      const response = await this.http
        .get<any>(this.apiUrl + "webAdmin/divisionList")
        .toPromise();

      // You can modify the response here if needed
      return response;
    } catch (error) {
      throw error; // Rethrow the error to be handled by the calling code
    }
  }

  async getfilterrange(division: string): Promise<any> {
    

    try {
      const response = await this.http
        .get<any>(
          this.apiUrl + `user/rangeListByDivision?division=${division}`
        )
        .toPromise();

      // You can modify the response here if needed
      return response;
    } catch (error) {
      throw error; // Rethrow the error to be handled by the calling code
    }
  }
}
