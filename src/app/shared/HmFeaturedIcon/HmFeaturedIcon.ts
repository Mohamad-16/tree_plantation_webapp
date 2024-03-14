// Copyright 2023 HMSPL
/**
 * (HmFeaturedIcon - TypeScript)
 *
 * @author COE
 */
import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { HmIcon } from '@app/shared/HmIcon/HmIcon';

interface IvariantList {
  [key: string]: string;
  Success: string;
  Warning: string;
  Error: string;
  Gray: string;
  Primary: string;
}
interface IsizeList {
  [key: string]: string;
  xs: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
}
@Component({
  selector: 'HmFeaturedIcon',
  templateUrl: './HmFeaturedIcon.html',
  imports: [CommonModule, HmIcon],
  standalone: true,
})
export class HmFeaturedIcon implements OnInit {
  @Input() variant: string = 'Success'; //variant name //Success | Warning | Gray | Error | Primary
  @Input() size: string = 'md'; // set icon size lg | xs |
  @Input() icon: string = '';
  constructor() { }

  
  

  /**
   * Variant type of hm featured icon component
   */
  variantType: IvariantList = {
    Success: 'bg-[#12B76A]',
    Warning: 'bg-[#F79009]',
    Error: 'red',
    Gray: 'gray',
    Primary: 'bg-[#06AED4]',
    orbis:"bg-orbis-50"
  };

  colorType: IvariantList = {
    Success: 'text-white',
    Warning: 'text-white',
    Error: 'red',
    Gray: 'gray',
    Primary: 'text-white',
    orbis:"text-orbis-900"
  };

  /**
   * Size type of hm featured icon component
   */
  sizeType: IsizeList = {
    xs: '6',
    sm: '8',
    md: '10',
    lg: '12',
    xl: '14',
  };

  ngOnInit(): void {

    
    
   }
}
