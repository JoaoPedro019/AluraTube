import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-sentiment-analyzer',
  standalone: true,
  imports: [CommonModule, CardModule],
  template: `
    <p-card header="Análise de Sentimento Histórica">
      <p>Página em desenvolvimento: Visualização de tendências de sentimento ao longo do tempo.</p>
    </p-card>
  `
})
export class SentimentAnalyzerComponent {}
