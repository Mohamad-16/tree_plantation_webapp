import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'HmToggle',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './HmToggle.html',
  styleUrls: ['./HmToggle.css']
})
export class HmToggle implements OnInit {
  @Output() onToggleChange: EventEmitter<boolean> = new EventEmitter<boolean>();
  
@Input()  isChecked: boolean = false;
  @Input() variant = 'primary';
  @Input() toggleTitle = '';
  @Input() SubToggleTitle = '';

  constructor() { }

  ngOnInit(): void { }

  /**
   * Determines whether toggle on
   */
  onToggle() {
    this.isChecked = !this.isChecked;
    // console.log(' this.isChecked', this.isChecked);
    this.onToggleChange.emit(this.isChecked);
  }

  variantData:any={
    "primary":
      {
        "toggle":"bg-gray-200 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800  peer dark:bg-darkhmc-700  peer-checked:after:border-white  after:bg-white after:border-gray-300  dark:border-darkhmc-600 peer-checked:bg-blue-600",
        "toggleTitle":"text-gray-900",
        "toggleSubTitle":"text-gray-500",
      },
      
      
      "secondary": {
        "toggle": "bg-red-200 peer-focus:ring-green-300 dark:peer-focus:ring-green-800  peer dark:bg-darkhmc-700  peer-checked:after:border-white  after:bg-white after:border-green-300  dark:border-darkhmc-600 peer-checked:bg-green-600 peer-checked:after:border-green-600",
        "toggleTitle": "text-gray-900",
        "toggleSubTitle": "text-gray-500"
      }
      
      
     
      
    
  }

  
}

