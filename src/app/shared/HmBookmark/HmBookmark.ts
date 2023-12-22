import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { HmIcon } from '../HmIcon/HmIcon';

@Component({
  selector: 'HmBookmark',
  standalone: true,
  imports: [CommonModule, HmIcon],
  templateUrl: './HmBookmark.html'
})
export class HmBookmark {

  @Input() isActive: boolean = false; //prop for bookmark active state {ex. true | false}
  @Output() onClick: EventEmitter<any> = new EventEmitter();

  /**
   * handls the active & inactive state of bookmark
   */
  handleClick(): void {
    this.isActive = !this.isActive;
    this.onClick.emit(this.isActive);
  }
}
