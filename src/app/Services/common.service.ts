import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CommonService {

  constructor() { }

  getCurrentDateTime(id: number): string {
    // id = 1[date with time]/2[date time with timezone]/3[date]

    const currentDate = new Date();

    // date with time : 2024-02-20 17:37:40  
    const formattedDate1 = currentDate.toISOString().slice(0, 19).replace('T', ' ');
    // date time with time zone : 2024-02-20T17:37:40.016Z
    const formattedDate = currentDate.toISOString();

    // date only : 2024-02-20
    const currentDate1 = new Date().toISOString().split('T')[0];
    if(id == 1){
      return formattedDate1

    }else if(id == 2){
      return formattedDate
    }
    else{
      return currentDate1
    }
  }

  removePrefix(text: string | undefined, prefix: string): string {
    // Check if text is undefined or null
    if (text === undefined || text === null) {
      return '';  
    }
    // Check if the text starts with the prefix
    if (text.startsWith(prefix)) {
      console.log("trim text",text.substring(prefix.length));
      
      return text.substring(prefix.length);
    } else {
      
      return text;
    }
  }


}
