
import { Component, output, signal, viewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-vcf-uploader',
  imports: [CommonModule],
  template: `
    <div class="flex flex-col items-center justify-center h-full p-8 text-center space-y-8 animate-fade-in">
      
      <div class="max-w-4xl w-full bg-white rounded-xl shadow-xl p-10 border border-gray-100">
        
        <!-- Header -->
        <div class="mb-8">
          <div class="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold shadow-lg shadow-blue-200">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h2 class="text-3xl font-bold text-gray-800">Secure Evidence Ingestion</h2>
          <p class="text-gray-500 mt-2">RIGOR-PRS-SECURE++ Protocol</p>
        </div>

        @if (!isProcessing()) {
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            <!-- Option 1: Load Example Data -->
            <div (click)="selectExample()" class="border-2 border-gray-200 rounded-xl p-8 hover:border-blue-500 hover:bg-blue-50 cursor-pointer transition-all group relative overflow-hidden text-left flex flex-col h-full shadow-sm hover:shadow-md">
              <div class="absolute top-0 right-0 bg-blue-600 text-white text-[10px] px-2 py-1 uppercase font-bold rounded-bl shadow-sm">Reference Case</div>
              
              <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-4 group-hover:scale-110 transition-transform">
                 <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>

              <h3 class="font-bold text-lg text-gray-900">Load Example Data</h3>
              <p class="text-sm text-gray-600 mt-2 mb-4">Generate full exhibit packet for <strong>Caustin Lee Mclaughlin</strong> using verified reference data.</p>
              
              <div class="mt-auto pt-4 border-t border-gray-200">
                <p class="text-xs font-mono text-gray-500">Source: <span class="font-bold text-gray-700">text/csv</span></p>
                <p class="text-xs font-mono text-gray-500 mt-1">Ref: <span class="font-bold text-gray-700">K220456-ANALYSIS</span></p>
              </div>
            </div>

            <!-- Option 2: Upload New Data -->
            <div (click)="triggerUpload()" class="border-2 border-dashed border-gray-300 rounded-xl p-8 hover:border-green-500 hover:bg-green-50 cursor-pointer transition-all group text-left flex flex-col h-full shadow-sm hover:shadow-md">
               <input type="file" #fileInput hidden (change)="handleFileSelected($event)" accept=".vcf,.vcf.gz,.txt,.csv">
               
               <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-600 mb-4 group-hover:scale-110 transition-transform">
                 <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
               </div>

               <h3 class="font-bold text-lg text-gray-900">New Ingest</h3>
               <p class="text-sm text-gray-600 mt-2 mb-4">Securely ingest and process a new client VCF or CSV file.</p>

               <div class="mt-auto pt-4 border-t border-gray-200">
                 <p class="text-xs text-gray-400 font-mono flex items-center">
                    <span class="w-2 h-2 bg-green-500 rounded-full mr-2"></span> AES-256-GCM Encrypted
                 </p>
                 <p class="text-xs text-gray-400 font-mono mt-1">Supports .vcf, .csv</p>
               </div>
            </div>

          </div>
          
          <div class="mt-8 flex justify-center space-x-4 text-xs text-gray-400">
            <span class="flex items-center"><span class="w-2 h-2 bg-gray-400 rounded-full mr-1"></span> Kyber-768 Ready</span>
            <span class="flex items-center"><span class="w-2 h-2 bg-gray-400 rounded-full mr-1"></span> Dilithium L3 Ready</span>
          </div>
        } @else {
          <!-- Processing State -->
          <div class="py-8">
            <div class="w-full bg-gray-200 rounded-full h-2.5 mb-6 overflow-hidden">
              <div class="bg-blue-600 h-2.5 rounded-full transition-all duration-300 ease-out" [style.width.%]="progress()"></div>
            </div>
            
            <p class="font-mono text-sm text-blue-800 font-bold mb-1">{{ currentStep() }}</p>
            <p class="text-xs text-gray-400">{{ currentDetail() }}</p>
            
            <div class="mt-8 grid grid-cols-2 gap-2 text-left text-xs font-mono bg-black text-green-400 p-4 rounded shadow-inner h-32 overflow-y-auto">
               @for (log of logs(); track $index) {
                 <div>> {{ log }}</div>
               }
            </div>
          </div>
        }

      </div>
    </div>
  `,
  styles: [`
    .animate-fade-in {
      animation: fadeIn 0.5s ease-out;
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
  `]
})
export class VcfUploaderComponent {
  complete = output<{patientName: string, caseId: string, isExample: boolean}>();
  fileInput = viewChild<ElementRef<HTMLInputElement>>('fileInput');
  
  isProcessing = signal(false);
  progress = signal(0);
  currentStep = signal('Initializing...');
  currentDetail = signal('Preparing secure environment...');
  logs = signal<string[]>([]);

  // Simulation Data
  targetPatientName = '';
  targetCaseId = '';
  isExample = false;

  selectExample() {
    this.targetPatientName = 'Caustin Lee Mclaughlin';
    this.targetCaseId = 'K220456-ANALYSIS';
    this.isExample = true;
    this.startSimulation();
  }

  triggerUpload() {
    this.fileInput()?.nativeElement.click();
  }

  handleFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      // Simulate reading name from file or generic ID
      this.targetPatientName = `Client Upload (${file.name})`;
      this.targetCaseId = `RIGOR-${Math.floor(Math.random() * 100000)}`;
      this.isExample = false;
      this.startSimulation();
    }
  }

  startSimulation() {
    this.isProcessing.set(true);
    this.logs.set([]);
    this.addLog(`Secure session initialized for: ${this.targetPatientName}`);
    
    const steps = [
      { p: 10, msg: 'Encrypting payload...', det: 'AES-256-GCM / Kyber-768 encapsulation' },
      { p: 30, msg: 'Validating Headers...', det: 'Checking GRCh38 alignment' },
      { p: 45, msg: 'Filtering Variants...', det: 'Applying QC filters (MAF > 0.01, HWE > 1e-6)' },
      { p: 60, msg: 'LD-Clumping...', det: 'PLINK algorithm: p1=1e-2, r²=0.1, 250kb' },
      { p: 80, msg: 'Calculating Polygenic Score...', det: 'Summing weighted alleles (β * dosage)' },
      { p: 90, msg: 'Generating Legal Manifest...', det: 'Signing artifacts with Dilithium L3' },
      { p: 100, msg: 'Finalizing Report...', det: 'Mapping to SSA Listings 11.00 & 12.00' },
    ];

    let stepIndex = 0;
    const interval = setInterval(() => {
      if (stepIndex >= steps.length) {
        clearInterval(interval);
        setTimeout(() => {
           this.complete.emit({
             patientName: this.targetPatientName,
             caseId: this.targetCaseId,
             isExample: this.isExample
           });
        }, 800);
        return;
      }

      const s = steps[stepIndex];
      this.progress.set(s.p);
      this.currentStep.set(s.msg);
      this.currentDetail.set(s.det);
      this.addLog(s.msg);
      stepIndex++;
    }, 800);
  }

  addLog(msg: string) {
    this.logs.update(l => [...l, `${new Date().toLocaleTimeString()} : ${msg}`]);
  }
}
