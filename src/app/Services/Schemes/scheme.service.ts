import { Injectable, OnInit } from '@angular/core';
import { environment } from '../../../environments/environment'; // Import environment

import * as CryptoJS from 'crypto-js';
import { QueryParam } from '@app/Interface/QueryParams/query-param';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { createSchemes } from '@app/Interface/Schemes/createSchemes';
import { AuthService } from '../Common/auth.service';
import { QueryDeleteParam } from '@app/Interface/QueryParams/query-delete-param';

@Injectable({
  providedIn: 'root'
})
export class SchemeService implements OnInit{

  private readonly encryptionKey = environment.securityKey; 
  private readonly apiUrl = environment.baseApiUrl;


  private token: string = ''

  constructor(private http: HttpClient, private authservice: AuthService) { }
 
  ngOnInit(): void {
   this.token = this.authservice.getUserData().token
  }


  
  storeSchemeId(schemeId: number) {
    const existingSchemeId = this.getSchemeId();
    if (existingSchemeId) {
      this.removeSchemeId();
    }
    const encryptedSchemeId = CryptoJS.AES.encrypt(String(schemeId), this.encryptionKey).toString();
    localStorage.setItem('schemeId', encryptedSchemeId);
  }

  getSchemeId(): number | null {
    const encryptedSchemeId = localStorage.getItem('schemeId');
    if (encryptedSchemeId) {
      const decryptedSchemeId = CryptoJS.AES.decrypt(encryptedSchemeId, this.encryptionKey).toString(CryptoJS.enc.Utf8);
      return parseInt(decryptedSchemeId);
    }
    return null;
  }

  removeSchemeId() {
    localStorage.removeItem('schemeId');
  }

  // schemes api
  async creatScheme(payload: createSchemes) {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.post<any>(this.apiUrl + `webAdmin/schemeAdd`, payload, {
        headers: headers,
      }).toPromise();
      return response;
    } catch (error) {
      console.error('Error creating schemes:', error);
      throw error;
    }
  }

  async updateScheme(payload: createSchemes, id: number) {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.put<any>(this.apiUrl + `webAdmin/schemeEdit/${id}`, payload, {
        headers: headers,
      }).toPromise();
      return response;
    } catch (error) {
      console.error('Error upadating the scheme:', error);
      throw error; 
    }
  }


  async getSchemeById(value: number): Promise<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.get<any>(this.apiUrl + `schemes/${value}`, {
        headers: headers,
      }).toPromise();
      // console.log(response,"response id scheme");
      
      return response;
    } catch (error) {
      console.error('Error get scheme by id:', error);
      throw error;  
    }
  }
 

  async getSchemesSablingList(payload: QueryParam): Promise<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.post<any>(this.apiUrl + `schemeSaplings/list`, payload, {
        headers: headers,
      }).toPromise();
      return response;
    } catch (error) {
      console.error('Error getting sapling list:', error);
      throw error; 
    }
  }



  async deleteSchemes(payload: QueryDeleteParam, id: number): Promise<any> {
    const headers = new HttpHeaders({
      "content-type": "application/json",
      Authorization: `Bearer ${this.token}`,
    });

    try {
      const response = await this.http.put<any>(this.apiUrl + `schemes/${id}`, payload, {
        headers: headers,
      }).toPromise();
      return response;
    } catch (error) {
      
      console.error('Error deleting scheme:', error);
      throw error; 
    }
  }







}
