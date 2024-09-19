
import { CommonModule } from '@angular/common';
import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnInit,
} from '@angular/core';
import { HmButton } from '../HmButton/HmButton';
import { HmIcon } from '../HmIcon/HmIcon';

@Component({
  selector: 'HmSlideOver',
  template: `
    <div class="z-20 w-full relative h-full flex items-center justify-center">
      <!-- Background with blur effect -->
      <div 
        class="fixed inset-0 transition-opacity duration-300" 
        [ngClass]="{'backdrop-blur-sm': customClass}"
        (click)="closeSlideover()"
      ></div>

      <div id="slideover-container" class="fixed right-0 top-0 h-full duration-100 sm:duration-200 ease-out transform transition h-full pointer-events-auto lg:max-w-[70%] sideover-1920 max-w-[75%]"
           [ngClass]="{'translate-x-full': !customClass, 'right-0 fixed': customClass === true}"
           [style.width]="slideOverWidth">
        <div class="flex h-full flex-col {{overflow}} bg-white shadow-xl dark:bg-darkhmc-800 dark:text-darkhmc-300">
          <div>
            <div class="flex items-start justify-between">
              <div *ngIf="slideOvertitle" class="text-lg capitalize font-medium text-gray-900 dark:text-darkhmc-300">
                {{ slideOvertitle }}
              </div>
            </div>
          </div>
          <div class="relative mt-0 flex-1 px-4 sm:px-6">
            <div class="absolute z-10 inset-0 ">
              <div class="h-full border-gray-200" aria-hidden="true">
                <ng-content></ng-content>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <style>
      @media only screen and (max-width:1920px) and (min-width:1440px){
        .sideover-1920{
          max-width: 50%!important;
        }
      }

      @media only screen and (max-width:1440px) and (min-width:1200px){
        .sideover-1920{
          max-width: 60%!important;
        }
      }
    </style>
  `,
  standalone: true,
  imports: [CommonModule, HmButton, HmIcon],
})
export class HmSlideOver implements OnInit {
  @Input() slideOverWidth: string = '50%';
  @Input() slideOvertitle!: string;
  @Input() overflow = 'overflow-y-scroll';
  @Output() closeSlide: EventEmitter<any> = new EventEmitter();

  customClass!: boolean;

  ngOnInit(): void {
    this.customClass = true;
  }

  toggleSlideover() {
    this.customClass = !this.customClass;
  }

  closeSlideover() {
    this.closeSlide.emit({ slide: "close" });
  }
}
