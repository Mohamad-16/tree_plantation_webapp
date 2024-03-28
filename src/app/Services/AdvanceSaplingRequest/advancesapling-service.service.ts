import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AdvancesaplingServiceService {

  private saplingId: any;
  private readonly tabNameKey = "Name";
  private tabDetails: boolean = false;
  private readonly saplingIdKey = "saplingId";

  constructor() { }


  setSaplingId(saplingId: any): void {
    localStorage.setItem(this.saplingIdKey, JSON.stringify(saplingId));
  }

  getSaplingId(): any {
    const saplingId = localStorage.getItem(this.saplingIdKey);
    return saplingId ? JSON.parse(saplingId) : null;
  }

  removeSaplingId(): void {
    localStorage.removeItem(this.saplingIdKey);
    this.tabDetails = true
  }

  setTabName(name: string): void {
    sessionStorage.setItem(this.tabNameKey, JSON.stringify(name));
  }

  getTabName(): any {
    const tabName = sessionStorage.getItem(this.tabNameKey);
    return tabName ? JSON.parse(tabName) : null;
  }

  removeTabName(): void {
    sessionStorage.removeItem(this.tabNameKey);
    this.tabDetails = true
  }

  getTabDetails(){
    return this.tabDetails
   }
}
