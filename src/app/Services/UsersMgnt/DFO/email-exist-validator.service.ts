import { Injectable } from "@angular/core";
import {
  AbstractControl,
  AsyncValidatorFn,
  ValidationErrors,
  ValidatorFn,
} from "@angular/forms";
import { Observable, of } from "rxjs";
import { catchError, map } from "rxjs/operators";
import { DfoService } from "./dfo.service";
import { environment } from "environments/environment";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { AuthService } from "@app/Services/Common/auth.service";

@Injectable({ providedIn: "root" })
export class EmailExistValidator {
  

 
}
