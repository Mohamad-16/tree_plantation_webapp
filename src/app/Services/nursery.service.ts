import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NurseryService {
  private nurseryId: number = 0

  constructor() { }

  setNurseryId(schemeId: number): void {
    this.nurseryId = schemeId;
  }

  getNurseryId(): number {
    return this.nurseryId;
  }

}
