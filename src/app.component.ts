
import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReportViewerComponent } from './components/report-viewer.component';
import { VcfUploaderComponent } from './components/vcf-uploader.component';
import { GeminiService } from './services/gemini.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReportViewerComponent, VcfUploaderComponent],
  templateUrl: './app.component.html',
  styleUrls: []
})
export class AppComponent {
  private geminiService = inject(GeminiService);
  
  // State
  viewState = signal<'upload' | 'report'>('upload');
  generatedDate = signal(new Date().toLocaleDateString());
  caseId = signal('SSA-2025-X99');
  patientName = signal('Unknown Subject');
  isExample = signal(false);

  // Chat State
  chatOpen = signal(false);
  chatInput = signal('');
  chatHistory = signal<{sender: 'user' | 'ai', text: string}[]>([
    {sender: 'ai', text: 'Hello. I am the RIGOR-PRS Legal Assistant. I can explain the patent claims or SSA checklists in the generated report.'}
  ]);
  isChatLoading = signal(false);

  // Transitions
  onUploadComplete(data: {patientName: string, caseId: string, isExample: boolean}) {
    this.patientName.set(data.patientName);
    this.caseId.set(data.caseId);
    this.isExample.set(data.isExample);
    this.viewState.set('report');
  }

  toggleChat() {
    this.chatOpen.update(v => !v);
  }

  updateChatInput(event: Event) {
    const input = event.target as HTMLInputElement;
    this.chatInput.set(input.value);
  }

  async sendMessage() {
    const msg = this.chatInput().trim();
    if (!msg || this.isChatLoading()) return;

    // Add user message
    this.chatHistory.update(h => [...h, {sender: 'user', text: msg}]);
    this.chatInput.set('');
    this.isChatLoading.set(true);

    const context = `
      The user is viewing the RIGOR-PRS-SECURE++ System Report.
      Patient Name: ${this.patientName()}
      Case ID: ${this.caseId()}
      Is Example Data: ${this.isExample()}
      The report includes Exhibit A (Patent/FDA), Exhibit B (Research), and Exhibit C (SSA Checklist).
      It analyzes patent WO2020215026 vs RIGOR-PRS capabilities.
    `;

    const response = await this.geminiService.askQuestion(msg, context);

    this.chatHistory.update(h => [...h, {sender: 'ai', text: response}]);
    this.isChatLoading.set(false);
  }

  reset() {
    this.viewState.set('upload');
    this.chatHistory.set([{sender: 'ai', text: 'Hello. I am the RIGOR-PRS Legal Assistant. I can explain the patent claims or SSA checklists in the generated report.'}]);
  }
}
