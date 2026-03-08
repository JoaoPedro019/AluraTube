import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FeedbackService } from '../../core/services/feedback.service';
import { SentimentService } from '../../core/services/sentiment.service';
import { Feedback } from '../../core/models/feedback.model';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { TextareaModule } from 'primeng/textarea';
import { RatingModule } from 'primeng/rating';
import { MultiSelectModule } from 'primeng/multiselect';
import { FormsModule } from '@angular/forms';
import { SentimentBadgeComponent } from '../../shared/components/sentiment-badge.component';

@Component({
  selector: 'app-feedback-list',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, DialogModule, TextareaModule, RatingModule, MultiSelectModule, FormsModule, SentimentBadgeComponent],
  template: `
    <div class="p-card shadow-2 p-4">
      <div class="flex justify-content-between align-items-center mb-4">
        <h2 class="m-0">Plataforma de Feedback Contínuo</h2>
        <p-button label="Novo Feedback" icon="pi pi-plus" (onClick)="showDialog()"></p-button>
      </div>
      <p-table [value]="feedbacks" [responsiveLayout]="'scroll'">
        <ng-template pTemplate="header">
          <tr>
            <th>Destinatário</th>
            <th>Tipo</th>
            <th>Score</th>
            <th>Sentimento</th>
            <th>Categorias</th>
            <th>Data</th>
          </tr>
        </ng-template>
        <ng-template pTemplate="body" let-feedback>
          <tr>
            <td>{{ feedback.targetId }}</td>
            <td>{{ feedback.targetType }}</td>
            <td><p-rating [ngModel]="feedback.score" [readonly]="true" [stars]="5"></p-rating></td>
            <td><app-sentiment-badge [sentiment]="feedback.sentimentAnalysis?.classification" [label]="feedback.sentimentAnalysis?.classification"></app-sentiment-badge></td>
            <td>{{ feedback.categories.join(', ') }}</td>
            <td>{{ feedback.createdAt | date:'dd/MM/yyyy' }}</td>
          </tr>
        </ng-template>
      </p-table>

      <p-dialog header="Registrar Feedback" [(visible)]="display" [modal]="true" [style]="{width: '50vw'}">
        <div class="flex flex-column gap-3">
          <div class="flex flex-column gap-1">
             <label for="target" class="font-medium">Para (ID)</label>
             <input pInputText id="target" [(ngModel)]="newFeedback.targetId" class="w-full" />
          </div>
          <div class="flex flex-column gap-1">
             <label class="font-medium">Score</label>
             <p-rating [(ngModel)]="newFeedback.score" [stars]="5"></p-rating>
          </div>
          <div class="flex flex-column gap-1">
             <label class="font-medium">Categorias</label>
             <p-multiSelect [options]="categories" [(ngModel)]="newFeedback.categories" class="w-full"></p-multiSelect>
          </div>
          <div class="flex flex-column gap-1">
             <div class="flex justify-content-between">
                <label class="font-medium">Conteúdo</label>
                <app-sentiment-badge *ngIf="previewSentiment" [sentiment]="previewSentiment.classification" [label]="previewSentiment.classification"></app-sentiment-badge>
             </div>
             <textarea pTextarea rows="5" [(ngModel)]="newFeedback.content" (ngModelChange)="analyzePreview($event)" class="w-full"></textarea>
             <div class="mt-2 text-xs text-blue-500 font-italic" *ngFor="let sug of suggestions">
                <i class="pi pi-info-circle mr-1"></i> {{ sug }}
             </div>
          </div>
        </div>
        <ng-template pTemplate="footer">
          <p-button label="Cancelar" icon="pi pi-times" (onClick)="display=false" severity="secondary"></p-button>
          <p-button label="Enviar Feedback" icon="pi pi-check" (onClick)="saveFeedback()" [disabled]="!newFeedback.content"></p-button>
        </ng-template>
      </p-dialog>
    </div>
  `
})
export class FeedbackListComponent implements OnInit {
  feedbacks: Feedback[] = [];
  display = false;
  newFeedback: any = { targetId: '', targetType: 'STUDENT', content: '', score: 5, categories: [] };
  categories: string[] = ['TECHNICAL_SKILLS', 'COMMUNICATION', 'PUNCTUALITY', 'PROACTIVITY', 'TEAMWORK'];
  previewSentiment: any;
  suggestions: string[] = [];

  constructor(private feedbackService: FeedbackService, private sentimentService: SentimentService) {}

  ngOnInit() {
    this.feedbackService.getFeedbacks().subscribe((data: Feedback[]) => this.feedbacks = data);
  }

  showDialog() {
    this.display = true;
    this.newFeedback = { targetId: '', targetType: 'STUDENT', content: '', score: 5, categories: [] };
    this.previewSentiment = null;
    this.suggestions = [];
  }

  analyzePreview(content: string) {
    if (content && content.length > 5) {
      this.sentimentService.previewSentiment(content).subscribe((s: any) => this.previewSentiment = s);
      this.sentimentService.getWritingSuggestions(content).subscribe((s: string[]) => this.suggestions = s);
    }
  }

  saveFeedback() {
    this.feedbackService.createFeedback({
      ...this.newFeedback,
      sentimentAnalysis: this.previewSentiment,
      status: 'SUBMITTED'
    }).subscribe(() => {
      this.display = false;
      this.ngOnInit();
    });
  }
}
