import { DatePipe } from "@angular/common";
import { Injectable } from "@angular/core";

@Injectable({
  providedIn: "root",
})
export class TimeFormatService {
  constructor(private datePipe: DatePipe) {}

  // Parse the time string and format it
  formatTime(timeString: string): string {
    const timeParts = timeString.split(":");
    const hours = parseInt(timeParts[0]);
    const minutes = parseInt(timeParts[1]);

    let formattedTime = "";

    // Format hours
    if (hours === 0) {
      formattedTime += "12"; // 12 AM
    } else if (hours < 12) {
      formattedTime += hours.toString(); // AM hours
    } else if (hours === 12) {
      formattedTime += "12"; // 12 PM
    } else {
      formattedTime += (hours - 12).toString(); // PM hours
    }

    // Add minutes
    formattedTime += ":" + (minutes < 10 ? "0" : "") + minutes.toString();

    // Add AM/PM
    formattedTime += hours < 12 ? " AM" : " PM";

    return formattedTime;
  }

  convert12to24(time12: string): string {
    if (!time12 || typeof time12 !== "string") {
      console.error("Invalid input:", time12);
      return ""; // or throw an error, depending on your use case
    }

    const [timePart, meridiem] = time12.split(" ");
    if (!timePart || !meridiem) {
      console.error("Invalid time format:", time12);
      return ""; // or throw an error, depending on your use case
    }

    let [hour, minute] = timePart.split(":").map(Number); // Change const to let

    if (isNaN(hour) || isNaN(minute)) {
      console.error("Invalid time format:", time12);
      return ""; // or throw an error, depending on your use case
    }

    if (meridiem.toLowerCase() === "pm" && hour !== 12) {
      hour += 12;
    } else if (meridiem.toLowerCase() === "am" && hour === 12) {
      hour = 0;
    }

    return `${hour.toString().padStart(2, "0")}:${minute
      .toString()
      .padStart(2, "0")}:00`;
  }

  formatDate1(dateString: string): string {
    // Parse the input date string
    const date = new Date(dateString);

    // Get the year, month, and day components
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, "0"); // Month is zero-based
    const day = date.getDate().toString().padStart(2, "0");

    // Construct the formatted date string in "YYYY-MM-DD" format
    // const formattedDate = `${day}-${month}-${year}`;
    const formattedDate = `${year}-${month}-${day}`;

    return formattedDate;
  }

  formatDate3(inputDate: string): string {
    const [year, month, day] = inputDate.split("-").map(Number);
    const formattedDate = new Date(year, month - 1, day);
    if (formattedDate && !isNaN(formattedDate.getTime())) {
            return this.datePipe.transform(formattedDate, "dd-MM-yyyy") || ""; 
    } else {
      return "";  
    }
  }

  formatDate(dateString: string): string {
    // Parse the input date string
    const date = new Date(dateString);

    // Define month names
    const monthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const year = date.getFullYear();
    const month = monthNames[date.getMonth()];
    const day = date.getDate().toString().padStart(2, "0");
    // Construct the formatted date string in "DD MMM YYYY" format
    const formattedDate = `${day} ${month} ${year}`;

    return formattedDate;
  }

 

  formatDate2(inputDate: string): string {
    const [year, month, day] = inputDate.split("-").map(Number);
    const formattedDate = new Date(year, month - 1, day);
    if (formattedDate && !isNaN(formattedDate.getTime())) {
      return this.datePipe.transform(formattedDate, "yyyy-MM-dd") || ""; 
    } else {
      return "";  
    }
  }
}
