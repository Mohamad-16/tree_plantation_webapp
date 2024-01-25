// Copyright 2023 HMSPL
/**
 * (HmModal - TypeScript)
 *
 * @author COE
 */
import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  Output,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { HmButton } from '@app/shared/HmButton/HmButton';
import {
  animate,
  animateChild,
  group,
  query,
  style,
  transition,
  trigger,
} from '@angular/animations';
import { HmIcon } from '@app/shared/HmIcon/HmIcon';
import { HmInputBox } from '@app/shared/HmInputBox/HmInputBox';
import { HmLabel } from '@app/shared/HmLabel/HmLabel';
import { HmFileUpload } from '@app/shared/HmFileUpload/HmFileUpload';



@Component({
  selector: 'HmModal',
  standalone: true,
  imports: [CommonModule, HmButton, HmIcon, HmInputBox, HmLabel,HmFileUpload],
  templateUrl: './HmModal.html',
  animations: [
    trigger('slideDownUp', [
      transition(':enter', [
        style({
          // opacity: 0,
        }),
        group([animate('300ms'), query('@modal', [animateChild()])]),
      ]),
      transition(':leave', [
        group([
          animate(
            '300ms',
            style({
              // opacity: 0,
            })
          ),
          query('@modal', [animateChild()]),
        ]),
      ]),
    ]),
    trigger('modal', [
      transition(':enter', [
        style({
          transform: '{{translateType}}',
          // opacity: 0,
        }),
        animate('300ms ease-out'),
      ]),
      transition(':leave', [
        animate(
          '200ms ease-in',
          style({
            transform: '{{translateType}}',
            // opacity: 0,
          })
        ),
      ]),
    ]),
  ],
})
export class HmModal {
  @Input() icon: string = ''; // icon of the modal
  @Input() actionText: string = ''; // Action Button text
  @Input() cancelText: string = ''; // Cancel Button text
  @Input() open: any = false; // Modal open True | False
  @Input() modalTitle: string = '';// its contain a modalTitle  text
  @Input() modalDescription: string = '';// its contain a modalDescription  text
  @Input() formData: any; // form data;
  @Input() modalType: string | undefined;
  @Output() onModalClose: EventEmitter<any> = new EventEmitter();
  @ViewChild('modal', { static: false }) modal: ElementRef<HTMLElement> =
    {} as ElementRef;
  screenWidth: number = 0;
  animation: string = '';

  /**
   * Close Modal on Backdrop click
   * @param event is having the target to close the modal
   */
  @HostListener('click', ['$event'])

  ngOnInit() {
    if (this.formData) {
      this.formData = JSON.parse(this.formData);
    }
    this.animation = this.getScreenWidth();
  }

  /**
   * Determines whether backdrop close on
   * @param event 
   */
  onBackdropClose(event: Event) {
    if (!this.modal.nativeElement.contains(event.target as HTMLDivElement)) {
      this.onModalClose.emit(event);
    }
  }

  /**
   * This function is used to get the animation type according to screen width
   * @returns transform animation
   */

  getScreenWidth(): string {
    this.screenWidth = window.innerWidth;
    if (this.screenWidth < 768) {
      return (this.animation = 'translateY(1rem)');
    } else {
      return (this.animation = 'scale(.95)');
    }
  }

  /**
   * Close Modal function
   */

  onClose(event: Event) {
    event.stopPropagation();
    this.onModalClose.emit();
    this.open=false;
  }
}
