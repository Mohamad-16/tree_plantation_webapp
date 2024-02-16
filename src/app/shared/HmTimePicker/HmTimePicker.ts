// import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
// import { OwlDateTimeModule, OwlNativeDateTimeModule } from 'ng-pick-datetime';
// import { HmLabel } from '../HmLabel/HmLabel';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';

// @Component({
//   selector: 'HmTimePicker',
//   templateUrl: './HmTimePicker.html',
//   styleUrls: ['./HmTimePicker.css'],
//   standalone:true,
//   imports:[OwlDateTimeModule, OwlNativeDateTimeModule,HmLabel,CommonModule,FormsModule]
// })
// export class HmTimePicker implements OnInit {


//   @Input() label: string= '';

//   @Input() placeHolder: string= '';
//   @Input() value: any;
//   @Input() pickerType: 'timer' | 'both'= 'timer';
//   @Input() pickerMode	: 'popup' | 'dialog'='popup';

//   @Input() startView: 'month' | 'year' | 'multi-years'= 'month';
//   @Input() startAt	: Date | null=null;

//   @Input() firstDayOfWeek: number= 0;
//   @Input() showSecondsTimer	: boolean=false;

//   @Input() hideOtherMonths: boolean= false;
//   @Input() hour12Timer	: boolean=false;

//   @Input() stepHour: number= 1;
//   @Input() stepMinute	: number=1;

//   @Input() stepSecond: number= 1;
//   @Input() disabled	: boolean=false;

//   @Input() backdropClass: string | string[]= "null"
//   @Input() panelClass	: string | string[]= "null"

//   @Output() afterPickerOpenEvent:EventEmitter<string> =new EventEmitter()
//   @Output() afterPickerClosedEvent:EventEmitter<string> =new EventEmitter()
//   @Output() yearSelectedEvent:EventEmitter<Date> =new EventEmitter()
//   @Output() monthSelectedEvent:EventEmitter<Date> =new EventEmitter()

//   @Input() disabledInput: boolean= false
//   @Input() min	: any =null

//   @Input() max: any= null
//   @Input() selectMode	: 'single' | 'range' | 'rangeFrom' | 'rangeTo'= 'single'

//   @Input() rangeSeparator: string= "~"

//   @Output() dateTimeChangeEvent:EventEmitter<Date> =new EventEmitter()
//   @Output() dateTimeInputEvent:EventEmitter<Date> =new EventEmitter()
  
 
 
//   constructor() {
   
//   }

//   ngOnInit(): void {
    
   
    
    
//   }

//   rangeClicked(e:any){
//     console.log(e);
    
//   }

  

//   afterPickerOpen(){
//     console.log("afterPickerOpen");
//     this.afterPickerOpenEvent.emit("afterPickerOpen")
//   }
//   afterPickerClosed(){
//     console.log("afterPickerClosed");
//     this.afterPickerClosedEvent.emit("afterPickerClosed")
//   }
//   yearSelected(event:any){
//     console.log(event);
//     this.afterPickerClosedEvent.emit(event)
//   }

//   monthSelected(event:any){
//     console.log(event);
//     this.afterPickerClosedEvent.emit(event)
//   }

//   dateTimeChange(event:any){
//     console.log(event);
//     this.dateTimeChangeEvent.emit(event)
//   }
//   dateTimeInput(event:any){
//     console.log(event);
//     this.dateTimeInputEvent.emit(event)
//   }
 

// }
