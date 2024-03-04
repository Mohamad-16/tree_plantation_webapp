import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment'; // Import environment

import * as CryptoJS from 'crypto-js';

@Injectable({
  providedIn: 'root'
})
export class SchemeService {

  private readonly encryptionKey = environment.securityKey; 

  constructor() { }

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

}
