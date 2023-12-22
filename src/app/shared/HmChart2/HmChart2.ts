import { Component, Input } from '@angular/core';
import Chart from 'chart.js/auto';


@Component({
  selector: 'HmChart2',
  templateUrl: './HmChart2.html',
 standalone:true
})
export class HmChart2Component {


  constructor() {}
  @Input() title = ''; 
  chart: any = [];
  @Input() result: any;
  @Input() chartData: any;
  @Input() chartLabel: any;


  ngOnInit() {

    this.chartLabel=['January', 'February', 'March', 'April', 'May', 'June', 'July'];
      this.chart = new Chart('canvas', {
        type: 'bar',
        data: {
          labels: this.chartLabel,
          datasets: [
            {
              data: [200,300,400,500,700,200,100,900],
              borderColor: '#3e95cd',
              label: 'data 1',
              backgroundColor: 'rgb(255, 99, 132)',
              stack: 'Stack 0',
            },
            {
              data: [200,300,400,500,700,200,100,900],
              borderColor: '#3e95cd',
              label: 'data 2',
              backgroundColor: 'rgb(75, 192, 192)',
      stack: 'Stack 0',
            },
            {
              data: [200,300,400,500,700,200,100,900],
              borderColor: '#3e95cd',
              label: 'data 3',
              backgroundColor: 'rgb(53, 162, 235)',
      stack: 'Stack 0',
            },
          ],
        },
      });
  }
}
