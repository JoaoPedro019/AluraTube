import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TextareaModule } from 'primeng/textarea';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { SelectModule } from 'primeng/select';
import { MultiSelectModule } from 'primeng/multiselect';
import { SentimentBadgeComponent } from '../../shared/components/sentiment-badge.component';
import { FeedbackService } from '../../core/services/feedback.service';
import { debounceTime } from 'rxjs';

@Component({
  selector: 'app-feedback-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, TextareaModule, ButtonModule, CardModule, SelectModule, MultiSelectModule, SentimentBadgeComponent],
  template: `
    <div class="grid">
      <div class="col-12 md:col-8">
        <p-card header="Novo Feedback">
          <form [formGroup]="feedbackForm" (ngSubmit)="onSubmit()" class="flex flex-column gap-4">
            <div class="field">
              <label for="target" class="block mb-2 font-medium">Destinatário</label>
              <p-select formControlName="targetId" [options]="targets" optionLabel="name" optionValue="id" placeholder="Selecione um aluno ou empresa" class="w-full"></p-select>
            </div>

            <div class="field">
              <label for="categories" class="block mb-2 font-medium">Categorias</label>
              <p-multiSelect formControlName="categories" [options]="categories" placeholder="Selecione categorias" class="w-full"></p-multiSelect>
            </div>

            <div class="field">
              <label for="content" class="block mb-2 font-medium">Conteúdo do Feedback</label>
              <textarea pTextarea formControlName="content" rows="6" class="w-full" placeholder="Descreva o desempenho..."></textarea>
            </div>

            <div class="flex justify-content-end gap-3 mt-4">
              <p-button label="Cancelar" severity="secondary" type="button"></p-button>
              <p-button label="Enviar Feedback" severity="primary" type="submit" [disabled]="feedbackForm.invalid"></p-button>
            </div>
          </form>
        </p-card>
      </div>

      <div class="col-12 md:col-4">
        <p-card header="Análise em Tempo Real">
          <div class="flex flex-column gap-4">
            <div class="flex align-items-center justify-content-between p-3 bg-gray-50 border-round-lg">
              <span class="font-medium">Sentimento Predominate</span>
              <app-sentiment-badge [sentiment]="predictedSentiment"></app-sentiment-badge>
            </div>

            <div class="p-3 bg-gray-50 border-round-lg" *ngIf="suggestions.length > 0">
              <span class="font-medium block mb-3 text-primary"><i class="pi pi-sparkles mr-2"></i>Assistente de Redação</span>
              <ul class="list-none p-0 m-0">
                <li *ngFor="let s of suggestions" class="flex align-items-start mb-2">
                  <i class="pi pi-check text-green-500 mr-2 mt-1"></i>
                  <span class="text-700 text-sm italic">{{ s }}</span>
                </li>
              </ul>
            </div>

            <div class="p-3 bg-blue-50 border-round-lg border-left-3 border-blue-500">
                <p class="m-0 text-700 text-sm">
                    <strong>Dica CIEE:</strong> Tente ser o mais específico possível ao mencionar comportamentos observados.
                </p>
            </div>
          </div>
        </p-card>
      </div>
    </div>
  `
})
export class FeedbackFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private feedbackService = inject(FeedbackService);

  feedbackForm!: FormGroup;
  predictedSentiment: 'POSITIVE' | 'NEGATIVE' | 'NEUTRAL' = 'NEUTRAL';
  suggestions: string[] = [];

  targets = [
    { id: 'st1', name: 'Ana Estagiária' },
    { id: 'st2', name: 'Lucas Oliveira' },
    { id: 'c1', name: 'Tech Solutions Ltda' }
  ];

  categories = [
    'TECHNICAL_SKILLS', 'COMMUNICATION', 'PUNCTUALITY', 'PROACTIVITY', 'TEAMWORK'
  ];

  ngOnInit() {
    this.feedbackForm = this.fb.group({
      targetId: ['', Validators.required],
      categories: [[]],
      content: ['', [Validators.required, Validators.minLength(10)]]
    });

    this.feedbackForm.get('content')?.valueChanges.pipe(
      debounceTime(800)
    ).subscribe(val => this.analyzeContent(val));
  }

  analyzeContent(text: string) {
    if (!text || text.length < 10) return;

    // Mocking real-time analysis
    const lowerText = text.toLowerCase();
    if (lowerText.includes('bom') || lowerText.includes('excelente') || lowerText.includes('parabéns')) {
      this.predictedSentiment = 'POSITIVE';
      this.suggestions = ['Excelente! O tom é encorajador.', 'Considere mencionar um exemplo prático.'];
    } else if (lowerText.includes('melhorar') || lowerText.includes('atraso') || lowerText.includes('dificuldade')) {
      this.predictedSentiment = 'NEGATIVE';
      this.suggestions = ['O tom parece crítico.', 'Tente sugerir um plano de ação para melhoria.'];
    } else {
      this.predictedSentiment = 'NEUTRAL';
      this.suggestions = [];
    }
  }

  onSubmit() {
    if (this.feedbackForm.valid) {
      this.feedbackService.createFeedback(this.feedbackForm.value).subscribe(() => {
        alert('Feedback enviado com sucesso!');
        this.feedbackForm.reset();
      });
    }
  }
}
