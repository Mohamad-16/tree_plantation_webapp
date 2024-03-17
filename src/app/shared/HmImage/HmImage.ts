// Copyright 2023 HMSPL
/**
 * (HmImage - TypeScript)
 *
 * @author COE
 */
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { HmIcon } from '../HmIcon/HmIcon';

@Component({
  selector: 'HmImage',
  standalone: true,
  imports: [CommonModule,HmIcon],
  templateUrl: './HmImage.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => HmImage),
      multi: true
    }
  ]
})
export class HmImage implements ControlValueAccessor, OnInit {

  @Input() src: string = ''; // Image Source
  @Input() radius: string = ''; // Border Radius for Image => none | md | lg | full
  @Input() objectFit: string = ''; // Object Fit type => contain | cover | fill |  none | scaleDown
  @Input() roundingCorners: string = ''; // Border Radius corner => tl | tr | br | bl | full
  @Input() roundingSide: string = ''; // Border Radius side => top | right | bottom | left | full
  @Input() width: string = '100%'; // Width of the Image
  @Input() height: string = ''; // Height of the Image
  @Input() showClearIcon:boolean = false
  @Output() onClick: EventEmitter<any> = new EventEmitter();
  @Output() onClearClick: EventEmitter<any> = new EventEmitter();
  @Input()  mxauto = "mx-auto"
  onChange: any = () => {};
  onTouched: any = () => {};

  writeValue(src: string): void {
    this.src = src;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
  }




  clearIconClick(event: any) {
     this.onClearClick.emit(event)
    }




  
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
