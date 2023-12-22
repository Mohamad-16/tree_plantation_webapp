import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DirectionService } from '@app/services/direction/direction.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'HmDirection',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './HmDirection.html',
  styleUrls: ['./HmDirection.css']
})
export class HmDirection implements OnInit {

 
  isRTL = false;

  constructor(private directionService: DirectionService) {
    // Initialize direction based on service
    this.isRTL = this.directionService.getDirection() === 'rtl';
  }
  ngOnInit(): void {
  
  }

  toggleDirection(): void {
    const direction = this.isRTL ? 'rtl' : 'ltr';
    this.directionService.setDirection(direction);
    this.setHtmlDirection();
  }

  private setHtmlDirection(): void {
    const htmlTag = document.getElementsByTagName('html')[0];
    htmlTag.setAttribute('dir', this.isRTL ? 'rtl' : 'ltr');
  }

}
