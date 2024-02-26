import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DetailService {

  constructor() { }
  userData:any;
  UserDetails(event:any){
    this.userData = event;
  }
}
