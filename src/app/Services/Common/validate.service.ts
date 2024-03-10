// validate.service.ts
import { Injectable } from "@angular/core";
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from "@angular/forms";
import { Observable, map } from "rxjs";
import { AuthService } from "./auth.service";
import { HttpClient } from "@angular/common/http";
import { DfoService } from "../UsersMgnt/DFO/dfo.service";

@Injectable({
  providedIn: "root",
})
export class ValidateService {
  private emailerror: { [key: string]: any } | null = null;
  private token: string = "";
  private totalAdmins: number = 0;

  private res: { [key: string]: any } | null = null;

  constructor(private http: HttpClient, private authservice: AuthService) {
    this.initToken();
  }

  initToken(): void {
    this.token = this.authservice.getUserData().token;
  }

  emailExistValidator(dfoService: DfoService, adminId: number): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } | null => {
      const email = control.value;


      // Check if email is required
      if (Validators.required(control)) {
        return { required: true };
      }

      // Check if email is valid
      if (Validators.email(control)) {
        return { email: true };
      }

      // Check email existence only if the email is valid
      const payload = {
        aggregator: "and",
        filters: [
          {
            tableName: "admins",
            fieldName: "emailId",
            operator: "=",
            fieldValue: email,
          },
          {
            tableName: "admins",
            fieldName: "isDeleted",
            operator: "=",
            fieldValue: false,
          },
        ],
      };

      // Subscribe to the isEmailExist observable
      dfoService.isEmailExist(payload).subscribe((data) => {
        const totalAdmins = data.total;
        const adminDetail = data.adminsList;
        console.log(
          "adminId", adminDetail[0].adminId ,"id",adminId,"Admindetail",
          adminDetail,
          data,
          totalAdmins > 0 && adminDetail.adminId != adminId
            ? { emailExists: true }
            : null
        );

        control.setErrors(
          totalAdmins > 0 && adminDetail[0].adminId != adminId
            ? { emailExists: true }
            : null
        );

       
      });

      return null;
    };
  }

  
  pincodeValidator(): ValidatorFn {
    const pincodePattern = /^[5|6]\d{5}$/;
    return (control: AbstractControl): { [key: string]: any } | null => {
      const valid = pincodePattern.test(control.value);
      return valid ? null : { pincodeInvalid: true };
    };
  }

  indianMobileValidator(): ValidatorFn {
    const indianMobilePattern = /^[6789]\d{9}$/;
    return (control: AbstractControl): { [key: string]: any } | null => {
      const valid = indianMobilePattern.test(control.value);
      return valid ? null : { indianMobile: true };
    };
  }

  passwordValidator(): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } | null => {
      const passwordPattern = /^((?!.*[s])(?=.*[A-Z])(?=.*\d).{8,99})$/;
      const valid = passwordPattern.test(control.value);
      return valid ? null : { invalidPassword: true };
    };
  }

  getErrorMessageForControl(controlName: string, form: any): string {
    const control = form.get(controlName) as FormControl;
    if (!control || !control.errors) {
      return "";
    }

    const errors: ValidationErrors = control.errors;

    if (errors["required"]) {
      return "This field is required.";
    }

    if (errors["email"]) {
      return "Invalid email format.";
    }

    if (errors["minlength"]) {
      return `Value must be at least ${errors["minlength"].requiredLength} characters long.`;
    }

    if (errors["maxlength"]) {
      return `Value cannot exceed ${errors["maxlength"].requiredLength} characters.`;
    }

    if (errors["pattern"]) {
      return "Invalid format.";
    }

    if (errors["emailExists"]) {
      return "Email already exists.";
    }

    if (errors["indianMobile"]) {
      return "Invalid mobile number or Enter 10 digit.";
    }

    return "";
  }
}
