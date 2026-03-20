import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TextareaModule } from 'primeng/textarea';
import { ButtonModule } from 'primeng/button';
import { RatingModule } from 'primeng/rating';
import { AutoResizeDirective } from '../../../shared/directives/auto-resize.directive';
import { SentimentService } from '../../../core/services/feedback.service';
import { WritingAssistantService } from '../../../core/services/writing-assistant.service';
import { SentimentResult } from '../../../core/models/feedback.model';
import { SentimentBadgeComponent } from '../../../shared/components/sentiment-badge.component';
import { debounceTime, Subject } from 'rxjs';

@Component({
  selector: 'app-feedback-form',
  standalone: true,
  imports: [CommonModule, FormsModule, TextareaModule, ButtonModule, RatingModule, AutoResizeDirective, SentimentBadgeComponent],
  template: `
    <div class="flex flex-column gap-4">
      <div class="flex flex-column gap-2">
        <label class="font-bold">Conteúdo do Feedback</label>
        <textarea pTextarea appAutoResize rows="5" [(ngModel)]="content" (ngModelChange)="onContentChange()" class="w-full"></textarea>
      </div>

      <div class="flex align-items-center gap-4">
        <div class="flex flex-column gap-2">
          <label class="font-bold">Nota</label>
          <p-rating [(ngModel)]="score"></p-rating>
        </div>
        <div class="flex flex-column gap-2" *ngIf="preview">
          <label class="font-bold">Análise em Tempo Real</label>
          <app-sentiment-badge [sentiment]="preview.classification"></app-sentiment-badge>
        </div>
      </div>

      <div *ngIf="suggestions.length > 0" class="surface-ground p-3 border-round">
        <div class="font-bold mb-2">Sugestões do Assistente:</div>
        <ul class="m-0 p-0 pl-3">
          <li *ngFor="let s of suggestions" class="text-sm text-700 mb-1">{{ s }}</li>
        </ul>
      </div>

      <p-button label="Enviar Feedback" severity="primary" (onClick)="submit()"></p-button>
    </div>
  `
})
export class FeedbackFormComponent {
  @Output() submitted = new EventEmitter<void>();
  content = '';
  score = 5;
  preview?: SentimentResult;
  suggestions: string[] = [];
  private contentSubject = new Subject<string>();

  constructor(
    private sentimentService: SentimentService,
    private writingService: WritingAssistantService
  ) {
    this.contentSubject.pipe(debounceTime(800)).subscribe(val => {
      this.sentimentService.analyzePreview(val).subscribe(data => this.preview = data);
      this.writingService.getSuggestions(val).subscribe(data => this.suggestions = data);
    });
  }

  onContentChange() {
    this.contentSubject.next(this.content);
  }

  submit() {
    this.submitted.emit();
  }
}
