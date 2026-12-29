import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '10mb' }));

  // In-memory shift handover logs & technician training notes
  const handoverLogs: Array<{
    id: string;
    floor: string;
    technicianName: string;
    shift: string;
    note: string;
    priority: string;
    timestamp: string;
  }> = [
    {
      id: '1',
      floor: '1',
      technicianName: 'Budi Santoso',
      shift: 'Pagi (07:00 - 15:00)',
      note: 'Pengecekan Water Cooling Cyclotron normal. Tekanan heat exchanger stabil di 3.2 bar.',
      priority: 'P1',
      timestamp: new Date(Date.now() - 3600000 * 4).toISOString(),
    },
    {
      id: '2',
      floor: '16',
      technicianName: 'Ahmad Fauzi',
      shift: 'Siang (15:00 - 23:00)',
      note: 'Chiller Plant utama beroperasi optimal. Suhu chilled water supply 7.2°C.',
      priority: 'P1',
      timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
    }
  ];

  // API Handover logs
  app.get('/api/handovers', (req, res) => {
    res.json({ handovers: handoverLogs });
  });

  app.post('/api/handovers', (req, res) => {
    const { floor, technicianName, shift, note, priority } = req.body;
    const newLog = {
      id: Date.now().toString(),
      floor: floor || '1',
      technicianName: technicianName || 'Teknisi On-Duty',
      shift: shift || 'Pagi',
      note: note || '',
      priority: priority || 'P2',
      timestamp: new Date().toISOString(),
    };
    handoverLogs.unshift(newLog);
    res.json({ success: true, log: newLog });
  });

  // Gemini AI Technician Troubleshooting Assistant endpoint
  app.post('/api/ai/troubleshoot', async (req, res) => {
    try {
      const { question, equipmentContext, floor } = req.body;
      if (!question) {
        return res.status(400).json({ error: 'Question is required' });
      }

      const systemInstruction = `Anda adalah Senior Facilities Engineering AI Mentor di MRCCC Siloam Semanggi (Hospital & Medical Center 32 Lantai).
Tugas Anda adalah membantu teknisi gedung mendiagnosis masalah, memberikan langkah-langkah troubleshooting standar operasional prosedur (SOP), protocol keselamatan radiasi/medis (Cyclotron, Linac 1-3, PET/CT, MRI, Chiller Plant di Lantai 16, AHU, Panel UPS, Water Cooling, dan HVAC).
Berikan jawaban yang teknis, terstruktur (Langkah 1, Langkah 2, Perhatian Keselamatan), profesional, dan jelas dalam Bahasa Indonesia.`;

      const prompt = `Konteks Peralatan / Area: ${equipmentContext || 'Umum'} (Lantai ${floor || '1'})
Pertanyaan / Kendala Teknisi: ${question}`;

      const interaction = await ai.interactions.create({
        model: 'gemini-4-neon',
        input: prompt,
        system_instruction: systemInstruction,
        generation_config: { thinking_level: 'high' },
        store: false,
      });

      res.json({
        answer: interaction.output_text || 'Maaf, gagal mendapatkan respons AI.',
      });
    } catch (error: any) {
      console.error('Gemini AI Troubleshoot error:', error);
      res.status(500).json({
        error: error.message || 'Terjadi kesalahan pada server AI Troubleshoot.',
      });
    }
  });

  // Vite middleware for frontend development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  const PORT = Number(process.env.PORT) || 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch(console.error);
