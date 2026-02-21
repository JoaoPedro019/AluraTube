import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartModule } from 'primeng/chart';

@Component({
  selector: 'app-dashboard-charts',
  standalone: true,
  imports: [CommonModule, ChartModule],
  template: `
    <div class="card">
      <p-chart type="doughnut" [data]="data" [options]="options"></p-chart>
    </div>
  `
})
export class DashboardChartsComponent implements OnInit {
  @Input() distribution = { positive: 0, negative: 0, neutral: 0 };
  data: any;
  options: any;

  ngOnInit() {
    this.data = {
      labels: ['Positivo', 'Negativo', 'Neutro'],
      datasets: [{
        data: [this.distribution.positive, this.distribution.negative, this.distribution.neutral],
        backgroundColor: ['#4ade80', '#f87171', '#94a3b8']
      }]
    };
    this.options = { plugins: { legend: { position: 'bottom' } } };
  }
}
