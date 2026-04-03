import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { FeedbackCardComponent } from '../../shared/components/feedback-card.component';
import { FeedbackService } from '../../core/services/feedback.service';
import { Feedback } from '../../core/models/feedback.model';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-feedback-list',
  standalone: true,
  imports: [CommonModule, FeedbackCardComponent, ButtonModule, RouterModule],
  template: `
    <div class="flex justify-content-between align-items-center mb-4">
      <h2 class="text-2xl font-bold m-0">Feedbacks Recentes</h2>
      <p-button label="Novo Feedback" icon="pi pi-plus" [routerLink]="['/feedback/new']"></p-button>
    </div>

    <div class="grid">
      <div class="col-12 lg:col-8">
        <app-feedback-card *ngFor="let f of feedbacks" [feedback]="f"></app-feedback-card>
      </div>
      <div class="col-12 lg:col-4">
        <div class="surface-card p-4 border-round-lg shadow-1 h-full">
          <h3 class="mt-0 mb-4 font-bold border-bottom-1 border-gray-100 pb-3">Resumo da Rede</h3>
          <div class="flex flex-column gap-4">
            <div class="flex align-items-center justify-content-between">
              <span class="text-600">Total Enviados</span>
              <span class="font-bold">42</span>
            </div>
            <div class="flex align-items-center justify-content-between">
              <span class="text-600">Total Recebidos</span>
              <span class="font-bold">18</span>
            </div>
            <div class="flex align-items-center justify-content-between">
              <span class="text-600">Média de Sentimento</span>
              <span class="text-green-500 font-bold">84% Positivo</span>
            </div>
          </div>
          <button class="w-full mt-6 p-button p-button-outlined p-button-info">Gerar Relatório Consolidado</button>
        </div>
      </div>
    </div>
  `
})
export class FeedbackListComponent implements OnInit {
  private feedbackService = inject(FeedbackService);
  feedbacks: Feedback[] = [];

  ngOnInit() {
    this.feedbackService.getFeedbacks().subscribe(data => this.feedbacks = data);
  }
}
