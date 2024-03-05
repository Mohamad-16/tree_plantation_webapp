import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AlertService {

  private showAlertSource = new BehaviorSubject<boolean>(false);
  showAlert$ = this.showAlertSource.asObservable();

  private messageTypeSource = new BehaviorSubject<string>(''); // Add default message type
  messageType$ = this.messageTypeSource.asObservable();

  private positionSource = new BehaviorSubject<string>(''); // Add default position
  position$ = this.positionSource.asObservable();

  private messageSource = new BehaviorSubject<string>(''); // Add default message
  message$ = this.messageSource.asObservable();

  constructor() {}

  show(messageType: string, position: string, message: string,show:boolean) {
    this.messageTypeSource.next(messageType);
    this.positionSource.next(position);
    this.messageSource.next(message); // Pass dynamic message
    this.showAlertSource.next(show);
  }

  hide() {
    this.showAlertSource.next(false);
  }
}
