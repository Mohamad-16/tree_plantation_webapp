import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SchemeService {
  private schemeId: any;

  constructor() { }

  setSchemeId(schemeId: any): void {
    this.schemeId = schemeId;
  }

  getSchemeId(): any {
    return this.schemeId;
  }

}
