import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AdvancesaplingServiceService {

  private saplingId: any;

  constructor() { }

  setSaplingId(saplingId: any): void {
    this.saplingId = saplingId;
  }

  getSaplingId(): any {
    return this.saplingId;
  }
}
