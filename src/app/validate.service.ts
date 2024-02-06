import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ValidateService {

  constructor() { }

  validateInput(value: string, type: string): boolean {
    switch (type) {
      case 'firstName':
        return value.trim() !== '';
  
      case 'mobileNumber':
        const mobileNumberPattern = /^[0-9]{10}$/;
        return mobileNumberPattern.test(value);
  
      case 'email':
        const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return emailPattern.test(value);
  
      case 'password':
        const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*?&]{8,}$/;
        return passwordPattern.test(value);
  
      default:
        return false;
    }
  }
  
}
