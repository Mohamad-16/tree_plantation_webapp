import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { HmLabel } from '../HmLabel/HmLabel';

@Component({
  selector: 'HmUnorderlist',
  standalone: true,
  imports: [CommonModule, HmLabel],
  templateUrl: './HmUnorderlist.html',
  styleUrls: ['./HmUnorderlist.css']
})
export class HmUnorderlist implements OnInit {
 
    @Input() transform: string = 'normal'; // capitalize | uppercase | lowercase | normal
    @Input() fontSize: string = 'sm'; // xs | sm | base | lg | xl | xxl | xxxl | xxxxl
    @Input() fontWeight: string = '400'; // 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900
    @Input() color: string = '';
    @Input() listData:any=[];
    @Input() listType:any;
    @Input() listStyle: string = ''; // list-none | list-disc | list-decimal
    showListData:Array<any> = [];
    constructor() {}
  
    ngOnInit(): void {
      this.showListData=this.listData
<<<<<<< HEAD
      // console.log(this.showListData);
=======
>>>>>>> working
      
    }
    
    transformTypes: transformTypes = {
      capitalize: 'capitalize',
      uppercase: 'uppercase',
      lowercase: 'lowercase',
      normal: 'normal-case',
    };
  
    fontSizes: fontSizes = {
      xs: 'text-xs',
      sm: 'text-sm',
      base: 'text-base',
      lg: 'text-lg',
      xl: 'text-xl',
      xxl: 'text-2xl',
      xxxl: 'text-3xl',
      xxxxl: 'text-4xl',
      xxxxxl: 'text-5xl',
      xxxxxxl: 'text-6xl',
    };
    fontWeights: any = {
      100: 'font-thin',
      200: 'font-extralight',
      300: 'font-light',
      400: 'font-normal',
      500: 'font-medium',
      600: 'font-semibold',
      700: 'font-bold',
      800: 'font-extrabold',
      900: 'font-black',
    };
  
    listStyles: any = {
      listNone: 'list-none',
      listDisc: 'list-disc',
      listDecimal: 'list-decimal',
    };
  }
  
  interface transformTypes {
    [capitalize: string]: string;
    uppercase: string;
    lowercase: string;
    normal: string;
  }
  
  interface fontSizes {
    [xs: string]: string;
    sm: string;
    base: string;
    lg: string;
    xl: string;
    xxl: string;
    xxxl: string;
    xxxxl: string;
  }
  
  interface fontWeights {
    [key: string]: string;
    100: string;
    200: string;
    300: string;
    400: string;
    500: string;
    600: string;
    700: string;
    800: string;
    900: string;
  }
  
  interface listStyles {
    [listNone: string]: string;
    listDisc: string;
    listDecimal: string;
  }