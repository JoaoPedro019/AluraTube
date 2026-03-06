import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TagModule } from 'primeng/tag';
import { RouterModule } from '@angular/router';
import { FeedbackService } from '../../../core/services/feedback.service';
import { Feedback } from '../../../core/models/feedback.model';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge/sentiment-badge.component';

@Component({
  selector: 'app-feedback-list',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, InputTextModule, TagModule, RouterModule, SentimentBadgeComponent],
  template: `
    <div class="p-4 surface-ground min-h-full">
      <div class="flex justify-content-between align-items-center mb-4">
        <div>
          <h1 class="text-3xl font-bold text-900 mb-2">Lista de Feedbacks</h1>
          <p class="text-600 m-0">Consulte e gerencie feedbacks enviados e recebidos.</p>
        </div>
        <button pButton pRipple label="Novo Feedback" icon="pi pi-plus" class="p-button-primary" routerLink="../form"></button>
      </div>

      <div class="surface-card shadow-2 p-4 border-round">
        <p-table [value]="feedbacks" [paginator]="true" [rows]="10" responsiveLayout="scroll" [globalFilterFields]="['content']">
          <ng-template pTemplate="header">
            <tr>
              <th>ID</th>
              <th>Destino</th>
              <th>Conteúdo</th>
              <th>Score</th>
              <th>Sentimento</th>
              <th>Data</th>
              <th>Ações</th>
            </tr>
          </ng-template>
          <ng-template pTemplate="body" let-f>
            <tr>
              <td><span class="font-medium text-900">{{ f.id }}</span></td>
              <td><p-tag [value]="f.targetType" severity="secondary"></p-tag></td>
              <td>
                <span class="text-700 text-sm block white-space-nowrap overflow-hidden text-overflow-ellipsis" style="max-width: 300px;">
                  {{ f.content }}
                </span>
              </td>
              <td>
                <div class="flex gap-1">
                  <i class="pi pi-star-fill text-yellow-500" *ngFor="let s of [].constructor(f.score)"></i>
                </div>
              </td>
              <td>
                <app-sentiment-badge *ngIf="f.sentimentAnalysis" [sentiment]="f.sentimentAnalysis.classification"></app-sentiment-badge>
              </td>
              <td>{{ f.createdAt | date:'shortDate' }}</td>
              <td>
                <button pButton pRipple icon="pi pi-eye" class="p-button-text p-button-secondary" [routerLink]="['../detail', f.id]"></button>
              </td>
            </tr>
          </ng-template>
        </p-table>
      </div>
    </div>
  `
})
export class FeedbackListComponent implements OnInit {
  feedbacks: Feedback[] = [];

  constructor(private feedbackService: FeedbackService) {}

  ngOnInit() {
    this.feedbackService.getFeedbacks().subscribe(f => this.feedbacks = f);
  }
}
