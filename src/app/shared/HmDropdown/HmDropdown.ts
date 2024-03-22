// Copyright 2023 HMSPL
/**
 * (HmDropdown - TypeScript)
 *
 * @author COE
 */
import { CommonModule } from "@angular/common";
import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  forwardRef,
} from "@angular/core";
import {
  ControlValueAccessor,
  FormsModule,
  NG_VALUE_ACCESSOR,
  ReactiveFormsModule,
  SelectControlValueAccessor,
} from "@angular/forms";
import { HmLabel } from "@app/shared/HmLabel/HmLabel";
import { HmModal } from "@app/shared/HmModal/HmModal";
@Component({
  selector: "HmDropdown",
  templateUrl: "./HmDropdown.html",
  standalone: true,
  imports: [CommonModule, HmLabel, HmModal, FormsModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => HmDropdown),
      multi: true,
    },
  ],
})
export class HmDropdown implements OnInit, ControlValueAccessor {
  @Input() label: string = ""; // for label name
  @Input() placeHolder: string = ""; // for placeholder value
  @Input() borderColor: string = "border-gray-300"; // border color class
  @Input() dataList: Array<any> = []; // getting datalist array value
  @Input() listValueKey: string = "";
  @Input() listDisplayKey: string = "";
  @Input() isRequired: boolean = false;
  @Input() requiredMsg: any = "";
  @Input() disable: boolean = false;
  @Input() value: string = "";
  @Output() onSelect: EventEmitter<any> = new EventEmitter(); // emit the onselected event
  dropdownDataList: Array<any> = [];

  onChange: (newValue: Object | string) => void = () => {};
  onTouch: (newValue: Object | string) => void = () => {};

  constructor(private cdr: ChangeDetectorRef) {}
 

  ngOnInit(): void {}
  writeValue(value: any) {
    if (this.dataList && this.dataList.length > 0) {
      const selectedItem = this.dataList.find(
        (item) => item[this.listValueKey] === value
      );
      if (selectedItem) {
        this.value = selectedItem[this.listDisplayKey];
      }
    }
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouch = fn;
  }

  /**
   * Determines whether select on
   * @param value
   */

  onChangeItems(selectedValue: any) {
    const selectedItem = this.dataList.find(
      (item) => item[this.listDisplayKey] === selectedValue
    );

    if (selectedItem) {
        const selectedListValueKey = selectedItem[this.listValueKey];
        this.onChange(selectedListValueKey);
        this.value = selectedValue;
        this.onSelect.emit({
          value: selectedValue,
          valuekey: selectedListValueKey,
          displaykey: selectedItem[this.listDisplayKey],
        });
    } else {
        console.error("Selected item not found:", selectedValue);
    }

    this.cdr.detectChanges();
  }


  getItemValue(item: any): any {
      return item && item[this.listValueKey] ? item[this.listValueKey] : null;
  }

  getItemDisplay(item: any): string {
      return item && item[this.listDisplayKey] ? item[this.listDisplayKey] : '';
  }

  getItemCurrent(item: any): boolean {
      return item && item.current ? item.current : false;
  }


}
