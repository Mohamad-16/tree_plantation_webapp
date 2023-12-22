import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
interface Sizes {
  [key: string]: string;
  sm: string;
  xs: string;
  md: string;
  lg: string;
  xl: string;
}
@Component({
  selector: 'HmGridList',
  standalone: true,
  imports: [CommonModule],
  templateUrl: `./HmGridList.html`
})
export class HmGridList implements OnInit {
  constructor() { }
  @Input() size: string = ''; //for the size of {ex. xs |sm | md | lg | xl}
  @Input() listData: Array<any> = []; // for getting listdata array
  @Output() onCardClick: EventEmitter<any> = new EventEmitter(); // emit the card click event

  sizes: Sizes = {
    xs: 'px-3 py-1.5  text-xs',
    sm: 'px-3.5 py-2  text-sm',
    md: 'px-4 py-2  text-base',
    lg: 'px-5 py-2  text-lg',
    xl: 'px-6 py-3  text-xl',
  };

  ngOnInit(): void { }

  /**
   * Determines whether click on
   * @param event
   */
  onClick(event: any) {
    this.onCardClick.emit(event);
  }
}
