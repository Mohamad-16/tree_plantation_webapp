import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AlertService {

  private showAlertSource = new BehaviorSubject<boolean>(false);
  showAlert$ = this.showAlertSource.asObservable();

  private messageTypeSource = new BehaviorSubject<string>('');  
  messageType$ = this.messageTypeSource.asObservable();

  private positionSource = new BehaviorSubject<string>('');  
  position$ = this.positionSource.asObservable();

  private messageSource = new BehaviorSubject<string>(''); 
  message$ = this.messageSource.asObservable();

  private timeoutDurationSource = new BehaviorSubject<number>(0);  
  timeoutDuration$ = this.timeoutDurationSource.asObservable();

  constructor() {}

  show(messageType: string, position: string, message: string, timeoutDuration: number = 0) {
    this.messageTypeSource.next(messageType);
    this.positionSource.next(position);
    this.messageSource.next(message);
    this.showAlertSource.next(true);
    this.timeoutDurationSource.next(timeoutDuration);  
  }

  hide() {
    this.showAlertSource.next(false);
  }
}
