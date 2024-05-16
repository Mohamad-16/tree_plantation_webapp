import { Injectable } from "@angular/core";
import { DatePipe } from "@angular/common";
import dayjs from "dayjs";

@Injectable({
  providedIn: "root",
})
export class TimeFormatService {
  constructor(private datePipe: DatePipe) { }

  // Format time to 12-hour format with AM/PM
  formatTime(timeString: string): string {
    const [hours, minutes] = timeString.split(":").map(Number);
    const time = dayjs().hour(hours).minute(minutes);
    return time.format("hh:mm A");
  }

  // Convert 12-hour time to 24-hour time
  convert12to24(time12: string): string {
    return dayjs(time12, "hh:mm A").format("HH:mm:ss");
  }

  formatDateToSubmit(dateString: string): string {
    // If the date string is in "dd-mm-yyyy" format, convert it to "yyyy-mm-dd"
    if (dateString.match(/^\d{2}-\d{2}-\d{4}$/)) {
      return dayjs(dateString, "DD-MM-YYYY").format("YYYY-MM-DD");
    } else {
      // If the date string is already in "yyyy-mm-dd" format, return it as is
      return dateString;
    }
  }



  // Format date to DD-MM-YYYY (for display)
  formatDateToDisplay(dateString: string): string {
    return dayjs(dateString).format("DD-MM-YYYY");
  }

  // Handle cases where dateString is already in YYYY-MM-DD format
  formatDate1(dateString: string): string {
    return dayjs(dateString).format("YYYY-MM-DD");
  }

  // Use Angular's DatePipe to format date if necessary
  formatDate3(dateString: string): string {
    const date = dayjs(dateString, "YYYY-MM-DD").toDate();
    return date ? this.datePipe.transform(date, "dd-MM-yyyy") || "" : "";
  }

  // Custom format to DD MMM YYYY (e.g., 16 May 2024)
  formatDate(dateString: string): string {
    return dayjs(dateString).format("DD MMM YYYY");
  }

  // Format date to YYYY-MM-DD using DatePipe
  formatDate2(dateString: string): string {
    const date = dayjs(dateString, "DD-MM-YYYY").toDate();
    return date ? this.datePipe.transform(date, "yyyy-MM-dd") || "" : "";
  }
}
