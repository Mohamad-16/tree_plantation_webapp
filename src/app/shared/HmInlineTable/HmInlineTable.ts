// Copyright 2023 HMSPL
/**
 * (HmInlieTable - TypeScript)
 *
 * @author COE
 */
import { CommonModule } from "@angular/common";
import { Component, EventEmitter, Input, OnInit, OnChanges, Output, SimpleChanges, TemplateRef } from '@angular/core';
import { HmLabel } from "@app/shared/HmLabel/HmLabel";
import { HmIcon } from "@app/shared/HmIcon/HmIcon";
import { HmCheckbox } from "@app/shared/HmCheckbox/HmCheckbox";
import { HmAutocomplete } from "@app/shared/HmAutocomplete/HmAutocomplete";
import { HmImage } from "@app/shared/HmImage/HmImage";
import { HmMultiSelect } from '@app/shared/HmMultiSelect/HmMultiSelect';
import { FormsModule } from '@angular/forms';
import { HmRadio } from '../HmRadio/HmRadio';

@Component({
  selector: 'HmInlineTable',
  standalone: true,
  imports: [
    CommonModule,
    HmLabel,
    HmIcon,
    HmCheckbox,
    HmImage,
    HmMultiSelect,
    HmRadio,
    HmAutocomplete,
    FormsModule
  ],
  templateUrl: './HmInlineTable.html'
})
export class HmInlineTable implements OnInit,OnChanges {
  @Input() columnList!: any; // It defines the column heading names in table
  @Input() dataList!: any; // refers table data lists
  @Input() footList!: any; // refers table data lists
  dataListArr: any; // datalist array
  columnListArr: any; //column lists array
  dataTableList: any;
  dataTableConstantData: Array<any> = [];
  @Output() onClickAction: EventEmitter<any> = new EventEmitter();
  @Output() onInputChange: EventEmitter<any> = new EventEmitter();
  @Output() onSelectChange: EventEmitter<any> = new EventEmitter();
  @Output() onCheckboxChange: EventEmitter<any> = new EventEmitter();
  @Output() onSelectAutocompleteItems: EventEmitter<any> = new EventEmitter();
  @Output() onSelectMultiDropdownItems: EventEmitter<any> = new EventEmitter();
  @Output() onButtonClick: EventEmitter<any> = new EventEmitter();
  @Output() onHeadCheckboxChange: EventEmitter<any> = new EventEmitter();
  @Output() onAutoCompleteClick: EventEmitter<any> = new EventEmitter();
  @Output() onAutoCompleteClear: EventEmitter<any> = new EventEmitter();
  @Output() autoCompleteDataNotFound: EventEmitter<any> = new EventEmitter();
  @Output() onFileDownload: EventEmitter<any> = new EventEmitter();

  constructor() { }

  ngOnInit(): void {
    this.dataListArr = this.dataList;
    this.dataTableList = this.dataListArr;
    this.dataTableConstantData = this.dataTableList;
    this.columnListArr = this.columnList;
<<<<<<< HEAD
    // console.log(this.columnList);
=======
>>>>>>> working

  }

  ngOnChanges(changes: SimpleChanges): void {
<<<<<<< HEAD
    // console.log("----inline table simple change")
    if (changes['dataList']) {
      // console.log("----data list change")
=======
    if (changes['dataList']) {
>>>>>>> working
      this.dataListArr = this.dataList;
      this.dataTableList = this.dataListArr;
      this.dataTableConstantData = this.dataTableList;
    }
  }

  /**
   * action event emit view and edit data
   * Emitted event
   * @param event
   */
  cellEvent(event: any, addEdit: any, index: number, column: number) {
    const response = {
      data: event,
      addEdit: addEdit,
      row: index,
      column: column
    };
    this.onClickAction.emit(response);
  }

  getCheckBoxEvnt(event: any, index: number, column: number) {
    const response = {
      event: event,
      row: index,
      column: column
    };
    // console.log(response);
  }

  onValueChange(newValue: any, index: number, column: number) {
    const response = {
      value: newValue,
      row: index,
      column: column
    };
    this.onInputChange.emit(response);
  }

  onSelected(newValue: any, index: number, column: number) {
    const response = {
      value: newValue,
      row: index,
      column: column
    };
    this.onSelectChange.emit(response);
  }

  multiSelectData(newValue: any, index: number, column: number) {
    const response = {
      value: newValue,
      row: index,
      column: column
    };
    this.onSelectMultiDropdownItems.emit(response);
  }

  onCheckChange(newValue: any, index: number, column: number) {
    const response = {
      value: newValue,
      row: index,
      column: column
    };
    this.onCheckboxChange.emit(response);
  }

  autoCompleteEvent(newValue: any, index: number, column: number) {
    const response = {
      value: newValue,
      row: index,
      column: column
    };
    this.onSelectAutocompleteItems.emit(response);
    // console.log(response)
  }

  autocompleteClearEvent(event: any, index: number, column: number) {
    const response = {
      event: event,
      row: index,
      column: column
    };
    this.onAutoCompleteClear.emit(response);
  }

  autocompleteClickEvent(event: any, index: number, column: number) {
    const response = {
      event: event,
      row: index,
      column: column
    };
    this.onAutoCompleteClick.emit(response);
  }

  autoCompleteDataNotFoundEvent(event: any, index: number, column: number) {
    const response = {
      event: event,
      row: index,
      column: column
    };
    this.autoCompleteDataNotFound.emit(response)
  }

  handleClick(event: any, index: number, column: number) {
    const response = {
      event: event,
      row: index,
      column: column
    };
    this.onButtonClick.emit(response);
  }

  fileName(key: any) {
    //Api function to get file name from file key
    //...
    //Function to get file name from form file
    let fileName = ''
    if(Array.isArray(key)){
      fileName = key[0].name;
    }else if(typeof key === "string"){
      fileName = key;
    }
    return fileName;
  }

  fileSize(key: any) {
    //Api function to get file name from file size
    //...
    //Function to get file size from form file
    let fileSize = '';
    if(Array.isArray(key)){
      let kb = (key[0].size / 1024);
      let mb = (key[0].size / (1024 * 1024));
      fileSize = kb < 1024 ? kb.toFixed(2) + 'kb' : mb.toFixed(2) + 'mb';
      return fileSize;
    }else{
      return fileSize;
    }
  }

  //Header checkbox check/uncheck all event
  headerCheck(event: any) {
    this.dataTableList.forEach((dataRow: any) => {
      this.columnListArr.forEach((column: any) => {
        if (column.type === 'checkbox') {
          dataRow[column.dataField] = event.target.checked;
        }
      });
    });
    this.onHeadCheckboxChange.emit(event);
  }
  fileDownload(event : any , index: number, column: number){
    const response = {
      event : event ,
      index : index ,
      columm : column 
    }
    this.onFileDownload.emit(response);
  }
}
