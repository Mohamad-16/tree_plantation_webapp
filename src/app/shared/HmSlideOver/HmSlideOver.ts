// Copyright 2023 HMSPL
/**
 * (HmSlideOver - TypeScript)
 *
 * @author COE
 */
import { CommonModule } from '@angular/common';
import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnInit,
  Output,
  Renderer2,
  ViewChild,
} from '@angular/core';
import { HmButton } from '../HmButton/HmButton';
import { HmIcon } from '../HmIcon/HmIcon';

@Component({
  selector: 'HmSlideOver',
  template: `
    <div class="w-full z-20 relative h-full flex items-center justify-center">
      <div #helloc id="slideover-container " [ngClass]="{ 'fixed right-0 top-0 h-full': !customClass }">
          <div class="duration-100 top-0 sm:duration-200  ease-out transform transition h-full pointer-events-auto w-screen max-w-[55%]"
              [ngClass]="{'translate-x-full': !customClass,'right-0 fixed': customClass === true}">
              <div class="flex h-full flex-col overflow-y-scroll bg-white shadow-xl dark:bg-darkhmc-800 dark:text-darkhmc-300">
                  <div >
                      <div class="flex items-start  justify-between">
                          <div *ngIf="slideOvertitle" class="text-lg capitalize  font-medium text-gray-900 dark:text-darkhmc-300">
                              {{ slideOvertitle }}
                          </div>
                          <!-- <div class="ml-3 flex h-7 items-center"> -->
                          <!-- <HmButton (click)="closeSlideover(); $event.preventDefault()" variant="transparent" [isRoundButton]="false" size="xs" iconTrailing="i-[hm--xclose]">
</HmButton> -->

                          <!-- </div> -->
                      </div>
                  </div>
                  <div class="relative mt-0 flex-1 px-4 sm:px-6">
                      <div class="absolute z-10 inset-0 ">
                          <div class="h-full  border-gray-200" aria-hidden="true">
                              <!-- content -->
                              <ng-content> </ng-content>
                          </div>
                          <!-- <div class="flex  flex-shrink-0 justify-end px-4 py-4">
                              <HmButton type="button" text="Cancel" variant="primary" (click)="setOpen()">
                              </HmButton>
                              <HmButton type="submit" class="ml-4" variant="primary" text="save">
                              </HmButton>
                          </div> -->
                      </div>
                  </div>
              </div>
          </div>
      </div>
    </div>
    
  `,
  standalone: true,
  imports: [CommonModule, HmButton, HmIcon],
})
export class HmSlideOver implements OnInit {
  customClass!: boolean;
  @Input() slideOvertitle!: string; // slideover header title
  @Output() closeSlide: EventEmitter<any> = new EventEmitter();
  constructor() { }

  ngOnInit(): void {
    this.customClass = true;
    // setTimeout(() => {
    //   this.customClass = true;
    // }, 5000);
    // console.log('customClass', this.customClass)
  }

  /**
   * Toggles slideover
   */
  toggleSlideover() {
    this.customClass=!this.customClass
    // console.log('toggle', this.customClass)
  }
  closeSlideover(){
    this.closeSlide.emit({slide:"close"})
  }
  setOpen() { }
}
