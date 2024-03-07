// Copyright 2023 HMSPL
/**
 * (HMTable - TypeScript)
 *
 * @author COE
 */
import { CommonModule } from "@angular/common";
import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, TemplateRef } from "@angular/core";
import { HmButton } from "@app/shared/HmButton/HmButton";
import { HmPagination } from "@app/shared/HmPagination/HmPagination";
import { HmLabel } from "@app/shared/HmLabel/HmLabel";
import { HmBadge } from "@app/shared/HmBadge/HmBadge";
import { HmInputBox } from "@app/shared/HmInputBox/HmInputBox";
import { HmIcon } from "@app/shared/HmIcon/HmIcon";
import { HmCheckbox } from "@app/shared/HmCheckbox/HmCheckbox";
import { HmImage } from "@app/shared/HmImage/HmImage";
import { HmMoreMenu } from "../HmMoreMenu/HmMoreMenu";

@Component({
  selector: 'HmTable',
  standalone: true,
  templateUrl: './HmTable.html',
  imports: [
    HmButton,
    CommonModule,
    HmPagination,
    HmLabel,
    HmBadge,
    HmInputBox,
    HmIcon,
    HmCheckbox,
    HmImage,
    HmMoreMenu
  ]
})
export class HmTable implements OnInit, OnChanges {
data: any;


  iconActionEvent(obj: any, currentObj: any, rowIndex: any) {
    const response = {
      overallObject: obj,
      currentObj: currentObj,
      rowIndex: rowIndex
    }
    this.iconActionClick.emit(response)
  }
  @Input() columnList!: any; // It defines the column heading names in table
  @Input() dataList!: any; // refers table data lists
  @Input() isBadge!: string; //refers badge icon if available
  @Input() searchInputText!: string; //refer table header search input
  //   @Input() tableHeading: any; // refers table header
  @Input() tableDescription: any;
  @Input()
  initialTemplate!: TemplateRef<any>;
  @Input() isAdd: any = '';
  @Input() badgeMenulist: Array<any> = []; //badgeMenulist
  @Input() isFilterButton: any = '';
  @Input() isExportButton: any = {};
  @Input() tableHeadingData: any = '';
  @Input() subHeadingData: any = '';
  @Input() badgeData: any = '';
  @Input() searchInputData: any = '';
  @Input() isSorting: boolean = false;
  @Input() expand: boolean = false;
  @Input() childColumnList: any = [];
  @Input() childDataList: any = [];
  @Input() footList: any = [];
  @Input() tooltipKey: any = "tooltip";
  @Input() idColumnName :string ='';
  @Input() border_radius : string = '0px';
  dataListArr: any; // datalist array
  columnListArr: any; //column lists array

  @Input() maxHeight: string = '400px';  
  @Input() minHeight: string = '300px';  
  /**
   * Btn text of hm table
   */
  btnText = 'Export'; //
  size: string = 'md'; //sm | md | lg | xl;
  variant: string = 'primary'; // plain | main | secondary
  isRound: boolean = false; //border radius medium for hm table
  leadingButtonImg: string = '../assets/images/search-icon.svg'; //
  trailingButtonImg: string = '';
  dataTableList: any;
  leadingButtonImgtwo = '../assets/images/icons8-plus.svg';
  // Pagination
  pageSize: number = 300; //total page size
  pageNumber: number = 1;
  leftArrow = '../assets/images/arrow-left.svg';
  rightArrow = '../assets/images/arrow-right.svg';
  paginationSize = 'xs'; //xs | sm | md | lg | xl;
  paginationVariant = 'plain'; // plain | primary | secondary
  displayedItems: Array<any> = [];
  currentSortShow: number | null = null;
  currentSortBlock: number | null = null;
  isOpen: boolean[] = [];
  dataTableConstantData: Array<any> = [];
  filterShow = false;
  searchArrayIndex: Array<string> = [];

  //for checkbox select functionalities
 @Input() selectedRowIds: any[] = [];
  isHeaderChecked: boolean = false;


  @Output() onActionClick: EventEmitter<any> = new EventEmitter();
  @Output() onActionRowClick: EventEmitter<any> = new EventEmitter();
  @Output() iconMultiActionClick: EventEmitter<any> = new EventEmitter();
  @Output() onAdvanceSearchEmit: EventEmitter<any> = new EventEmitter();
  @Output() onButtonEmit: EventEmitter<any> = new EventEmitter();
  @Output() onFilterEmit: EventEmitter<any> = new EventEmitter();
  @Output() onSort: EventEmitter<any> = new EventEmitter();
  @Output() onSelect: EventEmitter<any> = new EventEmitter();
  @Output() childEvent: EventEmitter<any> = new EventEmitter();
  // @Output() onHeadCheckboxChange: EventEmitter<any> = new EventEmitter();
  @Output() fileAttachmentEventEvent: EventEmitter<any> = new EventEmitter();
  @Output() onHyperlinkClick: EventEmitter<any> = new EventEmitter();
  @Output() iconActionClick: EventEmitter<any> = new EventEmitter();
  // @Output() onRowCheckboxChange: EventEmitter<any> = new EventEmitter(); 
  @Output() onHeadOrRowCheckboxChange: EventEmitter<CheckboxChangeEvent> = new EventEmitter<CheckboxChangeEvent>();


  

  constructor() { }
  ngOnChanges(changes: SimpleChanges): void {
    this.dataListArr = this.dataList;
    this.dataTableList = this.dataListArr;
    this.dataTableConstantData = this.dataTableList;
    this.columnListArr = this.columnList;
    // this.displayedItems = this.dataListArr.slice(0, this.pageSize);
<<<<<<< HEAD
    // console.log(this.columnList);
    // console.log(this.badgeData);
    // console.log(this.initialTemplate);
    // console.log(this.dataTableList, 'dataTableList')


=======
>>>>>>> working
    this.columnListArr.forEach((element: any, index: any) => {
      if (
        element.type == 'phone' ||
        element.type == 'email' ||
        element.type == 'text' ||
        element.type == 'number'
      ) {
        this.searchArrayIndex.push(element.dataField);
      }
    });
  }
  linksData: Array<any> = [
    {
      href: "/account-settings",
      label: "Mark as Active",
      icon: "i-[hm--x]",

    },
    {
      href: "/account-settings",
      label: "Mark as Inactive",
      icon: "i-[hm--check]",

    },
    {
      href: "/support",
      label: "Delete",
      icon: "i-[hm--trash01]",

    },

  ];
  ngOnInit(): void {
    this.dataListArr = this.dataList;
    this.dataTableList = this.dataListArr;
    this.dataTableConstantData = this.dataTableList;
    this.columnListArr = this.columnList;
<<<<<<< HEAD
    // this.displayedItems = this.dataListArr.slice(0, this.pageSize);
    // console.log(this.columnList);
    // console.log(this.badgeData);
    // console.log(this.initialTemplate);


=======
>>>>>>> working
    this.columnListArr.forEach((element: any, index: any) => {
      if (
        element.type == 'phone' ||
        element.type == 'email' ||
        element.type == 'text' ||
        element.type == 'number'
      ) {
        this.searchArrayIndex.push(element.dataField);
      }
    });
  }

  /**
   * Emitted event
   * @param event
   */
  emittedEvent(event: any) {
    this.dataTableList = event;
  }

  /**
   * action event emit view and edit data
   * Emitted event
   * @param event
   */

  cellEvent(event: any, addEdit: any) {
    // console.log("Cellevent", event, addEdit);

    const response = {
      data: event,
      addEdit: addEdit,
    };
    this.onActionClick.emit(response);
  }

  cellEventIcon(data: any, type: string, event: Event) {
    event.stopPropagation();
    const response = {
      data: data,
      type: type,
    };
    this.iconMultiActionClick.emit(response);
  }
  cellEventAction(data: any, type: string, event: Event) {
    event.stopPropagation();
    const response = {
      data: data,
      type: type,
    };
    this.iconActionClick.emit(response);
  }

  onRowClick(row:any){
    this.onActionRowClick.emit(row)
  }


  headerCheck(event: any) {
    this.isHeaderChecked = event ; // Update header checkbox state
    this.selectedRowIds = []; // Clear the selected IDs array
  
    // Loop through the data and update checkboxes
    this.dataTableList.forEach((dataRow: any) => {
      this.columnListArr.forEach((column: any) => {
        if (column.type === 'checkbox') {

          dataRow[column.dataField] = event;
          if (event) {
            
            this.selectedRowIds.push(dataRow[this.idColumnName]); // Push checked IDs to the array
          }
        }
      });
    });
  
    // Emit the event with the array of checked IDs
    this.emitCheckedIds(this.selectedRowIds,true);

  }
  
  rowCheck(event: any, rowData: any) {
    // If the checkbox is unchecked, remove the ID from the selectedRowIds array
    // if (!event.target.checked) {

    if (!event ) {
      const indexToRemove = this.selectedRowIds.indexOf(rowData[this.idColumnName]);
      if (indexToRemove !== -1) {
        this.selectedRowIds.splice(indexToRemove, 1);
      }
    } else {
      // If the checkbox is checked, add the ID to the selectedRowIds array if it's not already present
      if (!this.selectedRowIds.includes(rowData[this.idColumnName])) {
        this.selectedRowIds.push(rowData[this.idColumnName]);
      }
    }
  
    // Update header checkbox state based on row checkboxes
    this.isHeaderChecked = this.isHeaderCheckboxChecked();
  
    
    // Emit the event with the updated array of checked IDs
    this.emitCheckedIds(this.selectedRowIds,true);
  }
  isHeaderCheckboxChecked() {
    // Check if all rows are selected
    return this.selectedRowIds.length === this.dataTableList.length;
  }

    // Emit the event with the array of checked IDs and the checkbox state
  emitCheckedIds(ids: any[], isChecked: boolean) {
     const numericIds = ids.map(id => parseInt(id, 10));
    this.onHeadOrRowCheckboxChange.emit({ data:numericIds , isChecked: isChecked });
  }


  /**
   * Determines whether handle advanced search on
   * @param event
   */
  onHandleAdvancedSearch(event: any) {
    this.dataTableList = this.dataTableConstantData.filter(
      (data: any, index1: any) => {
        let checkData = false;
        for (let index2 = 0; index2 < this.searchArrayIndex.length; index2++) {
          const element = this.searchArrayIndex[index2];
          var check = data[element];
          if (
            check
              ?.toString()
              ?.toLocaleLowerCase()
              ?.includes(event.target.value?.toString()?.toLocaleLowerCase())
          ) {
            checkData = true;
          }
        }
        if (checkData == true) {
          return data;
        }
      }
    );

    this.onAdvanceSearchEmit.emit(event);
  }

  isPopoverOpen = false;
  selectedOption: string | null = null;

  togglePopover() {
    this.isPopoverOpen = !this.isPopoverOpen;
  }
  menuOnClick(menu: any, i: number, munuIndex: number, table: any) {
    this.dataTableList[i][table.dataField] = menu.name;
    this.isOpen[i] = !this.isOpen[i];
  }


  onOptionClick(option: string) {

<<<<<<< HEAD
    // console.log('Selected option:', option);
=======
>>>>>>> working
    this.selectedOption = option;
    this.isPopoverOpen = false;
  }
  buttonEvent(event: any) {
    this.onButtonEmit.emit(event);
  }
  menuClick(event: any) {
    this.onSelect.emit(event);
  }
  menuOpen(index: any) {
    Object.keys(this.isOpen).forEach((key) => {
      if (parseInt(key) !== index) {
        this.isOpen[parseInt(key)] = false;

      }
    });

    this.isOpen[index] = !this.isOpen[index];
  }

  sortData(event: any, col: any, type: any) {
    if (type != 'checkbox' && type != 'action') {
      if (this.isSorting == true) {
        this.currentSortBlock = event;
        this.currentSortShow = null;

        if (
          this.columnListArr[event]['sorting'] == '' ||
          this.columnListArr[event]['sorting'] == undefined
        ) {


          this.columnListArr[event]['sorting'] = 'asc';

          if (type == 'number' || type == 'phone') {
            this.dataTableList = this.dataTableList.sort((p1: any, p2: any) =>
              p1?.[col] > p2?.[col] ? 1 : p1?.[col] < p2?.[col] ? -1 : 0
            );
          } else {
            this.dataTableList = this.dataTableList.sort((p1: any, p2: any) =>
              p1?.[col]?.toString()?.toLocaleLowerCase() >
                p2?.[col]?.toString()?.toLocaleLowerCase()
                ? 1
                : p1?.[col]?.toString()?.toLocaleLowerCase() <
                  p2?.[col]?.toString()?.toLocaleLowerCase()
                  ? -1
                  : 0
            );
          }


        } else if (this.columnListArr[event]['sorting'] == 'asc') {


          this.columnListArr[event]['sorting'] = 'desc';

          if (type == 'number' || type == 'phone') {
            this.dataTableList = this.dataTableList.sort((p1: any, p2: any) =>
              p1?.[col] < p2?.[col] ? 1 : p1?.[col] > p2?.[col] ? -1 : 0
            );
          } else {
            this.dataTableList = this.dataTableList.sort((p1: any, p2: any) =>
              p1?.[col]?.toString()?.toLocaleLowerCase() <
                p2?.[col]?.toString()?.toLocaleLowerCase()
                ? 1
                : p1?.[col]?.toString()?.toLocaleLowerCase() >
                  p2?.[col]?.toString()?.toLocaleLowerCase()
                  ? -1
                  : 0
            );
          }
          // this.dataTableList = this.dataTableList.sort((p1:any, p2:any) => (p1?.[col]?.toString()?.toLocaleLowerCase() < p2?.[col]?.toString()?.toLocaleLowerCase()) ? 1 : (p1?.[col]?.toString()?.toLocaleLowerCase() > p2?.[col]?.toString()?.toLocaleLowerCase()) ? -1 : 0);

        } else if (this.columnListArr[event]['sorting'] == 'desc') {
          this.columnListArr[event]['sorting'] = '';
          this.currentSortBlock = null;


          this.dataTableList = [...this.dataTableConstantData];

        }


      }
    }
    const data = {
      colIndex: event,
      col: col,
      type: type
    }
    this.onSort.emit(data);

  }
  mouseEnter(i: any) {

    if (this.isSorting) {
      this.currentSortShow = i;
    }
  }

  filterEvent(data: any) {
    this.filterShow = !data;
    this.onFilterEmit.emit(this.filterShow);
  }
  onClickExpand(event: any, data: any) {
<<<<<<< HEAD
    // console.log(data);
    this.childEvent.emit(data);
  }
  clickFileAttachement(data: any) {
    // console.log(data);
=======
    this.childEvent.emit(data);
  }
  clickFileAttachement(data: any) {
>>>>>>> working
    this.fileAttachmentEventEvent.emit(data)
  }

  checkTooltip(data: any, tableDataField: any) {


    const tooltip = `${tableDataField}_tooltip`;
    const hasKey = tooltip in data;
    if (hasKey) {
      return true
    }
    else {
      return false
    }
  }

  toolTipValueFunc(data: any, tableDataField: any) {
    const tooltip = `${tableDataField}_tooltip`;
    return data[tooltip]
  }

 
  onClickHyperlink(event: any, index: number, column: number) {
    const response = {
      event: event,
      row: index,
      column: column
    };
    this.onHyperlinkClick.emit(response);
  }
}
// Define a custom interface or type for the emitted data
interface CheckboxChangeEvent {
  data: any; // Data to be emitted
  isChecked: boolean; // Boolean value indicating whether the checkbox is checked or unchecked
}