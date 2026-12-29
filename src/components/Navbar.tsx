import { Building2, BookOpen, Award, MessageSquareText, ShieldAlert, BarChart3, Bot } from 'lucide-react';

interface NavbarProps {
  activeTab: '3d-map' | 'training' | 'quiz' | 'handovers' | 'analytics';
  setActiveTab: (tab: '3d-map' | 'training' | 'quiz' | 'handovers' | 'analytics') => void;
  onOpenAiModal: () => void;
}

export default function Navbar({ activeTab, setActiveTab, onOpenAiModal }: NavbarProps) {
  return (
    <header className="fixed top-3 left-3 right-3 z-30 flex items-center justify-between gap-4 rounded-2xl bg-slate-900/85 backdrop-blur-xl px-5 py-3 border border-slate-700/70 shadow-2xl">
      {/* Zone 1: Brand Wordmark */}
      <div className="flex items-center gap-3 shrink-0">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-blue-700 shadow-lg shadow-sky-900/50">
          <Building2 className="w-5 h-5 text-white" />
        </div>
        <div>
          <span className="text-base font-extrabold tracking-tight text-white block leading-tight">MRCCC Siloam Semanggi</span>
          <span className="text-[11px] text-sky-400 font-medium">Media Pembelajaran & Peta 3D Teknisi Gedung</span>
        </div>
      </div>

      {/* Zone 2: Navigation Links */}
      <nav className="hidden lg:flex items-center gap-1 bg-slate-800/60 p-1 rounded-xl border border-slate-700/50">
        <button
          onClick={() => setActiveTab('3d-map')}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition whitespace-nowrap ${
            activeTab === '3d-map'
              ? 'bg-sky-500 text-white shadow-md'
              : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
          }`}
        >
          <Building2 className="w-3.5 h-3.5" />
          Peta 3D & Checklist
        </button>
        <button
          onClick={() => setActiveTab('training')}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition whitespace-nowrap ${
            activeTab === 'training'
              ? 'bg-sky-500 text-white shadow-md'
              : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          Modul SOP
        </button>
        <button
          onClick={() => setActiveTab('quiz')}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition whitespace-nowrap ${
            activeTab === 'quiz'
              ? 'bg-sky-500 text-white shadow-md'
              : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
          }`}
        >
          <Award className="w-3.5 h-3.5" />
          Kuis & Evaluasi
        </button>
        <button
          onClick={() => setActiveTab('handovers')}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition whitespace-nowrap ${
            activeTab === 'handovers'
              ? 'bg-sky-500 text-white shadow-md'
              : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
          }`}
        >
          <MessageSquareText className="w-3.5 h-3.5" />
          Catatan Shift
        </button>
        <button
          onClick={() => setActiveTab('analytics')}
          className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition whitespace-nowrap ${
            activeTab === 'analytics'
              ? 'bg-sky-500 text-white shadow-md'
              : 'text-slate-300 hover:text-white hover:bg-slate-700/50'
          }`}
        >
          <BarChart3 className="w-3.5 h-3.5" />
          Statistik
        </button>
      </nav>

      {/* Zone 3: Primary Action (AI Troubleshoot Mentor) */}
      <div className="flex items-center gap-3 shrink-0">
        <button
          onClick={onOpenAiModal}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 shadow-lg shadow-sky-900/40 transition whitespace-nowrap"
        >
          <Bot className="w-4 h-4 text-sky-200 animate-pulse" />
          <span>AI Troubleshoot Mentor</span>
        </button>
      </div>
    </header>
  );
}
