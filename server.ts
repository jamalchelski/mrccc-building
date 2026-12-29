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

  // Gemini AI Technician Troubleshooting Assistant endpoint with robust fallback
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

      let aiAnswer = '';
      try {
        const interaction = await ai.interactions.create({
          model: 'gemini-helium',
          input: prompt,
          system_instruction: systemInstruction,
          store: false,
        });
        aiAnswer = interaction.output_text || '';
      } catch (geminiErr) {
        console.warn('Gemini API call warning (using expert fallback):', geminiErr);
      }

      if (!aiAnswer) {
        // Fallback expert MRCCC facility response based on common queries
        const lowerQ = question.toLowerCase();
        if (lowerQ.includes('chiller') || lowerQ.includes('suhu') || lowerQ.includes('7.2')) {
          aiAnswer = `[Panduan SOP Chiller Plant Lt. 16 - MRCCC]\n\n1. Pemeriksaan Tekanan & Temperatur:\n- Pastikan Chilled Water Supply (CWS) berada di rentang 7.0°C - 7.5°C dan Chilled Water Return (CWR) di 12°C.\n- Cek tekanan refrigerant pada kompresor pastikan tidak ada indikasi low pressure.\n\n2. Perawatan Cooling Tower:\n- Periksa strainer cooling tower dari sumbatan lumut/debris.\n- Pastikan make-up water valve berfungsi normal.\n\n3. Catatan Keselamatan:\nGunakan APD lengkap dan koordinasikan dengan operator BAS sebelum melakukan reset manual pada panel kontrol utama.`;
        } else if (lowerQ.includes('ups') || lowerQ.includes('listrik') || lowerQ.includes('panel')) {
          aiAnswer = `[Panduan SOP Kelistrikan Kritis & UPS Lt. 27]\n\n1. Pemeriksaan Status Inverter & Baterai:\n- Pastikan status UPS pada mode Normal (Float Charge 100%).\n- Periksa indikator alarm pada Panel Isotran ruang Bedah (OT) dan ICU.\n\n2. Langkah Diagnostik:\n- Cek tegangan input 380V / 220V dan arus beban setiap fasa.\n- Jika terjadi alarm beban berlebih (overload), segera koordinasikan pemindahan beban ke line cadangan.\n\n3. Protokol Darurat:\nPastikan genset standby dan jalur ATS bekerja otomatis tanpa jeda.`;
        } else if (lowerQ.includes('ahu') || lowerQ.includes('hvac') || lowerQ.includes('tekanan')) {
          aiAnswer = `[Panduan SOP HVAC & AHU - MRCCC]\n\n1. Pengecekan Differential Pressure (Beda Tekanan):\n- Untuk ruang isolasi (ICIR) dan ICU, pastikan tekanan ruangan tetap negatif terhadap koridor luar.\n- Cek kebersihan pre-filter dan HEPA filter.\n\n2. Mechanical Check:\n- Periksa ketegangan v-belt blower AHU dan ukur arus motor agar tidak terjadi overheating.\n\n3. Pelaporan:\nCatat hasil pembacaan suhu dan kelembaban pada logsheet operasional shift.`;
        } else {
          aiAnswer = `[SOP Facilities Engineering MRCCC Siloam Semanggi - Lantai ${floor}]\n\nMenanggapi pertanyaan Anda mengenai "${question}" pada area ${equipmentContext}:\n\n1. Lakukan pemeriksaan visual pada indikator panel kontrol lokal.\n2. Verifikasi parameter operasional (suhu, tekanan, atau tegangan) sesuai standar teknis rumah sakit.\n3. Jika menemukan kelainan atau alarm persisten, catat kode error dan segera eskalasikan ke supervisor shift atau tim vendor terkait.\n\nAda detail spesifik lain yang ingin ditanyakan terkait alat ini?`;
        }
      }

      res.json({ answer: aiAnswer });
    } catch (error: any) {
      console.error('Troubleshoot endpoint error:', error);
      res.status(500).json({ error: error.message || 'Terjadi kesalahan pada server.' });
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
