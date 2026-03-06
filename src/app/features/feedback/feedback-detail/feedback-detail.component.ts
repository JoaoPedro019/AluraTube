import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { FeedbackService } from '../../../core/services/feedback.service';
import { Feedback } from '../../../core/models/feedback.model';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge/sentiment-badge.component';

@Component({
  selector: 'app-feedback-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule, CardModule, TagModule, SentimentBadgeComponent],
  template: `
    <div class="p-4 surface-ground min-h-full" *ngIf="feedback">
      <div class="flex justify-content-between align-items-center mb-4">
        <div>
          <h1 class="text-3xl font-bold text-900 mb-2">Detalhes do Feedback</h1>
          <p class="text-600 m-0">Consulte os resultados da análise de IA para este feedback.</p>
        </div>
        <button pButton pRipple icon="pi pi-arrow-left" label="Voltar" class="p-button-text p-button-secondary" routerLink="../../list"></button>
      </div>

      <div class="grid">
        <div class="col-12 lg:col-8">
          <p-card header="Conteúdo do Feedback">
            <div class="flex flex-column gap-3">
               <div class="flex justify-content-between align-items-center mb-3">
                  <div class="flex align-items-center gap-3">
                    <span class="text-xs text-500">ID: {{ feedback.id }}</span>
                    <p-tag [value]="feedback.targetType" severity="secondary"></p-tag>
                  </div>
                  <div class="flex gap-1">
                    <i class="pi pi-star-fill text-yellow-500" *ngFor="let s of [].constructor(feedback.score)"></i>
                  </div>
               </div>

               <p class="text-700 italic border-left-3 border-200 pl-4 py-2 line-height-3 text-lg">
                 "{{ feedback.content }}"
               </p>

               <div class="mt-4 flex flex-wrap gap-2">
                 <span *ngFor="let cat of feedback.categories" class="px-3 py-1 bg-blue-100 text-blue-700 border-round font-medium text-sm">
                   {{ cat }}
                 </span>
               </div>

               <div class="mt-4 pt-3 border-top-1 border-100 flex justify-content-between text-xs text-500">
                 <span>Criado em: {{ feedback.createdAt | date:'short' }}</span>
                 <span>Última atualização: {{ feedback.updatedAt | date:'short' }}</span>
               </div>
            </div>
          </p-card>
        </div>

        <div class="col-12 lg:col-4">
          <p-card header="Análise de IA (Pós-envio)">
            <div *ngIf="feedback.sentimentAnalysis" class="flex flex-column gap-4">
               <div class="flex justify-content-between align-items-center pb-3 border-bottom-1 border-100">
                  <span class="font-medium text-700">Classificação:</span>
                  <app-sentiment-badge [sentiment]="feedback.sentimentAnalysis.classification"></app-sentiment-badge>
               </div>

               <div class="pb-3 border-bottom-1 border-100">
                  <span class="block font-medium text-700 mb-2">Score de Sentimento:</span>
                  <div class="flex align-items-center gap-3">
                    <div class="flex-grow-1 bg-200 border-round h-1rem">
                      <div class="bg-primary border-round h-1rem" [style.width]="(feedback.sentimentAnalysis.score * 100) + '%'"></div>
                    </div>
                    <span class="font-bold text-900">{{ (feedback.sentimentAnalysis.score * 100).toFixed(0) }}%</span>
                  </div>
               </div>

               <div>
                  <span class="block font-medium text-700 mb-2">Palavras-chave:</span>
                  <div class="flex gap-2 flex-wrap">
                    <span *ngFor="let kw of feedback.sentimentAnalysis.keywords" class="text-xs px-2 py-1 bg-primary-100 text-primary-700 border-round">{{ kw }}</span>
                  </div>
               </div>

               <div *ngIf="feedback.sentimentAnalysis.biasWarnings.length > 0" class="p-3 bg-red-50 border-round border-left-3 border-red-500 mt-2">
                 <span class="text-xs font-bold text-red-700 block mb-1">Avisos de Viés IA:</span>
                 <p *ngFor="let bw of feedback.sentimentAnalysis.biasWarnings" class="text-xs text-red-700 m-0">- {{ bw }}</p>
               </div>

               <div class="p-3 bg-purple-50 border-round mt-3">
                 <p class="text-xs text-purple-700 font-medium m-0">A IA sugere que este feedback ajuda no desenvolvimento profissional contínuo.</p>
               </div>
            </div>
          </p-card>
        </div>
      </div>
    </div>
  `
})
export class FeedbackDetailComponent implements OnInit {
  feedback?: Feedback;

  constructor(
    private route: ActivatedRoute,
    private feedbackService: FeedbackService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.feedbackService.getFeedbackById(id).subscribe(f => this.feedback = f);
  }
}
