// Copyright 2023 HMSPL
/**
 * (HmProgressBar - TypeScript)
 *
 * @author COE
 */
import { CommonModule } from '@angular/common';
import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'HmProgressBar',
  templateUrl: './HmProgressBar.html',
  standalone: true,
  imports: [CommonModule],
})
export class HmProgressBar implements OnInit {
  @Input() percentage: string = ''; // It defines a progress percentage
  @Input() size: string = 'md'; // sm | md | lg
  @Input() indicator: string = ''; // inline | top | bottom
  @Input() barColor: string = ''; // It defines a progress color

  /**
   * Sizes  of hm progress bar component
   */
  sizes: Sizes = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  };

  // indicators: any = {
  //   inline : "inline",
  //   top : "top" ,
  //   bottom : "bottom"
  // }
  // percentages : any = {
  //   10 : "10%",
  //   20 : "20%",
  //   70 : "70%",
  //   100 : "100%"
  // }
  constructor() { }

  ngOnInit(): void { }
}

interface Sizes {
  [key: string]: string;
  sm: string;
  md: string;
  lg: string;
}
