// validate.service.ts
import { Injectable } from "@angular/core";
import * as moment from "moment";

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

      const hasMinLength = password.length >= minLength;

      if (!password) {
        return { required: true };
      }

      if (
        !containsUppercase ||
        !containsLowercase ||
        !containsSpecialChar ||
        !containsNumber ||
        !hasMinLength
      ) {
        return { pattern: true };
      }

      return null;
    };
  }
  // notDayBeforeValidator(): ValidatorFn {
  //   return (control: AbstractControl): ValidationErrors | null => {
  //     const selectedDate = moment(control.value, "YYYY-MM-DD");
  //     const currentDate = moment().startOf("day");

  //     if (selectedDate.isSameOrBefore(currentDate.subtract(1, "day"))) {
  //       return { notDayBefore: true };
  //     }

  //     return null;
  //   };
  // }

  notDayBeforeValidator(): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } | null => {
      const enteredDate = new Date(control.value);
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      if (enteredDate <= yesterday) {
        return { notDayBefore: true };
      }
      return null;
    };
  }
  startTimeValidator(getStartDateValue: () => string | null): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } | null => {
      const currentDate = new Date();
      console.log("Current Date:", currentDate);

      // Get the scheme start date string
      const schemeStartDateString = getStartDateValue();
      console.log("Scheme Start Date String:", schemeStartDateString);

      // If scheme start date string is null or empty, return null (no validation)
      if (!schemeStartDateString) {
        return null;
      }

      // Parse the scheme start date string in the format "yyyy-mm-dd"
      const [year, month, day] = schemeStartDateString.split("-").map(Number);
      const schemeStartDate = new Date(year, month - 1, day);
      console.log("Scheme Start Date:", schemeStartDate);

      const currentTime =
        currentDate.getHours() * 60 + currentDate.getMinutes();
      console.log("Current Time (in minutes):", currentTime);

      const startTime = control.value;
      console.log("Start Time:", startTime);

      const startTimeHours = parseInt(startTime.substring(0, 2));
      console.log("Start Time Hours:", startTimeHours);

      const startTimeMinutes = parseInt(startTime.substring(3, 5));
      console.log("Start Time Minutes:", startTimeMinutes);

      const startTimeTotalMinutes = startTimeHours * 60 + startTimeMinutes;
      console.log("Start Time Total Minutes:", startTimeTotalMinutes);

      // Check if the date portion of schemeStartDate is equal to the current date
      const isCurrentDate =
        schemeStartDate.getFullYear() === currentDate.getFullYear() &&
        schemeStartDate.getMonth() === currentDate.getMonth() &&
        schemeStartDate.getDate() === currentDate.getDate();

      if (isCurrentDate) {
        // If it's the current date, check if the start time is before the current time
        if (startTimeTotalMinutes < currentTime) {
          return { notBeforeCurrentTime: true };
        }
      }

      return null; // Validation passed
    };
  }

  notBeforeOrEqualToCurrentTimeValidator(getStartTimeValue: () => string | null): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const startTimeString = getStartTimeValue();
      if (!startTimeString) return null; // Return null if start time is not available

      const startTime = moment(startTimeString, "hh:mm A");
      const endTime = moment(control.value, "hh:mm A");

      if (
        endTime.isBefore(startTime) ||
        endTime.isSame(startTime, "minute")
      ) {
        return { notBeforeOrEqualToStartTime: true };
      }

      return null;
    };
  }
  nosaplingvalidator(): ValidatorFn {
    return (control: AbstractControl): { [key: string]: any } | null => {
      const expectedValue = {
        schemeSaplingId: 0,
        saplingId: 0,
        saplingName: "",
        quantity: null,
      };

      const { isedit, schemesaplingList, saplingForm, saplingEditList } =
        control.value;

      const isSchemesaplingListEmpty =
        schemesaplingList && schemesaplingList.length === 0;

      let isEditSaplingExit;
      if (saplingEditList !== null) {
        isEditSaplingExit =
          saplingEditList &&
          saplingEditList.length != 0 &&
          saplingEditList.schemeSaplingId != 0;
      }

      let isAddSapling;
      if (saplingEditList !== null && saplingForm !== null) {
        isAddSapling =
          isedit == false &&
          saplingForm.saplingName != expectedValue.saplingName &&
          saplingForm.quantity != expectedValue.quantity;
      }

      if (isSchemesaplingListEmpty) {
        return { noSapling: true };
      } else if (isEditSaplingExit) {
        return { editSapling: true };
      } else if (isAddSapling) {
        return { uncompletedadd: true };
      }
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
    if (errors["notBeforeOrEqualToStartTime"]) {
      return ` End time cannot be before or equal to the start time.`;
    }
    if (errors["notBeforeCurrentTime"]) {
      return `Start time cannot be before the current time`;
    }
    if (errors["notDayBefore"]) {
      return `Selected date cannot be the day before today`;
    }

    if (errors["pattern"]) {
      return "Password must be at least 8 characters and must include at least one uppercase letter, one special character, and one numeric digit.";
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
