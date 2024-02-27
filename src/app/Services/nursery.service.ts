import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NurseryService {
  private nurseryId: any;

  constructor() { }

  setNurseryId(schemeId: any): void {
    this.nurseryId = schemeId;
  }

  getNurseryId(): any {
    return this.nurseryId;
  }

}
