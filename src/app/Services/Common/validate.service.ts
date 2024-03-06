import { Injectable } from '@angular/core';
import { AbstractControl, ValidatorFn } from '@angular/forms';

@Injectable({
  providedIn: 'root'
})
export class ValidateService {
  pincodeValidator(): ValidatorFn {
    const pincodePattern = /^[5|6]\d{5}$/;
    return (control: AbstractControl): { [key: string]: any } | null => {
      const valid = pincodePattern.test(control.value);
      return valid ? null : { 'pincodeInvalid': true };
    };
  }

  indianMobileValidator(): ValidatorFn {
    const indianMobilePattern = /^[6789]\d{9}$/;
    return (control: AbstractControl): { [key: string]: any } | null => {
      const valid = indianMobilePattern.test(control.value);
      return valid ? null : { 'indianMobile': true };
    };
  }
  passwordValidator(): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } | null => {
      const passwordPattern = /^((?!.*[s])(?=.*[A-Z])(?=.*\d).{8,99})$/;
      const valid = passwordPattern.test(control.value);
      return valid ? null : { 'invalidPassword': true };
    };
  }

}
