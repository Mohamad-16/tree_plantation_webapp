// Copyright 2023 HMSPL
/**
 * (HmAccordion - TypeScript)
 *
 * @author COE
 */
import { animate, style, transition, trigger } from '@angular/animations';
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output, TemplateRef } from '@angular/core';
import { HmIcon } from '../HmIcon/HmIcon';

@Component({
  selector: 'HmAccordion',
  standalone: true,
  imports: [CommonModule, HmIcon],
  templateUrl: './HmAccordion.html',
  animations: [
    trigger('slideDownUp', [
      transition(':enter', [style({ height: 0, opacity: 0 }), animate(200)]),
      transition(':leave', [animate(200, style({ height: 0, opacity: 0 }))]),
    ]),
  ],
})
export class HmAccordion implements OnInit {
  @Input() type: string = 'primary'; // primary | secondary
  @Input() variant: string = 'primary'; // primary | secondary | default
  @Input() accordData: accordContents[] = []; // Panel Details like panel title & panel content
  @Output() onEmittedData: EventEmitter<any> = new EventEmitter();
  @Input() accordTemplateData!: TemplateRef<any>;
  collapsedPanels: boolean[] = [];

  /**
   * Variant data of hm accordion component
   */
  variantData: any = {
    primary: {
      root: "bg-white dark:bg-darkhmc-800",
      accordionTitle: "bg-purple-100 text-purple-900 hover:bg-purple-200 focus-visible:ring-purple-500 dark:bg-darkhmc-700 dark:hover:bg-darkhmc-600 dark:text-darkhmc-300 dark:focus:outline-none",
      accordionTitleIcon: "text-purple-500 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:focus:outline-none",
      accordionDescription: "text-gray-500 dark:bg-darkhmc-800 dark:text-darkhmc-300",
    },
  };
  ngOnInit() {
    for (let i = 0; i < this.accordData.length; i++) {
      this.collapsedPanels.push(false);
    }    
  }

  /**
   * Close panel according to type
   * @param index panel index to which has to be closed
   * @param item panel data
   */
  toggleCollapsed(index: number, item: accordContents) {
    if (this.type === 'primary') {
      this.collapsedPanels[index] = !this.collapsedPanels[index];
    } else {
      for (let i = 0; i < this.accordData.length; i++) {
        if (i !== index) {
          this.collapsedPanels[i] = false;
        } else {
          this.collapsedPanels[i] = !this.collapsedPanels[i];
        }
      }
    }
    this.onEmittedData.emit(item);
  }
  
}

interface accordContents {
  accordionTitle: string;
  accordionDescription: string;
}
