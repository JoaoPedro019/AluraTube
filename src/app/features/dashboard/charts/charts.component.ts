import { Component, Input, OnInit, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';

@Component({
  selector: 'app-charts',
  standalone: true,
  imports: [CommonModule, ChartModule],
  template: `
    <div class="chart-container">
      <p-chart type="doughnut" [data]="chartData" [options]="chartOptions"></p-chart>
    </div>
  `,
  styles: [`
    .chart-container {
      width: 100%;
      height: 300px;
      display: flex;
      justify-content: center;
    }
  `]
})
export class ChartsComponent implements OnInit, OnChanges {
  @Input() data: any;
  chartData: any;
  chartOptions: any;

  ngOnInit() {
    this.initChart();
  }

  ngOnChanges() {
    this.initChart();
  }

  initChart() {
    if (!this.data) return;

    this.chartData = {
      labels: ['Positivo', 'Negativo', 'Neutro'],
      datasets: [
        {
          data: [this.data.positive, this.data.negative, this.data.neutral],
          backgroundColor: ['#4caf50', '#f44336', '#ffc107'],
          hoverBackgroundColor: ['#66bb6a', '#ef5350', '#ffca28']
        }
      ]
    };

    this.chartOptions = {
      plugins: {
        legend: {
          position: 'bottom'
        }
      },
      cutout: '60%'
    };
  }
}
