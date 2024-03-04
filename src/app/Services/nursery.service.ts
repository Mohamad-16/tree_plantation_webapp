import { Injectable } from '@angular/core';
import { environment } from 'environments/environment';
import * as CryptoJS from 'crypto-js';

@Injectable({
  providedIn: 'root'
})
export class NurseryService {
  private readonly encryptionKey = environment.securityKey; 

  constructor() { }

  setNurseryId(nurseryId: number): void {
    const existingSchemeId = this.getNurseryId();
    if (existingSchemeId) {
      this.removeNurseryId();
    }
    const encryptedNurseryId = CryptoJS.AES.encrypt(String(nurseryId), this.encryptionKey).toString();
    localStorage.setItem('nurseryId', encryptedNurseryId);
  }

  getNurseryId(): number | null {
    const encryptedNurseryId = localStorage.getItem('nurseryId');
    if (encryptedNurseryId) {
      const decryptedNurseryId = CryptoJS.AES.decrypt(encryptedNurseryId, this.encryptionKey).toString(CryptoJS.enc.Utf8);
      return parseInt(decryptedNurseryId);
    }
    return null;
  }

  removeNurseryId() {
    localStorage.removeItem('nurseryId');
  }
}

