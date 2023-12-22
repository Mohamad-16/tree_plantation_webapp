// Copyright 2023 HMSPL
/**
 * (HmDropdown - TypeScript)
 *
 * @author COE
 */
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { HmLabel } from '@app/shared/HmLabel/HmLabel';
import { HmModal } from '@app/shared/HmModal/HmModal';

@Component({
  selector: 'HmDropdown',
  templateUrl: './HmDropdown.html',
  standalone: true,
  imports: [CommonModule, HmLabel, HmModal],
})
export class HmDropdown implements OnInit {
  @Input() label: string = ''; // for label name
  @Input() placeHolder: string = ''; // for placeholder value
  @Input() borderColor: string = 'border-gray-300'; // border color class
  @Input() dataList: Array<any> = []; // getting datalist array value
  @Input() listValueKey: string = '';
  @Input() listDisplayKey: string = '';
  @Input() disable: boolean = false;
  @Output() onChange: EventEmitter<any> = new EventEmitter(); // emit the onselected event
  dropdownDataList: Array<any> = [];

  ngOnInit(): void {
  }

  /**
   * Determines whether select on
   * @param value
   */

  onSelect(event: any) {
    this.onChange.emit(event);
  }
}
