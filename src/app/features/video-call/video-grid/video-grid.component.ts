import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Participant } from '../../../core/models/participant.model';

@Component({
  selector: 'app-video-grid',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="video-grid" [ngClass]="'grid-' + ((participants?.length || 0) + 1)">
      <!-- Local Video Mock -->
      <div class="video-container local">
        <div class="placeholder">Você (Candidato)</div>
        <div class="overlay">Sua Câmera</div>
      </div>

      <!-- Remote Videos Mock -->
      <div class="video-container remote" *ngFor="let p of participants">
        <div class="placeholder">{{ p.name }}</div>
        <div class="overlay">
          <span>{{ p.role }}</span>
          <span class="quality" [ngClass]="p.connectionQuality.toLowerCase()">{{ p.connectionQuality }}</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .video-grid {
      display: grid;
      gap: 1rem;
      flex: 1;
      min-height: 0;
    }
    .grid-1 { grid-template-columns: 1fr; }
    .grid-2 { grid-template-columns: 1fr 1fr; }
    .grid-3 { grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; }

    .video-container {
      background: #333;
      border-radius: 8px;
      position: relative;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      aspect-ratio: 16/9;
    }
    .placeholder { color: #888; font-weight: 600; }
    .overlay {
      position: absolute;
      bottom: 10px;
      left: 10px;
      right: 10px;
      display: flex;
      justify-content: space-between;
      color: white;
      font-size: 0.8rem;
      background: rgba(0,0,0,0.5);
      padding: 4px 8px;
      border-radius: 4px;
    }
    .quality.excellent { color: #4caf50; }
  `]
})
export class VideoGridComponent {
  @Input() participants: Participant[] | null = [];
}
