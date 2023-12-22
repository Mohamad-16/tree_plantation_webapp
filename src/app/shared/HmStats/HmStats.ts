// Copyright 2023 HMSPL
/**
 * (HmStats - TypeScript)
 *
 * @author COE
 */
import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'HmStats',
  standalone: true,
  imports: [CommonModule],
  template: `
  <div>
    <ng-template [ngIf]="statsHeading">
        <h3 class="text-lg font-medium leading-6 text-gray-900 dark:bg-darkhmc-800 dark:text-darkhmc-300">
            {{ statsHeading }}
        </h3>
    </ng-template>
    <dl
        class="mt-5 grid grid-cols-1  divide-y divide-gray-200 overflow-hidden rounded-lg bg-white shadow md:grid-cols-3 md:divide-y-0 md:divide-x dark:bg-darkhmc-800 dark:text-darkhmc-300 dark:border dark:border-darkhmc-300">
        <div *ngFor="let item of statList" class="px-4 py-5 sm:p-6">
            <dt class="text-base font-normal text-gray-900 dark:bg-darkhmc-800 dark:text-darkhmc-300">{{ item.name }}</dt>
            <dd class="mt-1 flex items-baseline justify-between md:block lg:flex">  
                <div class="flex items-baseline text-2xl font-semibold text-hmc-600 dark:bg-darkhmc-800 dark:text-darkhmc-300">
                    {{ item.stat }}
                    <span class="ml-2 text-sm font-medium text-gray-500">from {{ item.previousStat }}</span>
                </div>
                <div [ngClass]="[
                    item.changeType === 'increase'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800',
                    'inline-flex items-baseline px-2.5 py-0.5 rounded-full text-sm font-medium md:mt-2 lg:mt-0']">
                    <span class="sr-only">
                        {{item.changeType === 'increase' ? 'Increased' : 'Decreased'}}
                        by
                    </span>
                    {{ item.change }}
                </div>
            </dd>
        </div>
    </dl>
  </div>
  `,
})
export class HmStats implements OnInit {
  @Input() statList: Array<any> = []; // getting statlist array value
  @Input() statsHeading: string = ''; // for getting heading string value
  constructor() { }
  ngOnInit(): void { }
}
