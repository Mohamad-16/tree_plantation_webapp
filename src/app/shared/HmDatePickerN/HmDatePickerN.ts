import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnInit,
  Output,
  Renderer2,
  ViewChild,
  forwardRef,
} from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, NG_VALUE_ACCESSOR } from "@angular/forms";
import dayjs from "dayjs";
import locale from "dayjs/locale/en";
import weekdayPlugin from "dayjs/plugin/weekday";
import objectPlugin from "dayjs/plugin/toObject";
import isTodayPlugin from "dayjs/plugin/isToday";
import { HmIcon } from "../HmIcon/HmIcon";
import utc from "dayjs/plugin/utc";
import customParseFormat from "dayjs/plugin/customParseFormat";
import { HmLabel } from "../HmLabel/HmLabel";

@Component({
  selector: "HmDatePickerN",
  templateUrl: "./HmDatePickerN.html",
  styleUrls: ["./HmDatePickerN.css"],
  standalone: true,
  imports: [CommonModule, FormsModule, HmIcon, HmLabel],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => HmDatePickerN),
      multi: true
    }
  ]
})
export class HmDatePickerN implements OnInit {

  onChange: any = () => { };
  onTouched: any = () => { };

  writeValue(value: any): void {
    this.customDate = value;
  }

  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent) {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.isShow = false;
    }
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
  @ViewChild("inputBox") inputBox!: ElementRef;
  private renderer!: Renderer2;

  constructor(private elementRef: ElementRef) {
    dayjs.extend(weekdayPlugin);
    dayjs.extend(objectPlugin);
    dayjs.extend(isTodayPlugin);
    dayjs.extend(utc);
    dayjs.extend(customParseFormat);
    renderer: Renderer2;
  }
  selectedTime!: string;
  minutes: any[] = [];

  hours: any[] = [];
  amPmOptions: string[] = ["AM", "PM"];
  selectedHour!: any;
  selectedMinute!: any;
  isCurrentHour!: any;
  isCurrentMinute!: any;
  selectedAmPm!: any;
  isCurrentAmPm!: any;
  dateFormat = "MMMM YYYY";
  currentMonth: any;
  arrayOfDays: any = [];
  days: any = [];
  rows: any = [];
  isShow: boolean = false;
  isTimeShow: boolean = false;
  currentDate: any;
  position: any;
  @Input() isRequired: boolean = false;
  @Input() requiredMsg: any = ''
  @Input() format: string = 'datePicker'// dateTimePicker | timePicker | datePicker
  @Input() label!: any;
  @Input() mandatory:boolean = false;
  @Input() borderColor: string = ''
  @Input() customDate: any = "";
  @Input() disable: boolean = false;
  @Input() type: string = "datePicker"; // dateTimePicker | timePicker | datePicker
  custObj: any;
  isSelected: boolean = false;
  @Output() onSelectedDay = new EventEmitter(); // for emit the output event

  now = dayjs().locale({
    ...locale,
  });

  ngOnInit(): void {
    // Populate the array with minutes from 0 to 59
    for (let i = 0; i < 60; i++) {
      this.minutes.push(i < 10 ? "0" + i : "" + i);
    }
    for (let i = 1; i <= 12; i++) {
      if (i == 0) {
        this.hours.push(12);
      } else {
        this.hours.push(i < 10 ? "0" + i : "" + i);
      }
    }

    if (this.customDate != "") {
      this.currentMonth = dayjs(this.customDate).format(this.formats[this.format]);
      if (this.type == "dateTimePicker") {
        let arr1 = this.currentMonth.split(" ");
        let arr2 = arr1[1].split(":");
        this.selectedHour = arr2[0];
        this.selectedMinute = arr2[1];
        this.selectedAmPm = arr1[2];
      } else if (this.type == "timePicker") {
        this.customDate = dayjs(this.customDate).format("hh:mm A");
        const timeArr = this.customDate.split(" ");
        this.selectedHour = timeArr[0].split(":")[0];
        this.selectedMinute = timeArr[0].split(":")[1];
        this.selectedAmPm = timeArr[1];
      }
    } else {
      this.currentMonth = this.now;
      this.isCurrentHour = this.now.format("hh");
      this.isCurrentMinute = this.now.format("mm");
      this.isCurrentAmPm = this.now.format("A");
      if (this.type == "dateTimePicker") {
        const currentTime = dayjs().format("hh:mm A");
        const timeArr = currentTime.split(" ");
        this.selectedHour = timeArr[0].split(":")[0];
        this.selectedMinute = timeArr[0].split(":")[1];
        this.selectedAmPm = timeArr[1];
      }
    }
    this.customDateInput();
  }
  formats: any = {
    datePicker: 'DD-MM-YYYY',
    timePicker: 'hh:mm A',
    dateTimePicker: 'DD-MM-YYYY hh:mm A'
  }
  showDatePicker(event?: MouseEvent) {
    this.isShow = !this.isShow;
    this.isTimeShow = false;
    const inputBoxRect = this.inputBox.nativeElement.getBoundingClientRect();
    const inputBoxLeft = inputBoxRect.left;
    const inputBoxWidth = inputBoxRect.width;
    // Calculate the overall width of the viewport
    const windowWidth = window.innerWidth;
    // Calculate the available space to the left and right of the clicked element
    const spaceToLeft = inputBoxLeft;
    const spaceToRight = windowWidth - (inputBoxLeft + inputBoxWidth);
    // Determine the position based on available space
    if (spaceToRight < 300) {
      this.position = "right-0";
    } else if (spaceToLeft > 300) {
      this.position = "left-0";
    }
    this.renderCell();
  }

  numberOnly(event: any): boolean {
    const charCode = event.which ? event.which : event.keyCode;
    if (charCode > 31 && (charCode < 48 || charCode > 57)) {
      return false;
    }
    return true;
  }

  customDateInput() {
    if (
      this.customDate &&
      this.customDate.length &&
      (this.type == "dateTimePicker" || this.type == "datePicker")
    ) {
      this.currentMonth = dayjs(this.customDate);
      if (this.type == "datePicker")
        this.customDate = dayjs(this.customDate).format(this.formats[this.format]);

      // console.clear();
      if (this.formats[this.format].toLowerCase() == "yyyy-mm-dd") {
        let arr1 = this.customDate.split("-");
        this.custObj = {
          day: arr1[2],
          isCurrentDay: false,
          isCurrentMonth: false,
          month: arr1[1],
          year: arr1[0],
          isSelected: true,
        };
      } else if (this.formats[this.format].toLowerCase() == "yyyy-dd-mm") {
        let arr2 = this.customDate.split("-");
        this.custObj = {
          day: arr2[1],
          isCurrentDay: false,
          isCurrentMonth: false,
          month: arr2[2],
          year: arr2[0],
          isSelected: true,
        };
      } else if (this.formats[this.format].toLowerCase() == "dd-mm-yyyy") {
        let arr3 = this.customDate.split("-");
        this.custObj = {
          day: arr3[0],
          isCurrentDay: false,
          isCurrentMonth: false,
          month: arr3[1],
          year: arr3[2],
          isSelected: true,
        };
      } else {
        if (this.type == "dateTimePicker") {
          this.customDate =
            dayjs(this.customDate)
              .set("hour", parseInt(this.selectedHour))
              .set("minute", parseInt(this.selectedMinute))
              .format(`${this.formats[this.format].slice(0, -2)} `) +
            `${this.selectedAmPm}`;
          let arr4 = this.customDate.split(" ");
          let datePart = arr4[0];
          let timePart = arr4[1];
          let dateArr = datePart.split("-");
          let timeArr = timePart.split(":");
          this.custObj = {
            day: dateArr[0],
            isCurrentDay: false,
            isCurrentMonth: false,
            month: dateArr[1],
            year: dateArr[2],
            hour: timeArr[0],
            minute: timeArr[1],
            amPm: arr4[3], // Include AM/PM in custObj
            isSelected: true,
          };
        }
      }
    } else if (this.type == "timePicker") {
      // Ensure that selectedHour, selectedMinute, and selectedAmPm are defined
      if (
        this.selectedHour !== undefined &&
        this.selectedMinute !== undefined &&
        this.selectedAmPm !== undefined
      ) {
        // Format the time with the selected hour, minute, and AM/PM
        this.customDate = `${this.selectedHour}:${this.selectedMinute} ${this.selectedAmPm}`;

        // Split the formatted time to extract hour and minute
        const timeArr = this.customDate.split(":");

        // Update the custObj with the extracted hour, minute, and AM/PM
        this.custObj = {
          hour: timeArr[0],
          minute: timeArr[1].split(" ")[0], // Remove AM/PM from the minute part
          amPm: timeArr[1].split(" ")[1], // Extract AM/PM
          isSelected: true,
        };
      }
    }
    this.getAllDays();
  }

  nextMonth() {
    this.currentMonth = this.currentMonth.add(1, "month");
    this.getAllDays();
  }

  prevMonth() {
    this.currentMonth = this.currentMonth.subtract(1, "month");
    this.getAllDays();
  }

  renderDays() {
    const dateFormat = "dddd";
    const days = [];

    for (let i = 0; i < 7; i++) {
      days.push(this.now.weekday(i).format(dateFormat)); // Use Moment.js to format the date
    }

    return days;
  }

  getAllDays() {
    let currentDate = this.currentMonth.startOf("month").weekday(0);
    const nextMonth = this.currentMonth.add(1, "month").month();
    this.onSelectedDay.emit(this.currentMonth.$d);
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
  }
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
              if (
                this.type == "dateTimePicker" &&
                this.selectedHour == undefined &&
                this.selectedMinute == undefined &&
                this.selectedAmPm == undefined
              ) {
                this.selectedHour = this.custObj?.hour;
                this.selectedMinute = this.custObj?.minute;
                this.selectedAmPm = this.custObj?.amPm;
              } else {
                this.selectedHour = this.selectedHour;
                this.selectedMinute = this.selectedMinute;
                this.selectedAmPm = this.selectedAmPm;
              }
            }
          }
        } else {
          this.arrayOfDays[index].dates[i].isSelected = false;
        }
        this.days.push({
          day: d.day,
          isCurrentday: d.isCurrentDay,
          isSelected: d?.isSelected,
        });
      });

      this.rows.push(this.days);
      this.days = [];
    });
    return this.rows;
  }
  slectedDate(day: number, dayIndex: number, rowIndex: number) {
    if (this.type == "datePicker") {
      this.showDatePicker();
    }
    this.arrayOfDays.map((data: any, index: number) => {
      data.dates.map((rowdata: any, ind: number) => {
        if (rowdata.day == this.arrayOfDays[rowIndex].dates[dayIndex].day) {
          this.arrayOfDays[rowIndex].dates[dayIndex].isSelected = true;
        } else {
          this.arrayOfDays[index].dates[ind].isSelected = false;
        }
      });
    });

    let selected = this.arrayOfDays[rowIndex].dates[dayIndex];
    if (selected) {
      let data = [];
      let y = selected.year;
      data.push(y);
      let m;
      if (selected.month < 10) {
        m = selected.month + 1;
        m = "0" + m;
      } else {
        m = selected.month + 1;
      }

      data.push(m);
      let d;
      if (selected.day < 10) {
        d = "0" + selected.day;
      } else {
        d = selected.day;
      }
      data.push(d);
      let generate = data.join("-");
      this.customDate = generate;
      this.onChange(this.customDate);

    }
    this.customDateInput();
  }
  showTimePicker() {
    this.isShow = !this.isShow;
    this.isTimeShow = !this.isTimeShow;
  }
  selectHour(hour: number) {
    this.selectedHour = hour; // Ensure two digits
    this.updateSelectedTime();
  }

  selectMinute(minute: number) {
    this.selectedMinute = minute; // Ensure two digits
    this.updateSelectedTime();
  }

  selectAmPm(amPm: string) {
    this.selectedAmPm = amPm;
    this.updateSelectedTime();
    this.showTimePicker();
  }

  updateSelectedTime() {
    if (this.type === "dateTimePicker") {
      // Initialize customDate with the current date if it's undefined
      if (!this.customDate) {
        this.customDate = dayjs().format(this.formats[this.format]);
      }

      if (
        this.selectedHour !== undefined &&
        this.selectedMinute !== undefined &&
        this.selectedAmPm !== undefined
      ) {
        // Construct the selected time string
        const formattedTime = `${this.selectedHour}:${this.selectedMinute} ${this.selectedAmPm}`;

        // Parse the custom date using the specified placeholder
        const parsedCustomDate = dayjs(this.customDate, this.formats[this.format]);

        // Ensure that the custom date is valid
        if (parsedCustomDate.isValid()) {
          // Update the time components of the custom date
          const updatedCustomDate =
            parsedCustomDate
              .set("hour", parseInt(this.selectedHour))
              .set("minute", parseInt(this.selectedMinute))
              .format(`${this.formats[this.format].slice(0, -2)} `) +
            `${this.selectedAmPm}`;
          // Now you can use updatedCustomDate wherever you need it
          this.customDate = updatedCustomDate;
          this.onChange(this.customDate);
          this.onSelectedDay.emit(this.customDate)

        } else {
          console.error("Invalid custom date:", this.customDate);
        }
      }
    }
    if (this.type === "timePicker") {
      if (this.selectedHour === undefined) {
        this.selectedHour = this.isCurrentHour;
      }
      if (this.selectedMinute === undefined) {
        this.selectedMinute = this.isCurrentMinute;
      }
      if (this.selectedAmPm === undefined) {
        this.selectedAmPm = this.isCurrentAmPm;
      }
      // Construct the selected time string
      const formattedTime = `${this.selectedHour}:${this.selectedMinute} ${this.selectedAmPm}`;

      // Construct the updated time string
      const updatedTime = `${this.selectedHour}:${this.selectedMinute} ${this.selectedAmPm}`;

      // Update the customDate with the updated time
      this.customDate = updatedTime;
      this.onChange(this.customDate);
      this.onSelectedDay.emit(this.customDate)


    }
  }

}
