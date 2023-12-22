// Copyright 2023 HMSPL
/**
 * (HmMultiSelect - TypeScript)
 *
 * @author COE
 */

import { CommonModule } from '@angular/common';
import { Component, ElementRef, EventEmitter, HostListener, Input, OnInit, Output, ViewChild } from '@angular/core';
import { HmLabel } from "@app/shared/HmLabel/HmLabel";

@Component({
  selector: 'HmMultiSelect',
  standalone: true,
  templateUrl: './HmMultiSelect.html',
  styleUrls: ['./HmMultiSelect.css'],
  imports: [CommonModule, HmLabel]
})
export class HmMultiSelect implements OnInit {
  variantData: any = {
    primary: {
      label: 'text-gray-700',
      inputFieldRoot: 'border-gray-300 dark:bg-darkhmc-800 dark:text-darkhmc-300',
      chip: 'bg-gray-100 text-gray-900 dark:bg-darkhmc-700 dark:text-darkhmc-300 dark:ring-gray-300',
      chipIcon: 'text-gray-400 dark:bg-darkhmc-700 dark:text-darkhmc-300',
      dropdownRoot: 'bg-white ring-black dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:ring-slate-300',
      dropdownValue: {
        default: 'text-gray-900 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:hover:bg-darkhmc-300 dark:hover:text-darkhmc-800',
        active: 'bg-gray-200 dark:bg-darkhmc-400 dark:text-darkhmc-100 dark:border dark:hover:border-darkhmc-800 dark:hover:text-darkhmc-900',
      },
      valueSelectIcon: {
        active: 'text-black dark:text-darkhmc-100',
        default: 'text-white dark:text-darkhmc-800',
      },
    },
  };

  query: string = '';
  filteredData: Array<any> = [];
  selectedItems: Array<any> = [];
  showItems: boolean = false;
  @Input() dataList: Array<any> = []; // Dropdown datalist
  @Input() label: string = ''; // Label for dropdown
  @Input() variant: string = ''; // Color variants like primary | secondary
  @Output() onSelect: EventEmitter<any> = new EventEmitter();
  @ViewChild('dropdown', { static: true }) dropdown: ElementRef = {} as ElementRef;
  @HostListener('document:click', ['onBackdropClick($event)'])

  /**
   * Init function used to assign Input data
   */
  ngOnInit(): void {   
    this.dataList?.forEach((element: any) => {
      if (!this.filteredData.includes(element)) {
        this.filteredData.push(element);
      }
    });
  }

  /**
   * Backdrop click to close dropdown
   * @param event Target event
   */
  onBackdropClick(event: Event) {
    if (!this.dropdown.nativeElement.contains(event.target)) {
      this.showItems = false;
    }
  }

  /**
   * Search function which will filter the dataList
   * @param event Input Event dataList
   */
  onInputChanges(event: Event): void {
    this.query = (event.target as HTMLInputElement).value;
    this.onSelect.emit(this.query);
    this.filteredData =
      this.query === ''
        ? this.dataList
        : this.dataList.filter((element: any) =>
          element.name
            .toLowerCase()
            .replace(/\s+/g, '')
            .includes(this.query.toLowerCase().replace(/\s+/g, ''))
        );
  }

  /**
   * This function is used to set the selected Item
   * @param item selecetd item 
   */
  setSelectedItems(item: any): void {
    if (!this.selectedItems.includes(item)) {
      this.selectedItems.push(item);
      this.onSelect.emit(this.selectedItems);
    }
  }

  /**
   * This function is used to get Removed Items
   * @param item removed item
   * @param event Event dataList is used to stop bacdrop close
   */
  removeSelectedItems(item: any): void {
    this.selectedItems = this.selectedItems.filter(
      (element: any) => element.name !== item.name
    );
    this.onSelect.emit(this.selectedItems);
  }
}
