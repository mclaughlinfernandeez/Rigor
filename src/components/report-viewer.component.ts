
import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-report-viewer',
  imports: [CommonModule],
  template: `
    <div class="legal-paper mx-auto my-8 p-12 text-sm leading-relaxed font-serif text-justify border border-gray-200">
      
      <!-- Header -->
      <div class="text-center mb-12 border-b-4 border-black pb-8">
        <h1 class="text-3xl font-bold uppercase tracking-widest mb-2">Exhibit Packet</h1>
        <h2 class="text-xl font-bold text-gray-800 tracking-wide">RIGOR-PRS-SECURE++ SYSTEM</h2>
        <p class="text-sm font-mono uppercase mt-1 text-gray-500">Neurogenetic Risk Evaluation & Legal Analysis</p>
        
        <!-- Patient Info Block -->
        <div class="mt-6 border-2 border-gray-800 p-4 inline-block min-w-[300px] bg-gray-50">
           <p class="uppercase text-xs font-bold text-gray-500 tracking-wider">Subject of Record</p>
           <p class="text-2xl font-bold text-black">{{ patientName() }}</p>
           <p class="text-xs font-mono mt-2">Case ID: {{ caseId() }}</p>
        </div>

        <p class="italic mt-4 text-gray-600">Generated: {{ date() }}</p>
      </div>

      <!-- Exhibit A: FDA & Patent Analysis -->
      <section class="mb-12">
        <h3 class="text-2xl font-bold mb-6 uppercase border-b-2 border-black pb-2">Exhibit A: FDA / Patent Diagnostic Survey</h3>
        
        <div class="mb-8">
          <h4 class="font-bold text-lg mb-3 border-l-4 border-red-600 pl-3">A-1. FDA DEVICE RECORD VERIFICATION</h4>
          <div class="bg-red-50 p-4 border border-red-100 rounded">
            <p class="font-bold mb-2">Claim Investigated:</p>
            <p class="italic mb-4">“510(k) K220456 corresponds to an ADHD Polygenic Risk Score assay.”</p>
            
            <p class="font-bold mb-2">Finding:</p>
            <p class="mb-4">The FDA database confirms <strong>K220456 is Roche’s Elecsys FT4 IV immunoassay</strong>, not a neurogenetic, psychiatric, or PRS-related device. There is no FDA record tying any ADHD PRS assay to this number.</p>
            
            <p class="font-bold mb-2">Implications:</p>
            <ul class="list-disc pl-6 text-sm space-y-1">
              <li>No ADHD PRS assay has cleared FDA under this 510(k).</li>
              <li>Any commercial claim linking “ADHD PRS” → “FDA-cleared under K220456” is factually unsupported.</li>
              <li>If an ADHD PRS is being marketed with medical claims, it is likely operating as an LDT (Laboratory Developed Test) under CLIA or is Research Use Only (RUO).</li>
            </ul>
          </div>
        </div>

        <div class="mb-8">
          <h4 class="font-bold text-lg mb-3 border-l-4 border-blue-600 pl-3">A-2. PATENT FAMILY SURVEY (WO2020215026 A1)</h4>
          <p class="mb-4 text-gray-700"><strong>Title:</strong> Genetic Risk Analysis for Attention-Deficit/Hyperactivity Disorder<br><strong>Status:</strong> PCT publication (2020)</p>
          
          <div class="space-y-4">
            <div class="border p-4 rounded shadow-sm">
              <h5 class="font-bold underline mb-2">Claim 1 — Genetic Risk Prediction Method</h5>
              <p class="text-sm mb-2">A computational method receiving N genetic markers (27 genome-wide significant loci), genotype dosage, and β-weights to compute a normalized ADHD PRS.</p>
              <p class="text-sm bg-blue-50 p-2 rounded"><span class="font-bold text-blue-800">RIGOR-PRS Distinction:</span> You incorporate multi-ancestry calibration, crosswalk to SSA Listing domains, and PQC protection. These elements are absent in 5026 A1.</p>
            </div>

            <div class="border p-4 rounded shadow-sm">
              <h5 class="font-bold underline mb-2">Claim 5 — Computational System</h5>
              <p class="text-sm mb-2">A device configured to ingest genotypes, compute PRS, and produce clinical-grade reports.</p>
              <p class="text-sm bg-blue-50 p-2 rounded"><span class="font-bold text-blue-800">Technical Weakness:</span> No description of encryption beyond “encrypted connection.” No accessibility or regulatory framework.</p>
            </div>
          </div>
        </div>

        <div class="mb-8 break-inside-avoid">
          <h4 class="font-bold text-lg mb-4 border-l-4 border-gray-800 pl-3">A-3. TECHNICAL DIAGRAMS (ASCII)</h4>
          
          <div class="mb-6">
            <h5 class="text-sm font-bold text-gray-600 mb-2">EXHIBIT A-3.1 — PRS Algorithm Architecture (Prior Art)</h5>
            <div class="bg-gray-100 p-4 rounded overflow-x-auto border border-gray-300 shadow-inner">
              <pre class="font-mono text-[10px] leading-none text-gray-800">
        +----------------------+
        |  Genetic Input (VCF) |
        +----------+-----------+
                   |
                   v
        +----------------------+
        |  SNP Selection (27x) |
        |  QC + Imputation     |
        +----------+-----------+
                   |
                   v
        +----------------------------+
        | Effect Size Matrix (β_i)   |
        +--------------+-------------+
                       |
                       v
            +-------------------+
            | PRS Calculator    |
            |   PRS = Σ β_i*g_i |
            +--------+----------+
                     |
                     v
       +--------------------------------+
       | Normalization & Population Adj |
       +----------------+---------------+
                        |
                        v
              +-------------------+
              | Clinical Stratify |
              |  - Decile bands   |
              |  - Risk classes   |
              +---------+---------+
                        |
                        v
           +-------------------------------+
           | Report Generator (non-PQC)    |
           +-------------------------------+
              </pre>
            </div>
          </div>

          <div class="break-inside-avoid">
            <h5 class="text-sm font-bold text-blue-800 mb-2">EXHIBIT A-3.2 — RIGOR-PRS (PQC + SSA Mapping)</h5>
            <div class="bg-blue-50 p-4 rounded overflow-x-auto border border-blue-200 shadow-inner">
              <pre class="font-mono text-[10px] leading-none text-blue-900">
   +-----------------------------------------------------------+
   |                    RIGOR-PRS PIPELINE                     |
   +-----------------------------------------------------------+

   [GENOTYPE INPUT]
         |
         v
   +-----------------------+
   | SNP QC + Imputation   |
   |  (TOPMed/1kG)         |
   +-----------+-----------+
               |
               v
   +-------------------------------+
   |  Weighted PRS Core Engine     |
   |  (β_i * genotype_i)           |
   +---------------+---------------+
                   |
                   v
   +------------------------------------------+
   | Multi-Ancestry Normalization + Fairness  |
   +---------------------+--------------------+
                         |
                         v
         +---------------------------------------+
         |   SEMANTIC PROCESSOR (SSA Mapping)    |
         |   - Listing 11.00B crosswalk          |
         |   - CPT-III integration               |
         |   - Executive dysfunction vectors     |
         +-----------+---------------------------+
                     |
                     v
   +---------------------------------------------------+
   | POST-QUANTUM CRYPTOGRAPHY LAYER (Kyber/Dilithium) |
   +-------------------------+-------------------------+
                             |
                             v
        +--------------------------------------------+
        |  WCAG 2.1 AA Accessible Report Generator   |
        +--------------------------------------------+
              </pre>
            </div>
          </div>
        </div>

        <div>
          <h4 class="font-bold text-lg mb-3 border-l-4 border-gray-800 pl-3">A-4. PATENT CLAIM CHART</h4>
          <table class="w-full text-xs border-collapse border border-gray-300">
            <thead class="bg-gray-100">
              <tr>
                <th class="border border-gray-300 p-2 text-left">Patent Claim</th>
                <th class="border border-gray-300 p-2 text-left">Your Design Equivalent</th>
                <th class="border border-gray-300 p-2 text-left">Distinction</th>
                <th class="border border-gray-300 p-2 text-left">Novelty Argument</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td class="border border-gray-300 p-2">PRS = Σ βg</td>
                <td class="border border-gray-300 p-2">Same core math engine</td>
                <td class="border border-gray-300 p-2">Adds SSA-aligned semantics & PQC</td>
                <td class="border border-gray-300 p-2">Novel combination + regulatory mapping</td>
              </tr>
              <tr>
                <td class="border border-gray-300 p-2">Behavioral integration</td>
                <td class="border border-gray-300 p-2">CPT-III & WAIS incorporated</td>
                <td class="border border-gray-300 p-2">Phenotype handling is deeper and standardized</td>
                <td class="border border-gray-300 p-2">Strengthens dependent-claim arguments</td>
              </tr>
              <tr>
                <td class="border border-gray-300 p-2">Clinical report</td>
                <td class="border border-gray-300 p-2">WCAG 2.1 AA + PQC</td>
                <td class="border border-gray-300 p-2">Patent lacks accessibility + advanced security</td>
                <td class="border border-gray-300 p-2">Patentable augmentation</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- Exhibit B: Research Synthesis -->
      <section class="mb-12 break-before-page">
        <h3 class="text-2xl font-bold mb-6 uppercase border-b-2 border-black pb-2">Exhibit B: Research Synthesis</h3>
        
        <div class="prose text-sm max-w-none">
          <h4 class="font-bold text-lg">Introduction: ADHD Genetics and Heritability</h4>
          <p class="mb-4">Attention-deficit/hyperactivity disorder (ADHD) represents one of the most heritable psychiatric conditions, with twin studies consistently demonstrating heritability estimates ranging from 60% to 90%. Genetic factors contribute approximately 74% to the overall risk. The disorder is highly polygenic, with over 7,300 genetic variants identified.</p>
          
          <h4 class="font-bold text-lg">Dopaminergic System SNPs</h4>
          <p class="mb-4">The dopaminergic system is central to ADHD genetics. Key variants in receptor genes (DRD4, DRD2) and the dopamine transporter (DAT1/SLC6A3) affect brain function. The DRD4 7-repeat allele and -521 C/T polymorphism are linked to increased ADHD risk through reduced dopamine signaling.</p>

          <h4 class="font-bold text-lg">Serotonergic System SNPs</h4>
          <p class="mb-4">Serotonin system genes, particularly TPH2 (tryptophan hydroxylase 2) and 5-HT receptor variants, show significant associations. TPH2 G-703T polymorphism influences response control and prefrontal signaling. Serotonergic effects interact with dopamine systems, suggesting complex cross-talk.</p>

          <h4 class="font-bold text-lg">Gene-Gene Interactions</h4>
          <p class="mb-4">ADHD's genetic complexity involves variants working together. Gene-gene interactions occur both within and across neurotransmitter systems. Treatment responses often depend on combinations of variants in dopamine, norepinephrine, and metabolic pathways (COMT, CYP2D6).</p>
        </div>
        
        @if (isExample()) {
          <div class="mt-8 border-t-2 border-dashed border-gray-300 pt-4">
            <h4 class="font-bold text-lg mb-2">Patient Specific Genetic Evidence (Sample)</h4>
            <table class="w-full text-xs border-collapse border border-gray-300 font-mono">
              <thead class="bg-gray-100">
                <tr>
                  <th class="border border-gray-300 p-1">rsID</th>
                  <th class="border border-gray-300 p-1">Gene</th>
                  <th class="border border-gray-300 p-1">Functional Impact</th>
                  <th class="border border-gray-300 p-1">SSA Crosswalk</th>
                </tr>
              </thead>
              <tbody>
                <tr><td class="border border-gray-300 p-1">rs4680</td><td class="border border-gray-300 p-1">COMT</td><td class="border border-gray-300 p-1">↓ Dopamine metabolism (Val158Met)</td><td class="border border-gray-300 p-1">11.00 / 12.02</td></tr>
                <tr><td class="border border-gray-300 p-1">rs1800497</td><td class="border border-gray-300 p-1">DRD2</td><td class="border border-gray-300 p-1">↓ D2 receptor density</td><td class="border border-gray-300 p-1">12.11</td></tr>
                <tr><td class="border border-gray-300 p-1">rs2075654</td><td class="border border-gray-300 p-1">SLC6A3</td><td class="border border-gray-300 p-1">DAT1 transporter variability</td><td class="border border-gray-300 p-1">11.00B / 12.02A</td></tr>
                <tr><td class="border border-gray-300 p-1">rs1360780</td><td class="border border-gray-300 p-1">FKBP5</td><td class="border border-gray-300 p-1">↑ HPA-axis dysregulation</td><td class="border border-gray-300 p-1">12.15</td></tr>
                <tr><td class="border border-gray-300 p-1">rs28364072</td><td class="border border-gray-300 p-1">SNAP25</td><td class="border border-gray-300 p-1">Synaptic efficiency variation</td><td class="border border-gray-300 p-1">11.00 / 12.11</td></tr>
              </tbody>
            </table>
          </div>
        }
      </section>

      <!-- Exhibit C: SSA Checklist -->
      <section class="mb-12 break-before-page">
        <h3 class="text-2xl font-bold mb-6 uppercase border-b-2 border-black pb-2">Exhibit C: SSA Submission Checklist</h3>
        
        <div class="mb-6">
          <h4 class="font-bold text-lg mb-2">C-1. WHAT SSA ACCEPTS (SSR 16-4p)</h4>
          <p>Genetic tests are admissible when clinically validated, interpreted by acceptable medical sources, and part of a broader functional evaluation correlated to Listing 11.00 (Neurological) or 12.00 (Mental Disorders).</p>
        </div>

        <div class="mb-6">
          <h4 class="font-bold text-lg mb-2">C-2. WHAT YOU MUST SUBMIT (Full Checklist)</h4>
          <ul class="list-decimal pl-6 space-y-2">
            <li>
              <span class="font-bold">Genetic Evidence Package:</span> PRS documentation, Weight files, Ancestry normalization, QC metrics.
            </li>
            <li>
              <span class="font-bold">Clinical Corroboration:</span> CPT-III, WAIS-IV WMI, Trail Making, SF-36.
            </li>
            <li>
              <span class="font-bold">Functional Evidence:</span> Executive dysfunction summary, workplace impairment.
            </li>
            <li>
              <span class="font-bold">Regulatory Alignment:</span> SSR 16-4p citation, POMS references.
            </li>
            <li>
              <span class="font-bold">Accessibility Compliance:</span> WCAG 2.1 AA Structured PDF, Alt text, Tagged tables.
            </li>
          </ul>
        </div>

        <div class="mb-6 break-inside-avoid">
          <h4 class="font-bold text-lg mb-4">C-3. COMPLETE SSA SUBMISSION MAP (ASCII FLOW)</h4>
           <div class="bg-gray-100 p-6 rounded overflow-x-auto border border-gray-300 shadow-inner">
              <pre class="font-mono text-[11px] leading-relaxed text-gray-900 font-bold">
        [PRS Evidence]
               |
               v
   +---------------------------+
   | Genetic Test Documentation|
   +-------------+-------------+
                 |
                 v
   +---------------------------+
   | Functional Correlates     |
   | (CPT-III, WAIS, SF-36)    |
   +-------------+-------------+
                 |
                 v
   +----------------------------+
   | SSA Listings Mapping       |
   | - 11.00 Neurological       |
   | - 12.00 Mental Disorders   |
   +--------------+-------------+
                  |
                  v
   +-----------------------------+
   | WCAG 2.1 AA Accessible PDF |
   | + PQC-secure transmission  |
   +--------------+-------------+
                  |
                  v
           [SSA Submission]
              </pre>
            </div>
        </div>
      </section>

      <div class="mt-12 pt-8 border-t-4 border-double border-black text-center">
        <p class="font-bold">END OF EXHIBIT PACKET</p>
        <p class="text-xs font-mono mt-1">RIGOR-PRS-SECURE++ Generated Artifact</p>
      </div>

    </div>
  `,
  styles: [`
    .break-before-page {
      page-break-before: always;
    }
    .break-inside-avoid {
      break-inside: avoid;
    }
  `]
})
export class ReportViewerComponent {
  date = input<string>(new Date().toLocaleDateString());
  caseId = input<string>('Unknown');
  patientName = input<string>('Unknown');
  isExample = input<boolean>(false);
}
