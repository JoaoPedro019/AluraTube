import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sentiment-analyzer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card p-4 border-round surface-card border-1 border-gray-200">
        <h3>Analisador de Sentimento IA</h3>
        <p class="text-600">Este componente utiliza Mistral3b para analisar o tom emocional dos textos em tempo real.</p>
        <div class="p-5 border-dashed border-gray-300 border-round flex flex-column align-items-center justify-content-center bg-gray-50">
            <i class="pi pi-bolt text-4xl text-yellow-500 mb-3"></i>
            <span class="font-bold">Mecanismo Ativo</span>
        </div>
    </div>
  `
})
export class SentimentAnalyzerComponent {}
