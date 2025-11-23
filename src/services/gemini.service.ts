import { Injectable } from '@angular/core';
import { GoogleGenAI } from '@google/genai';

@Injectable({
  providedIn: 'root'
})
export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env['API_KEY'] || '' });
  }

  async askQuestion(question: string, context: string): Promise<string> {
    try {
      const prompt = `
      CONTEXT REPORT:
      ${context}

      USER QUESTION:
      ${question}
      `;

      const response = await this.ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          systemInstruction: 'You are a highly specialized legal assistant for the RIGOR-PRS-SECURE++ System. You are an expert in patent law, SSA disability submissions (SSR 16-4p), and neurogenetics. You are analyzing a generated legal report. Answer questions precisely, citing sections of the report provided in the user prompt if applicable. Maintain a formal, legal tone.'
        }
      });
      return response.text || 'No response generated.';
    } catch (error) {
      console.error('Gemini API Error:', error);
      return 'Error: Unable to consult the legal AI at this time. Please check your API key.';
    }
  }
}