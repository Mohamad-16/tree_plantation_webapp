import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { HmButton } from '../HmButton/HmButton';
import { HmIcon } from '../HmIcon/HmIcon';
import { AlertService } from '@app/Services/Common/alert.service';
interface IalertType {
  [info: string]: string;
  danger: string;
  success: string;
  warning: string;
  darkAlert: string;
}
interface IborderedType {
  [info: string]: string;
  danger: string;
  success: string;
  warning: string;
  darkAlert: string;
}
interface IdismissalIcon {
  [info: string]: string;
  danger: string;
  success: string;
  warning: string;
  darkAlert: string;
}

interface IpositionType {
  [top: string]: string;
  bottom: string;
  center: string;
  topLeft: string;
  topRight: string;
  bottomLeft: string;
  bottomRight: string;
  centerLeft: string;
  centerRight: string;
}
@Component({
  selector: 'HmAlertbar',
  templateUrl: './HmAlertbar.html',
  standalone: true,
  imports: [CommonModule, HmButton, HmIcon],
})
export class HmAlertbar implements OnInit, OnChanges {
  actionIcon: string = '';
  @Input() timeoutDuration: number = 0;
  @Input() type: string = 'plain'; // info | danger | success | warning | darkAlert
  @Input() message: string = ''; // alert bar content
  // @Input() borderedType: string = 'borderedInfo'; //bordededInfo | bordededDanger | bordededSuccess | bordededWarning | bordededDarkAlert
  // @Input() dismissalIconStyle: string = 'infoDismissal'; //infoDismissal | dangerDismissal |successDismissal |warningDismissal|darkAlertDismissal
  @Input() position: string = 'topCenter'; // top |bottom |center|topLeft |topRight |bottomLeft |bottomRight |centerLeft |centerRight
  @Output() onClick: EventEmitter<any> = new EventEmitter();
  @Input() showAlert: boolean = false;

  constructor(private alertServce: AlertService) { }


  ngOnInit(): void {
<<<<<<< HEAD
    // console.log(this.message);
=======

>>>>>>> working
  }

  ngOnChanges(changes: SimpleChanges): void {

    this.iconset();
    if (changes['showAlert'] && !changes['showAlert'].firstChange && changes['showAlert'].currentValue) {
      this.toggleAlertAfterTimeout();
    }
  }



  iconset() {
    switch (this.type) {

      case 'dangerNew':
        this.actionIcon = 'i-[hm--outlinedanger]'
        break;
      case 'successNew':
        this.actionIcon = 'i-[hm--check]'
        break;
      case 'warningNew':
        this.actionIcon = 'i-[hm--infocircle]'

        break;
      default:
        break;
    }

  }

  clearIconClick(event: any) {
    this.showAlert = false
  }

  
  toggleAlertAfterTimeout() {
    setTimeout(() => {
      this.showAlert = false;
      this.alertServce.hide();
    }, this.timeoutDuration);
  }


  alertTypes: IalertType = {
    info: 'text-blue-800 rounded-lg bg-blue-50 dark:bg-darkhmc-800 dark:text-blue-400',
    danger:
      'text-red-800 rounded-lg bg-red-50 dark:bg-darkhmc-800 dark:text-red-400',
    success:
      'text-green-800 rounded-lg bg-green-50 dark:bg-darkhmc-800 dark:text-green-400',
    warning:
      'text-yellow-800 rounded-lg bg-yellow-50 dark:bg-darkhmc-800 dark:text-yellow-300',
    darkAlert:
      'text-gray-800 rounded-lg bg-gray-50 dark:bg-darkhmc-800 dark:text-darkhmc-300',

    plain: "bg-white",
    dangerNew:
      'text-red-800 rounded-lg   dark:bg-darkhmc-800 dark:text-red-800    bg-red-50 dark:bg-red-50 dark:text-red-300',
    successNew:
      'text-green-800 rounded-lg   dark:bg-darkhmc-800 dark:text-green-800    bg-green-50 dark:bg-green-50 dark:text-green-300',
    warningNew:
      'text-yellow-800 rounded-lg   dark:bg-darkhmc-800 dark:text-yellow-800    bg-yellow-50 dark:bg-yellow-50 dark:text-yellow-300',
  };

  borderedTypes: IborderedType = {
    info: 'border border-blue-300',
    danger: 'border border-red-300',
    success: 'border border-green-300',
    warning: 'border border-yellow-300',
    darkAlert: 'border border-gray-300',
    plain: "bg-[#ffffffff] border-gray-300 border-[1px]",
    dangerNew: 'border border-red-300',
    successNew: 'border border-green-300',
    warningNew: 'border border-yellow-300',
  };

  dismissalIconStyles: IdismissalIcon = {
    info:
      'bg-blue-50 text-blue-500 rounded-lg focus:ring-2 focus:ring-blue-400 p-1.5 hover:bg-blue-200 inline-flex h-8 w-8 dark:bg-darkhmc-800 dark:text-blue-400 dark:hover:bg-gray-700',
    danger:
      'bg-red-50 text-red-500 rounded-lg focus:ring-2 focus:ring-red-400 p-1.5 hover:bg-red-200 inline-flex h-8 w-8 dark:bg-darkhmc-800 dark:text-red-400 dark:hover:bg-gray-700',
    success:
      'bg-green-50 text-green-500 rounded-lg focus:ring-2 focus:ring-green-400 p-1.5 hover:bg-green-200 inline-flex h-8 w-8 dark:bg-darkhmc-800 dark:text-green-400 dark:hover:bg-gray-700',
    warning:
      'bg-yellow-50 text-yellow-500 rounded-lg focus:ring-2 focus:ring-yellow-400 p-1.5 hover:bg-yellow-200 inline-flex h-8 w-8 dark:bg-darkhmc-800 dark:text-yellow-300 dark:hover:bg-gray-700',
    darkAlert:
      'bg-gray-50 text-gray-500 rounded-lg focus:ring-2 focus:ring-gray-400 p-1.5 hover:bg-gray-200 inline-flex h-8 w-8 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:hover:bg-gray-700 dark:text-darkhmc-300',
  };

  positionTypes: IpositionType = {
    top: 'fixed inset-x-0 top-0 w-3/5',
    bottom: 'fixed inset-x-0 bottom-0 w-3/5',
    topCenter: 'fixed inset-x-0 top-1 m-auto h-fit justify-center items-center ',
    center: 'm-auto h-full justify-center items-center w-3/5',
    topLeft: 'fixed left-0 top-0 h-16 w-3/5',
    topRight: 'fixed top-0 right-0 h-16 w-3/5',
    bottomLeft: 'fixed bottom-0 left-0 w-3/5',
    bottomRight: 'fixed bottom-0 right-0 w-3/5',
    centerLeft: 'fixed inset-y-0 left-0 w-3/5',
    centerRight: 'fixed inset-y-0 right-0 w-3/5',
  };





}
