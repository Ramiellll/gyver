import { Injectable, InternalServerErrorException } from '@nestjs/common';
import OpenAI from 'openai';
import * as pdfParse from 'pdf-parse';

@Injectable()
export class AppService {
  private openai: OpenAI;

  constructor() {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error('OPENAI_API_KEY not set');
    }
    this.openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }

  async process(file: Express.Multer.File, metadata: any, conversation: any) {
    try {
      const pdfData = await pdfParse(file.buffer);
      const jobOfferText = await pdfData;

      const base64File = file.buffer.toString('base64');

      console.log('OPENAI FILE UPLOADED:', base64File);

      // Prompt
      const prompt = `
Sei un motore di analisi CV vs Offerta di lavoro.
Riceverai:
1) Metadati del candidato in JSON, che potrebbe essere un form oppure una conversazione dove dovrai estrapolare i dati del candidato
2) Una conversazione (JSON) tra candidato e recruiter/chatbot, contenente possibili:
    - preferenze aggiuntive
    - esperienze che non figurano nel profilo
    - disponibilità (trasferte, sedi, contratti)
    - chiarificazioni su hard/soft skills
3) Una job offer in testo

Obiettivo:
- Estrarre e normalizzare:
    * Competenze hard
    * Competenze soft
    * Disponibilità
    * Preferenze
    * Criticità
    * Requisiti dell’offerta (dal PDF)

- Unificare i dati estratti in un'unica struttura coerente.

- Generare:
    * match_score (0-100)
    * reasoning_sintetico (max 5 righe)
    * mini_profilo_candidato (sintesi da JSON)
    * mini_profilo_job_offer (sintesi da PDF)

Restituire SOLO JSON valido nella seguente forma:

{
  "match_score": number,
  "reasoning": "string",
  "estratti": {
    "candidato": {
      "hard_skills": [],
      "soft_skills": [],
      "disponibilita": [],
      "preferenze": [],
      "criticita": []
    },
    "job_offer": {
      "hard_skills": [],
      "soft_skills": [],
      "requisiti": [],
      "criticita": []
    }
  },
  "mini_profilo": {
    "candidato": "string",
    "job_offer": "string"
  }
}
`;
      const response = await this.openai.responses.create({
        model: 'gpt-4.1-mini',

        input: [
          {
            role: 'user',
            content: [
              {
                type: 'input_text',
                text: prompt,
              },
              {
                type: 'input_text',
                text: 'Metadati candidato JSON:',
              },
              {
                type: 'input_text',
                text: JSON.stringify(metadata),
              },
              {
                type: 'input_text',
                text: 'Conversazione candidato recruiter/chatbot JSON:',
              },
              {
                type: 'input_text',
                text: JSON.stringify(conversation),
              },
              {
                type: 'input_text',
                text: 'Testo della job offer:',
              },
              {
                type: 'input_text',
                text: jobOfferText.text,
              },
            ],
          },
        ],
      });

      const json = response.output_text;
      return JSON.parse(json);
    } catch (err: any) {
      console.error('OPENAI ERROR:', err);
      throw new InternalServerErrorException(
        err?.message || 'Failed to process request',
      );
    }
  }
}
