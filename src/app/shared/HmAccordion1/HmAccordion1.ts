import { trigger, state, style, transition, animate } from '@angular/animations';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ContentChildren,
  EventEmitter,
  Input,
  Output,
  QueryList,
} from '@angular/core';
import { HmIcon } from '../HmIcon/HmIcon';
import { AccordionItem } from '../HmAccordion1/accordion-item.directive';
// import { memoize } from 'lodash-es';
import { map } from 'rxjs/operators';
import { merge, of } from 'rxjs';
import { CommonModule } from '@angular/common';
import { AccordionHeader } from './accordion-header.directive';
import { AccordionContent } from './accordion-content.directive';

@Component({
  selector: 'HmAccordion1',
  templateUrl: './HmAccordion1.html',
  styleUrls: ['./HmAccordion1.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  animations: [
    trigger('contentExpansion', [
      state('expanded', style({ height: '*', opacity: 1, visibility: 'visible' })),
      state('collapsed', style({ height: '0px', opacity: 0, visibility: 'hidden' })),
      transition('expanded <=> collapsed', animate('200ms cubic-bezier(.37,1.04,.68,.98)')),
    ]),
  ],
  standalone: true,
  imports: [CommonModule, HmIcon]
})
export class HmAccordion1 implements AfterViewInit {
  expanded = new Set<number>();
  @Input() collapsing = true;
  @ContentChildren(AccordionItem) items!: QueryList<AccordionItem>;
@Output() onEmitData:EventEmitter<any>=new EventEmitter()
  constructor(private readonly cdr: ChangeDetectorRef) { }

  variantData: any = {
    primary: {
      root: "bg-white dark:bg-darkhmc-800",
      accordionTitle: "bg-purple-100 text-purple-900 hover:bg-purple-200 focus-visible:ring-purple-500 dark:bg-darkhmc-700 dark:hover:bg-darkhmc-600 dark:text-darkhmc-300 dark:focus:outline-none",
      accordionTitleIcon: "text-purple-500 dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:focus:outline-none",
      accordionDescription: "text-gray-500 dark:bg-darkhmc-800 dark:text-darkhmc-300",
    },
  };

  ngAfterViewInit() {
    merge(this.items.changes, of(this.items))
      .pipe(map(() => this.items.toArray()))
      .subscribe((items) => {
        items.forEach((item, index) => {
          if (item.expanded) {
            this.expanded.add(index);
          }
        });
        this.cdr.detectChanges();
      });
  }
  /**
   * Make the toggle function available to be called from
   * outside.
   * Memoize to prevent extra calls
   * @param index - index of the accordion item
   */
  getToggleState (index: number) {
    return this.toggleState.bind(this, index);
  };

  toggleState = (index: number,item:any) => {
    this.onEmitData.emit(item)
    if (this.expanded.has(index)) {
      this.expanded.delete(index);
    } else {
      if (this.collapsing) {
        this.expanded.clear();
      }
      this.expanded.add(index);
    }
  };
}
