import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HmButton } from '../HmButton/HmButton';
import { HmLabel } from '../HmLabel/HmLabel';
import { HmIcon } from '../HmIcon/HmIcon';

@Component({
  selector: 'HmSearchBar',
  standalone: true,
  imports: [CommonModule, HmButton, FormsModule, HmLabel, HmIcon],
  template: `
    <div>
      <form class="flex items-center">
        <HmLabel *ngIf="searchLabel" [transform]="'normal'" [fontSize]="'md'" [text]="searchLabel" [fontWeight]="'700'"></HmLabel>
        <div class="relative w-full">
          <div
            class="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none"
          >
            <HmIcon *ngIf="searchIcon" [icon]="searchIcon" [color]="'text-gray-600'" [size]="'xxl'"></HmIcon>

          </div>
          <input
            [(ngModel)]="searchTermNew"
            (input)="onInputChange($event)"
            type="text"
            name="search"
            id="simple-search"
            class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-hmc-500 focus:border-hmc-500 block w-full pl-10 p-2.5  dark:bg-darkhmc-800 dark:border-darkhmc-700 dark:placeholder-gray-400 dark:text-darkhmc-300 dark:focus:ring-gray-800 dark:focus:border-gray-400"
            placeholder="Search"
            required
          />
        </div>
      </form>
      <p>{{ this.value }}</p>
    </div>
  `,
})
export class HmSearchBar implements OnInit {
  @Input() data1: any;
  @Input() results: string[] = [];
  @Input() searchLabel: any = {};
  @Input() searchIcon: any = {};
  @Input() searchInput: any = {};
  @Output() onSearchEmit: EventEmitter<any> = new EventEmitter();

  filteredResults: any;
  searchTermNew: string = '';
  value: string = '';
  constructor() { }

  ngOnInit(): void {
<<<<<<< HEAD
    // console.log('HmSearch-LabelData', this.searchLabel);
=======
>>>>>>> working

  }

  /**
   * Determines whether input change on
   * @param event 
   */
  onInputChange(event: any) {
    this.searchTermNew = event.target.value;
    this.search(event);
  }

  /**
   * Searchs hm search bar component
   * @param event 
   */
  search(event: any) {
    if (!this.searchTermNew) {
      this.filteredResults = [];
    }

    this.filteredResults =
      event.target.value === ''
        ? this.data1
        : this.data1.filter((element: any) =>
          element.name
            .toLowerCase()
            .replace(/\s+/g, '')
            .includes(event.target.value.toLowerCase().replace(/\s+/g, ''))
        );
    if (this.filteredResults.length === 0) {
      this.value = 'No matches found';
<<<<<<< HEAD
      // console.log('No matches found');
=======
>>>>>>> working
    } else {
      this.value = '';
    }
    this.onSearchEmit.emit(this.filteredResults);
  }
}
