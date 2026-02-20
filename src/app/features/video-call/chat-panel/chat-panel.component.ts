import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-chat-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="chat-container">
      <div class="chat-header">Chat da Entrevista</div>
      <div class="messages-list">
        <div class="message" *ngFor="let msg of messages">
          <span class="user">{{ msg.user }}:</span>
          <span class="text">{{ msg.text }}</span>
        </div>
      </div>
      <div class="chat-input">
        <input type="text" [(ngModel)]="newMessage" (keyup.enter)="send()" placeholder="Mensagem...">
        <button (click)="send()">🚀</button>
      </div>
    </div>
  `,
  styles: [`
    .chat-container { display: flex; flex-direction: column; height: 100%; color: white; }
    .chat-header { padding: 1rem; border-bottom: 1px solid #444; font-weight: 700; text-align: center; }
    .messages-list { flex: 1; padding: 1rem; overflow-y: auto; display: flex; flex-direction: column; gap: 0.5rem; }
    .message { font-size: 0.9rem; }
    .user { font-weight: 700; color: var(--primary-color); margin-right: 0.5rem; }
    .chat-input { padding: 1rem; border-top: 1px solid #444; display: flex; gap: 0.5rem; }
    input { flex: 1; background: #333; border: 1px solid #444; border-radius: 4px; padding: 0.5rem; color: white; }
    button { background: var(--primary-color); border: none; border-radius: 4px; padding: 0.5rem; cursor: pointer; }
  `]
})
export class ChatPanelComponent {
  messages = [
    { user: 'Ana', text: 'Bom dia! Vamos começar?' },
    { user: 'João', text: 'Sim, estou pronto.' }
  ];
  newMessage = '';

  send() {
    if (this.newMessage.trim()) {
      this.messages.push({ user: 'Você', text: this.newMessage });
      this.newMessage = '';
    }
  }
}
