import { CommonModule } from '@angular/common';
import { Component, ElementRef, EventEmitter, Input, OnInit, Output } from '@angular/core';
import * as echarts from 'echarts';
@Component({
  selector: 'HmChart',
  templateUrl: './HmChart.html',
  styleUrls: ['./HmChart.css'],
  standalone: true,
  imports: [CommonModule]
})

export class HmChart implements OnInit{
    @Input() width: string = '';
    @Input() height: string = ''; 
    @Input() options: object = {};
    private chartInstance!: any;
    constructor(private elm:ElementRef){

    }
 ngOnInit(): void {
    window.addEventListener('resize', this.resizeHandler);
    const data= document.getElementById('chart')!
    this.chartInstance = echarts.init(data);
  
      this.chartInstance.setOption(this.options);
      window.addEventListener('resize', this.resizeHandler);
 }
 private resizeHandler = () => {
    this.updateChartSize();
  };

  private updateChartSize(): void {
    if (this.chartInstance) {
        
        
        this.chartInstance?.resize();
    }
  }
}