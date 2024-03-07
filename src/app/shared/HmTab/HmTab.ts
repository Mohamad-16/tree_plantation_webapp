// Copyright 2023 HMSPL
/**
 * (HmButton - TypeScript)
 *
 * @author COE
 */
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { HmDropdown } from '../HmDropdown/HmDropdown';
import { HmIcon } from '../HmIcon/HmIcon';

@Component({
  selector: 'HmTab',
  standalone: true,
  imports: [CommonModule, HmIcon, HmDropdown],
  templateUrl: './HmTab.html',
  styleUrls: ['./HmTab.css']
})
export class HmTab implements OnInit {
  public tabs = [];
  @Input() tabList: Array<any> = []; // set the tablist array value
  @Input() varient: string = 'fullWidth'; //for tab variant style {ex. fullWidth | normal}
  @Input() tabVariant:string=''; //ButtonPrimary || ButtonGray || Underline || UnderlineFilled || ButtonWhiteBorder
  @Output() onSelectTabs: EventEmitter<any> = new EventEmitter(); //emit the chantab event

  /**
   * on init
   * parse the tabList data and store tabDataList
   */
  ngOnInit(): void {
<<<<<<< HEAD
    // console.log('tabVariant',this.tabVariant);
    // console.log(this.tabList,'tabList')
=======
>>>>>>> working

  }
  tabVariantData:any={
    ButtonPrimary:"text-hmc-600 !bg-hmc-100 dark:!bg-slate-950 dark:!text-white",
    ButtonGray:"bg-gray-100 border border-slate-200  text-gray-900 dark:!bg-slate-950 dark:!text-white",
    Underline:"!border-orbis-900 text-green-500 bg-transparent dark:!border-slate-500 dark:!bg-slate-950 dark:!text-white",
    UnderlineFilled:"!border-hmc-500!text-hmc-600!bg-hmc-100 dark:!border-slate-500 dark:!bg-slate-950 dark:!text-white",
    ButtonWhiteBorder:"bg-white shadow-md rounded  text-gray-900 dark:!bg-slate-950 dark:!text-white"
  }
  /**
   * Tabs changes
   * @param event
   */
  tabChanges(event: any, item: any) {
    this.tabList = this.tabList.map((data) => {
      let currentData = { ...data, "current": false }
      return currentData;
    })
<<<<<<< HEAD
    // console.log("Tab Change :", this.tabList);
    this.tabList[item].current = true;
    this.onSelectTabs.emit(event);
    // console.log(this.tabList ,'this.tabList');
=======
    this.tabList[item].current = true;
    this.onSelectTabs.emit(event);
>>>>>>> working
    
  }

  /**
   * Tabs drop changes
   * @param event 
   */
  tabDropChanges(event: Event) {
    this.onSelectTabs.emit(event);
  }
}