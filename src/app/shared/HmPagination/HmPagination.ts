// Copyright 2023 HMSPL
/**
 * (HmPagination - TypeScript)
 *
 * @author COE
 */
import { Component, Input, OnInit, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HmButton } from '@app/shared/HmButton/HmButton';

interface sizes {
  [key: string]: string;
  sm: string;
  xs: string;
  md: string;
  lg: string;
  xl: string;
}

interface Varient {
  [key: string]: string;
  primary: string;
  secondary: string;
  plain: string;
}

@Component({
  selector: 'HmPagination',
  standalone: true,
  imports: [CommonModule, HmButton],
  templateUrl: './HmPagination.html',
})
export class HmPagination implements OnInit,OnChanges {
  @Input() leftSourceImage: string = ''; //props for left source image
  @Input() rightSourceImage: string = ''; //props for right source image
  @Input() size: string = ''; //xs | sm | md | lg | xl 
  @Input() variant: string = ''; // plain | primary | secondary
  @Input() leftText: string = 'Previous';
  @Input() rightText: string = 'Next';
  @Input() pageSize!: number; //page size declaration
  @Input() pad_bottom : string = "10px";
  // @Input() pageNumber!: number; //page number declaration
  @Output() onPageEvent: EventEmitter<any> = new EventEmitter(); //emits nav link events
  totalPages!: number;
  totalItems!: number;
  displayedItems = [];
  @Input() paginationData: any = [];
  pages:any=[]
  @Input() paginationVariant: string = "secondary";
 
  // @Input() activePerPage!:number;


  pageNumber: number = 1;
  @Input() activePerPage!: number;
  @Input() total:number=0;
  @Input() pageList:Array<any>=[];
  @Output() onPageChange = new EventEmitter();

paginationRange: any[] = [];
  showPageList=false
  constructor() { }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['pageList']) {
      this.activePerPage=this.pageList[0]
    }
    if (changes['total']) {
        this.pageNumber = 1;
        const pages=(Math.ceil(this.total / this.activePerPage) * this.activePerPage)/this.activePerPage
        this.pages=[]
        for (let index = 1; index <= pages; index++) {
         this.pages.push(index)
         
          
        }
        
      }
      
  }
  

  /**
   * on init
   * total pages calculation
   */
  ngOnInit(): void {
    this.pageNumber = 1;    
    // this.totalItems = this.paginationData.length;
    // this.totalPages = Math.ceil(this.totalItems / this.pageSize);
    // for (let i = 1; i <= this.totalPages; i++) {
    //   this.pages.push(i);
    // }
  }

  /**
   * @param pageNumber
   * Changes page
   * method to get the page number
   */
  changePage(pageNumber: number, event: any) {
    this.pageNumber = pageNumber;
    const response = {
      "listPerPage": this.activePerPage,
      "pageEvent": event,
      "activePage":this.pageNumber
    }
    
    this.onPageEvent.emit(response);
  }

  /**
   * Updates displayed items based on page number
   */
  updateDisplayedItems() {
    const startIndex = (this.pageNumber - 1) * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.displayedItems = this.paginationData.slice(startIndex, endIndex);
    
  }
  
  shouldDisplayPage(item: number): boolean {
    const lowerBound = this.pageNumber - 3;
    const upperBound = this.pageNumber + 3;
    return item === 1 || item === this.pages.length || (item >= lowerBound && item <= upperBound);
  }
  
  shouldDisplayEllipsis(item: number): boolean {
    return (
      (item === this.pageNumber - 4 && this.pageNumber > 5) ||
      (item === this.pageNumber + 4 && this.pageNumber < this.pages.length - 4)
    );
  }

  // It contains  paginationSize
  sizes: sizes = {
    xs: 'h-6 w-6 p-1',
    sm: 'h-8 w-8 p-1.5',
    md: 'h-10 w-10 p-2',
    lg: 'h-12 w-12 p-2',
    xl: 'h-14 w-14 p-3',
  };

  // It contains paginationColor
  varients: Varient = {
    primary: 'bg-hmc-600 border-transparent',
    secondary: 'text-gray-800 border border-gray-300 bg-white',
    plain: 'bg-white text-gray-800 border-gray-300',
  };


  openClosePage(){
    this.showPageList=!this.showPageList
  }

  perPageClick(page:any){
    this.showPageList=false
    this.activePerPage=page
    this.pages=[]
    const pages=(Math.ceil(this.total / this.activePerPage) * this.activePerPage)/this.activePerPage
        
    for (let index = 1; index <= pages; index++) {
     this.pages.push(index)
      
    }
    this.pageNumber = 1;
    const response = {
      "activePage":this.pageNumber,
      "pageEvent": "perPageClick",
      "listPerPage": this.activePerPage,
      
    }
    this.onPageChange.emit(response);
  }

  counter(i: number) {
    return new Array(i);
}
}


