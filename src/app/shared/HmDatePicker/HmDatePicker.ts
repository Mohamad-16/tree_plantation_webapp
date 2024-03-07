import { Component, EventEmitter, Input, OnInit, Output, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NG_VALUE_ACCESSOR } from '@angular/forms';
import dayjs from "dayjs";
import locale from "dayjs/locale/en";
import weekdayPlugin from "dayjs/plugin/weekday";
import objectPlugin from "dayjs/plugin/toObject";
import isTodayPlugin from "dayjs/plugin/isToday";
import { HmIcon } from '../HmIcon/HmIcon';
import utc from 'dayjs/plugin/utc';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import { HmLabel } from '../HmLabel/HmLabel';

@Component({
  selector: 'HmDatePicker',
  templateUrl: './HmDatePicker.html',
  styleUrls: ['./HmDatePicker.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, HmIcon,HmLabel],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => HmDatePicker),
      multi: true
    }
  ]
})



export class HmDatePicker implements OnInit {

  constructor() {

    dayjs.extend(weekdayPlugin);
    dayjs.extend(objectPlugin);
    dayjs.extend(isTodayPlugin);
    dayjs.extend(utc);
    dayjs.extend(customParseFormat);
  }

  dateFormat = "MMMM YYYY";
  currentMonth: any;
  arrayOfDays: any = [];
  days: any = [];
  rows: any = [];
  isShow: boolean = false
  currentDate: any;
  @Input() placeHolder !: any;
  @Input() label !: any;
  @Input() borderColor !: any;
  @Input() customDate : any='';
  @Input() disable : boolean = false;
  custObj: any;
  isSelected: boolean = false;
  @Output() onSelectedDay = new EventEmitter(); // for emit the output event

  now = dayjs().locale({
    ...locale,
  });

  onChange: any = () => {};
  onTouched: any = () => {};

  writeValue(value: any): void {
    this.customDate = value;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState?(isDisabled: boolean): void {
    this.disable = isDisabled;
  }

  ngOnInit(): void { 
        if (this.customDate != '') {
      this.currentMonth = dayjs(this.customDate);
    } else {
      this.currentMonth = this.now;
    }
    this.customDateInput();

  }


  showDatePicker() {
    this.isShow = !this.isShow;
    this.renderCell();
  }
  numberOnly(event: any): boolean {
    const charCode = (event.which) ? event.which : event.keyCode;
    if (charCode > 31 && (charCode < 48 || charCode > 57)) {
      return false;
    }
    return true;

  }

  customDateInput() {

    if (this.customDate && this.customDate.length == 10) {   
            this.currentMonth = dayjs(this.customDate);
      // console.clear();
<<<<<<< HEAD
      // console.log(this.currentMonth)
=======
>>>>>>> working
      if (this.placeHolder.toLowerCase() == 'yyyy-mm-dd') {
        let arr1 = this.customDate.split('-');
        this.custObj = {
          day: arr1[2],
          isCurrentDay: false,
          isCurrentMonth: false,
          month: arr1[1],
          year: arr1[0],
          isSelected: true
        }
      }

      else if (this.placeHolder.toLowerCase() == 'yyyy-dd-mm') {
        
        let arr2 = this.customDate.split('-');
        this.custObj = {
          day: arr2[1],
          isCurrentDay: false,
          isCurrentMonth: false,
          month: arr2[2],
          year: arr2[0],
          isSelected: true
        }
      }
      else if (this.placeHolder.toLowerCase() == 'dd-mm-yyyy') {
        let arr3 = this.customDate.split('-');
        this.custObj = {
          day: arr3[0],
          isCurrentDay: false,
          isCurrentMonth: false,
          month: arr3[1],
          year: arr3[2],
          isSelected: true
        }
      }
    }
  
    this.getAllDays();
  }

  nextMonth() {
    this.currentMonth = this.currentMonth.add(1, "month");
    this.getAllDays();
  };

  prevMonth() {
    this.currentMonth = this.currentMonth.subtract(1, "month");
    this.getAllDays();
  };

  renderDays() {
    const dateFormat = 'dddd';
    const days = [];

    for (let i = 0; i < 7; i++) {
      days.push(this.now.weekday(i).format(dateFormat)); // Use Moment.js to format the date
    }

    return days;
  }


  getAllDays() {

    let currentDate = this.currentMonth.startOf("month").weekday(0);
    const nextMonth = this.currentMonth.add(1, "month").month();
    // this.onSelectedDay.emit(this.currentMonth.$d);
    this.onSelectedDay.emit(this.customDate)

    let allDates = [];
    let weekDates = [];

    let weekCounter = 1;

    while (currentDate.weekday(0).toObject().months !== nextMonth) {
      const formated = this.formateDateObject(currentDate);

      weekDates.push(formated);

      if (weekCounter === 7) {
        allDates.push({ dates: weekDates });
        weekDates = [];
        weekCounter = 0;
      }
      weekCounter++;
      currentDate = currentDate.add(1, "day");
    }

    this.arrayOfDays = allDates;
    this.renderCell();
  };


  formateDateObject(date: dayjs.Dayjs): any {
    const clonedObject = { ...date.toObject() };
     const formatedObject = {
      day: clonedObject.date,
      month: clonedObject.months,
      year: clonedObject.years,
      isCurrentMonth: clonedObject.months === this.currentMonth.month(),
      isCurrentDay: date.isToday(),
    };

    return formatedObject;
  }


  renderCell() {
    this.rows = [];
    this.arrayOfDays.forEach((week: any, index: number) => {
      week.dates.forEach((d: any, i: number) => {
              if (d.year == this.custObj?.year) {
          if (d.month == this.custObj?.month - 1) {
            if (d.day == this.custObj?.day) {
              this.arrayOfDays[index].dates[i].isSelected = true;
            }
          }
        }
        else {
          this.arrayOfDays[index].dates[i].isSelected = false;
        }
        this.days.push({
          'day': d.day,
          'isCurrentday': d.isCurrentDay,
          'isSelected': d?.isSelected
        })
      });

      this.rows.push(
        this.days
      );
      this.days = []
    });
    return this.rows
  }


  slectedDate(day: number, dayIndex: number, rowIndex: number) {
    this.showDatePicker();
    this.arrayOfDays.map((data: any, index: number) => {
      data.dates.map((rowdata: any, ind: number) => {

        if (rowdata.day == this.arrayOfDays[rowIndex].dates[dayIndex].day) {
          this.arrayOfDays[rowIndex].dates[dayIndex].isSelected = true;

        }
        else {
          this.arrayOfDays[index].dates[ind].isSelected = false;
        }
      })
    }
    )

    let selected = this.arrayOfDays[rowIndex].dates[dayIndex];
    if (selected) {
      let data = [];
      let y = selected.year;
      data.push(y);
      let m
      if (selected.month < 10) {
        m = selected.month + 1;
        m = '0' + m;
      }
      else {
        m = selected.month + 1;
      };

      data.push(m)
      let d
      if (selected.day < 10) {
        d = '0' + selected.day;
      }
      else {
        d = selected.day;
      };
      data.push(d)
      let generate = data.join('-');   
      this.customDate = generate;
      console.log("datepicker",this.customDate,generate);
      this.onChange(this.customDate);
      
    }
    this.customDateInput();
  }
}