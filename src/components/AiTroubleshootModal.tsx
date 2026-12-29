import { useState } from 'react';
import { Bot, Send, X, Loader2, Sparkles, AlertCircle } from 'lucide-react';

interface AiTroubleshootModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AiTroubleshootModal({ isOpen, onClose }: AiTroubleshootModalProps) {
  const [question, setQuestion] = useState('');
  const [equipmentContext, setEquipmentContext] = useState('Chiller Plant (Lt. 16)');
  const [floor, setFloor] = useState('16');
  const [loading, setLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState<Array<{ sender: 'user' | 'ai'; text: string }>>([
    {
      sender: 'ai',
      text: 'Halo Teknisi MRCCC Siloam Semanggi! Saya adalah AI Facility Mentor Anda. Ada kendala peralatan, alarm panel, atau pertanyaan SOP yang ingin didiskusikan?'
    }
  ]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || loading) return;

    const userText = question.trim();
    setChatHistory(prev => [...prev, { sender: 'user', text: userText }]);
    setQuestion('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/troubleshoot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: userText, equipmentContext, floor })
      });
      const data = await res.json();
      if (data.answer) {
        setChatHistory(prev => [...prev, { sender: 'ai', text: data.answer }]);
      } else {
        setChatHistory(prev => [...prev, { sender: 'ai', text: 'Maaf, terjadi kendala saat memproses pertanyaan Anda.' }]);
      }
    } catch (e: any) {
      setChatHistory(prev => [...prev, { sender: 'ai', text: 'Gagal terhubung ke server AI.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
      <div className="w-full max-w-2xl h-[85vh] rounded-3xl bg-slate-900 border border-slate-700 shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 bg-slate-950/60 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-sky-950/50">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-white flex items-center gap-2">
                AI Troubleshoot Mentor
                <span className="text-[10px] bg-sky-500/20 text-sky-300 border border-sky-500/40 px-2 py-0.5 rounded-full font-mono">Gemini 4</span>
              </h2>
              <p className="text-xs text-slate-400">Diagnosis Masalah & Panduan SOP Fasilitas MRCCC</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Context Bar */}
        <div className="px-5 py-2.5 bg-slate-950/40 border-b border-slate-800 flex flex-wrap items-center gap-3 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="text-slate-400">Area/Alat:</span>
            <input
              type="text"
              value={equipmentContext}
              onChange={(e) => setEquipmentContext(e.target.value)}
              className="rounded-lg bg-slate-900 border border-slate-700 px-2.5 py-1 text-white text-xs focus:outline-none focus:border-sky-500"
            />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-slate-400">Lantai:</span>
            <select
              value={floor}
              onChange={(e) => setFloor(e.target.value)}
              className="rounded-lg bg-slate-900 border border-slate-700 px-2 py-1 text-white text-xs focus:outline-none focus:border-sky-500"
            >
              {['1', '2', 'LB', '16', '18', '26', '27', '28', '29', '30', '37'].map(f => (
                <option key={f} value={f}>Lt {f}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Chat Feed */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {chatHistory.map((msg, idx) => (
            <div key={idx} className={`flex items-start gap-3 ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                msg.sender === 'user' ? 'bg-sky-500 text-white' : 'bg-gradient-to-br from-indigo-500 to-blue-600 text-white shadow-lg'
              }`}>
                {msg.sender === 'user' ? '👤' : <Bot className="w-4 h-4" />}
              </div>
              <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-sky-600 text-white rounded-tr-none'
                  : 'bg-slate-950 border border-slate-800 text-slate-200 rounded-tl-none shadow-md'
              }`}>
                <div className="whitespace-pre-wrap">{msg.text}</div>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <div className="rounded-2xl px-4 py-3 bg-slate-950 border border-slate-800 text-slate-400 text-xs flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-sky-400" />
                <span>Menganalisis SOP & Mendiagnosis Masalah...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-slate-800 bg-slate-950/80 flex items-center gap-3">
          <input
            type="text"
            required
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ketik pertanyaan troubleshooting atau kendala mesin..."
            className="flex-1 rounded-xl bg-slate-900 border border-slate-700 px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
          />
          <button
            type="submit"
            disabled={loading || !question.trim()}
            className="px-5 py-3 rounded-xl bg-sky-500 hover:bg-sky-600 disabled:bg-slate-800 disabled:text-slate-600 text-white font-bold text-xs transition shadow-lg flex items-center gap-2"
          >
            <span>Kirim</span>
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
