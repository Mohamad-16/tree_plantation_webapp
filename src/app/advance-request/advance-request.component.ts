import { Component } from '@angular/core';

@Component({
  selector: 'app-advance-request',
  templateUrl: './advance-request.component.html',
  styleUrls: ['./advance-request.component.css']
})
export class AdvanceRequestComponent {
  isResetScenario = false;
cancelOnClick($event: any) {
  this.isResetScenario = true;
}
getCheckBoxEvnt($event: Event) {

}

}
