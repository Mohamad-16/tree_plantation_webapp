import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'HmProgressStepper',
  standalone: true,
  imports: [CommonModule],
  templateUrl: 'HmProgressStepper.html',
  styleUrls: ['./HmProgressStepper.css']
})
export class HmProgressStepper implements OnInit {
  //common object for width
  widthData: any = {
    xs: 'w-[50px]',
    sm: 'w-[100px]',
    md: 'w-[200px]',
    lg: 'w-[300px]',
    xl: 'w-[400px]',
    full: 'w-full',
  };
  //common object for variant
  variantData: any = {
    primary: {
      progress: 'bg-hmc-200',
      completed: 'bg-hmc-600',
      pending: 'bg-gray-200',
      content: 'text-hmc-700',
    },
  };
  @Input() stepperData: any = []; //getting stepper data using input decorator
  @Input() variant: string = 'primary'; // "primary"[default]
  @Input() width: string = 'md'; //getting width data using input decorator
  stepperDetails: any;
  constructor() {}
  ngOnInit(): void {
<<<<<<< HEAD
    // console.log(this.stepperData);
=======
>>>>>>> working
    this.stepperDetails = this.stepperData;
  }
}