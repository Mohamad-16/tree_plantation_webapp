// Copyright 2023 HMSPL
/**
 * (HmImage - TypeScript)
 *
 * @author COE
 */
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'HmImage',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './HmImage.html',
})
export class HmImage implements OnInit {
  @Input() src: string = ''; // Image Source
  @Input() radius: string = ''; // Border Radius for Image => none | md | lg | full
  @Input() objectFit: string = ''; // Object Fit type => contain | cover | fill |  none | scaleDown
  @Input() roundingCorners: string = ''; // Border Radius corner => tl | tr | br | bl | full
  @Input() roundingSide: string = ''; // Border Radius side => top | right | bottom | left | full
  @Input() width: string = ''; // Width of the Image
  @Input() height: string = ''; // Height of the Image
  @Output() onClick: EventEmitter<any> = new EventEmitter();

  /**
   * Radius sizes
   */
  radiusSizes: RadiusSizes = {
    none: 'rounded-none',
    md: 'rounded-md',
    lg: 'rounded-lg',
    full: 'rounded-full',
  };

  /**
   * Object fit types
   */
  objectFitTypes: ObjectFitTypes = {
    contain: 'object-contain',
    cover: 'object-cover',
    fill: 'object-fill',
    none: 'object-none',
    scaleDown: 'object-scale-down',
  };

  /**
   * Border Radius sides
   */
  roundingSides: RoundingSides = {
    top: 'rounded-t-lg',
    right: 'rounded-r-lg',
    bottom: 'rounded-b-lg',
    left: 'rounded-l-lg',
  };

  /**
   * Border Radius corners
   */
  roundingCorner: RoundingCorner = {
    tl: 'rounded-tl-lg',
    tr: 'rounded-tr-lg',
    br: 'rounded-br-lg',
    bl: 'rounded-bl-lg',
  };

  constructor() { }
  ngOnInit(): void {
  }

  /**
   * Emiting Event & Data
   * @param event event which is emitted
   */
  emitData(event: Event): void {
    this.onClick.emit(event);
  }
}
interface RadiusSizes {
  [key: string]: string;
  none: string;
  md: string;
  lg: string;
  full: string;
}

interface ObjectFitTypes {
  [key: string]: string;
  contain: string;
  cover: string;
  fill: string;
  none: string;
  scaleDown: string;
}
interface RoundingSides {
  [key: string]: string;
  top: string;
  right: string;
  bottom: string;
  left: string;
}
interface RoundingCorner {
  [key: string]: string;
  tl: string;
  tr: string;
  br: string;
  bl: string;
}
