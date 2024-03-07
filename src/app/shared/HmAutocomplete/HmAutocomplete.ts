// Copyright 2023 HMSPL
/**
 * (HmAutocomplete - TypeScript)
 *
 * @author COE
 */
import { CommonModule } from '@angular/common';
import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  ElementRef,
  EventEmitter,
  OnInit,
  Output,
  ViewChild,
  Input,
  OnChanges,
  SimpleChanges,
  forwardRef,
} from '@angular/core';
import { FormsModule, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { HmLabel } from '../HmLabel/HmLabel';
import { HmIcon } from '../HmIcon/HmIcon';
import { HmButton } from '../HmButton/HmButton';
import { HmInputBox } from '../HmInputBox/HmInputBox';
@Component({
  selector: 'HmAutocomplete',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    HmLabel,
    HmIcon,
    HmButton,
    HmInputBox
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => HmAutocomplete),
      multi: true
    }
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  host: {
    '(document:click)': 'onClick($event)',
  },
  templateUrl: './HmAutocomplete.html',
})
export class HmAutocomplete implements OnInit,OnChanges {
  @Input() dataList: Array<any> = []; // dataList
  @Input() variant: string = 'primary'; // styling variation
  @Input() label: any; // input data
  @Input() displayKeyName: any; // input data
  @Input() placeHolder: any; // label data
  @Input() selectedValue: string = '';
  @Output() onSelectedItem: EventEmitter<any> = new EventEmitter();
  @Output() onKeyup: EventEmitter<any> = new EventEmitter();
  @Output() onClearInput: EventEmitter<any> = new EventEmitter();
  @Output() onClickInput: EventEmitter<any> = new EventEmitter();
  @ViewChild('inputSearch', { static: false }) inputSearch: ElementRef = {} as ElementRef;
  @ViewChild('dropdown', { static: true }) dropdown: ElementRef = {} as ElementRef;
  @ViewChild('inputBox', { static: true }) inputBox: ElementRef = {} as ElementRef;
  @Output() onAddNewOptions:EventEmitter<any> =new EventEmitter;
  @Output() noDataFound:EventEmitter<any> = new EventEmitter;
  @Input() isAddNewOption:boolean | undefined;
  @Input() addNewOptionText:string | undefined;
  @Input() disable:boolean = false;
  @Input() value: any;

  isleft=false
  showItems: boolean = false; // Show | Hide Filtered Data
  filteredData: Array<any> = []; // Filtered Value
  query: string = ''; // Input Keyvalue
  selectedItem: string = ''; // Selected Item

  //Common object for variant
  variantData: any = {
    primary: {
      label: 'text-gray-700',
      inputFieldRoot: 'border-gray-300 focus:border-gray-500 dark:bg-darkhmc-800 dark:text-darkhmc-300',
      chip: 'bg-gray-100 text-gray-900',
      dropdownIcon: 'text-gray-400',
      dropdownRoot: 'bg-white ring-black dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:ring-white',
      dropdownValue: {
        default: 'text-gray-900 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:hover:bg-darkhmc-300 dark:hover:text-darkhmc-800',
        active: '  dark:bg-darkhmc-400 dark:text-darkhmc-100 dark:border dark:hover:border-darkhmc-800 dark:hover:text-darkhmc-900',
      },
      valueSelectIcon: {
        active: 'text-black dark:text-darkhmc-100',
        default: 'text-white dark:text-darkhmc-800',
      },
    },
  };

  // ngOnChanges(changes: SimpleChanges): void {
    
  //   this.filteredData=[]
  //   this.dataList.forEach((element: any) => {
  //     if (!this.filteredData.includes(element)) {
  //       this.filteredData.push(element);
  //     }
  //   });

  //   if (changes['selectedValue']) {
  //     // if(this.selectedValue != ''){
  //       this.selectedItem = this.selectedValue;
  //     // }
  //   }
  // }
  ngOnChanges(changes: SimpleChanges): void {
    if (this.dataList) {
      this.filteredData = [];
      this.dataList.forEach((element: any) => {
        if (!this.filteredData.includes(element)) {
          this.filteredData.push(element);
        }
      });
    }
  
    if (changes['selectedValue']) {
<<<<<<< HEAD
      // if(this.selectedValue != ''){
        this.selectedItem = this.selectedValue;
        // console.log("------selectedItem",this.selectedItem);
      // }
=======
      this.selectedItem = this.selectedValue;
>>>>>>> working
    }
  }
  

  /**
   * Init function used to assign Input data
   */

  ngOnInit(): void {
    if (this.dataList) {
      this.filteredData = [];
      this.dataList.forEach((element: any) => {
        if (!this.filteredData.includes(element)) {
          this.filteredData.push(element);
        }
      });
    }
    
    if (this.selectedValue !== '') {
      this.selectedItem = this.selectedValue;
<<<<<<< HEAD
      // console.log("------selectedItem",this.selectedItem);
=======
>>>>>>> working
    }
  }
  
  // ngOnInit(): void {
  //   this.dataList.forEach((element: any) => {
  //     if (!this.filteredData.includes(element)) {
  //       this.filteredData.push(element);
  //     }
  //   });
  //   if(this.selectedValue != ''){
  //     this.selectedItem = this.selectedValue;
  //   }
  // }
  onChange: (newValue: Object | string) => void = () => { };
  onTouch: (newValue: Object | string) => void = () => { };

  writeValue(value: any) {
    this.value = value;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouch = fn;
  }

  /**
   * Backdrop click to close dropdown
   * @param event Targe event
   */
  handleClick(event: any) {
    // if (this.eRef.nativeElement.contains(event.target)) {
    //   this.show = true;
    // } else if (this.dropButton.nativeElement.contains(event.target)) {
    //   this.show = !this.show;
    // } else {
    //   this.show = false;
    // }

  }
  /**
   * Determines whether click on
   * @param event 
   */
  onClick(event: Event): void {
    if (!this.dropdown.nativeElement.contains(event.target)) {
      this.showItems = false;
    }
  }

  eventData(event:any){
<<<<<<< HEAD
    // console.log(1);
=======
>>>>>>> working
    this.filteredData=this.dataList
    this.onClearInput.emit(event);
  }

  /**
   * Setting selected Item
   * @param item selecetd item 
   */
  setSelectedItem(item: any): void {
    this.selectedItem = item?.[this.displayKeyName];
    this.onSelectedItem.emit(item);
    this.showItems = false;
  }

  /**
   * Search function which will filter the dataList
   * @param event Input Event
   */
  onInputChanges(event: any): void {
<<<<<<< HEAD
    // console.log(11111);
=======
>>>>>>> working
    
    this.query = event.target.value;
    
    this.filteredData =
      this.query === ''
        ? this.dataList
        : this.dataList.filter((element: any) =>
          element?.[this.displayKeyName]
            .toLowerCase()
            .replace(/\s+/g, '')
            .includes(this.query.toLowerCase().replace(/\s+/g, ''))
        );
    if(this.filteredData.length == 0){
      this.noDataFound.emit(event.target.value)
    }
  }

  /**
   * This function is used to hide or rm package-lock.jsonshow dropdown by clicking input field
   */
  assignSelectedItems(): void {
    this.showItems = !this.showItems;
    this.onClickInput.emit()
  }

  onClickEvent($event:any){
    this.onClickInput.emit(event);
    // if (this.showItems === false) {
    //   this.showItems = true;
    // }

  }

  createNewOption(event:any){
    this.onAddNewOptions.emit(event);
  }

  onKeyupEvent(event:any){
<<<<<<< HEAD
    // console.log(event);
=======
>>>>>>> working
    
    this.onKeyup.emit(event)
  }
}
