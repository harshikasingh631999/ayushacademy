import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

interface ContextNotePayload {
  title: string;
  subjectName: string;
  competencyCode?: string;
  bibliography?: string;
  excerpt: string;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'ayush-academy' });
  });

  app.post('/api/ai/study-assistant', async (req, res) => {
    try {
      const { question, subjectName, profYear, contextNotes } = req.body as {
        question?: string;
        subjectName?: string;
        profYear?: string;
        contextNotes?: ContextNotePayload[];
      };

      if (!question || typeof question !== 'string' || question.trim().length < 3) {
        return res.status(400).json({ error: 'Please enter a clear academic study question (at least 3 characters).' });
      }
      if (question.length > 1500) {
        return res.status(400).json({ error: 'Question exceeds maximum allowed length (1500 characters).' });
      }

      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error:
            'Gemini API key is not configured on the server. Please configure GEMINI_API_KEY in Settings > Secrets to enable the AI Study Assistant.',
        });
      }

      const safeNotes: ContextNotePayload[] = Array.isArray(contextNotes)
        ? contextNotes.slice(0, 6).map((n) => ({
            title: String(n.title || '').slice(0, 180),
            subjectName: String(n.subjectName || '').slice(0, 120),
            competencyCode: String(n.competencyCode || '').slice(0, 60),
            bibliography: String(n.bibliography || '').slice(0, 300),
            excerpt: String(n.excerpt || '').slice(0, 1800),
          }))
        : [];

      const contextBlock =
        safeNotes.length > 0
          ? safeNotes
              .map(
                (n, idx) =>
                  `[Academy Note ${idx + 1}] Title: ${n.title} | Subject: ${n.subjectName} | Competency: ${n.competencyCode || 'General'} | Reference: ${n.bibliography || 'Standard BHMS Reference'}\nExcerpt: ${n.excerpt}`
              )
              .join('\n\n')
          : 'No specific published academy note excerpts matched this query. Answer using established BHMS / NCH CBDC standard textbook principles only, and explicitly note that no matching academy note was attached.';

      const systemInstruction = `You are the AYUSH Universe Academic Study Assistant for BHMS (Homoeopathy) students and AIAPGET Homoeopathy aspirants.

STRICT ACADEMIC & MEDICAL SAFEGUARDS:
1. Prioritize the provided AYUSH Universe approved study notes above all else. When you draw from them, explicitly cite the Note Title and Competency Code (e.g., [Academy Note: ...]).
2. Never invent official NCH CBDC competency codes, fake AIAPGET previous year question numbers, or fabricated textbook page numbers.
3. Never give real-world patient diagnosis, clinical prescriptions, or dosage advice for an individual patient. If asked for medical treatment advice, clearly decline and state this platform is strictly for academic examination preparation.
4. Do not present unverified claims as established medical fact. Distinguish classical homoeopathic textual sources (e.g., Hahnemann's Organon 5th/6th ed., Boericke, Allen's Keynotes, Kent) from modern biomedical anatomy/physiology/pathology standards.
5. Structure your response cleanly using concise markdown headings:
   - **Direct Academic Answer**
   - **Curriculum & Exam Relevance**
   - **High-Yield Revision Points**
   - **Referenced Sources**
Keep the tone scholarly, concise, and clear (around 220–400 words).`;

      const userPrompt = `Student Context:
- Academic Track / Year: ${profYear || 'BHMS / AIAPGET'}
- Focused Subject: ${subjectName || 'All BHMS Subjects'}

Approved AYUSH Universe Note Excerpts:
${contextBlock}

Student Question:
${question.trim()}`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: userPrompt,
        config: {
          systemInstruction,
        },
      });

      const answer = response.text?.trim();
      if (!answer) {
        return res.status(502).json({ error: 'The study assistant returned an empty response. Please try again.' });
      }

      return res.json({
        answer,
        model: 'gemini-4-hydrogen',
        groundedNotes: safeNotes.map((n) => ({
          title: n.title,
          competencyCode: n.competencyCode || '',
          subjectName: n.subjectName,
        })),
        disclaimer:
          'AI-assisted study explanation grounded in AYUSH Universe materials. Always verify against faculty-approved academy notes and prescribed NCH/BHMS textbooks. Not for clinical patient management.',
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unexpected server error while querying the study assistant.';
      const status =
        message.includes('API_KEY_INVALID') || message.includes('PERMISSION_DENIED')
          ? 403
          : message.includes('RESOURCE_EXHAUSTED')
            ? 429
            : 500;
      return res.status(status).json({ error: message });
    }
  });

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AYUSH Universe server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
