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

  private res: { [key: string]: any } | null = null;

  constructor(private http: HttpClient, private authservice: AuthService) {
    this.initToken();
  }

  initToken(): void {
    this.token = this.authservice.getAdminToken();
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

        control.setErrors(
          totalAdmins > 0 && adminDetail[0].adminId != adminId
            ? { emailExists: true }
            : null
        );
      });

      return null;
    };
  }

  saplingNameExistsValidator(saplingNameNotFound: boolean) {
    return (control: AbstractControl): ValidationErrors | null => {
      console.log("Noda found", saplingNameNotFound);

      const saplingName = control.value;
      if (saplingName) {
        if (saplingNameNotFound) {
          return { saplingNameNotFound: true };
        }
      }

      return null; // Validation passes
    };
  }

  validateQuantityGreaterThanZero() {
    return (control: AbstractControl): ValidationErrors | null => {
      const quantity = control.value;

      // Check if quantity is required
      // if (quantity === "") {
      //   return { require: true };
      // }

      // Check if quantity is greater than zero
      if (quantity == 0) {
        return { invalidQuantity: true };
      }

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
      const password = control.value;

      const uppercaseRegex = /[A-Z]/;
      const lowercaseRegex = /[a-z]/;
      const numberRegex = /[0-9]/;
      const specialCharRegex = /[!@#$%^&*(),.?":{}|<>]/;

      const minLength = 8;
      const containsUppercase = uppercaseRegex.test(password);
      const containsLowercase = lowercaseRegex.test(password);
      const containsSpecialChar = specialCharRegex.test(password);
      const containsNumber = numberRegex.test(password);

      const hasMinLength = password.length >= minLength; // Check minimum length

      if (!password) {
        return { required: true };
      }

      if (
        !containsUppercase ||
        !containsLowercase ||
        !containsSpecialChar ||
        !containsNumber || !hasMinLength
      ) {
        return { pattern: true };
      }

      // if (!containsUppercase) {
      //   return { uppercase: true };
      // }

      // // Check if password contains at least one lowercase letter
      // if (!containsLowercase) {
      //   return { lowercase: true };
      // }

      // // Check if password contains at least one number
      // if (!containsNumber) {
      //   return { number: true };
      // }

      // Check if password contains at least one special character
      // if (!containsSpecialChar) {
      //   return { specialChar: true };
      // }
      return null;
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

    if (errors["uppercase"]) {
      return `Value must be at least one uppercase character`;
    }
    if (errors["lowercase"]) {
      return `Value must be at least one lowercase character`;
    }
    if (errors["number"]) {
      return `Value must be at least one number character`;
    }
    if (errors["specialChar"]) {
      return `Value must be at least one special character`;
    }

    if (errors["pattern"]) {
      return "Password must be at least 8 characters and must include at least one uppercase letter, one special character, and one numeric digit."
    }
    
    if (errors["emailExists"]) {
      return "Email already exists.";
    }

    if (errors["indianMobile"]) {
      return "Invalid mobile number or Enter 10 digit.";
    }
    if (errors["saplingNameNotFound"]) {
      return "Sapling name not found";
    }
    if (errors["saplingListEmpty"]) {
      return "Add minimum one sapling data to list";
    }
    if (errors["invalidQuantity"]) {
      return "Quantity must be greater than 0.";
    }
    if (errors["editSapling"]) {
      return "Complete the edit sapling details.";
    }
    if (errors["noSapling"]) {
      return "Add minimum one sapling to the table.";
    }
    if (errors["uncompletedadd"]) {
      return "Complete the add action.";
    }
    return "";
  }
}
