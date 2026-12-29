import { useState } from 'react';
import { TRAINING_MODULES, TrainingModule } from '../data/mrcccData';
import { BookOpen, Clock, BarChart, CheckCircle2, ChevronRight, FileText } from 'lucide-react';

export default function TrainingModules() {
  const [selectedModule, setSelectedModule] = useState<TrainingModule>(TRAINING_MODULES[0]);
  const [completedModules, setCompletedModules] = useState<Record<string, boolean>>({});

  const toggleComplete = (id: string) => {
    setCompletedModules(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="w-full h-[calc(100vh-80px)] mt-[72px] overflow-y-auto p-6 bg-slate-950 text-slate-100">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <h1 className="text-2xl font-black text-white tracking-tight">Modul Pembelajaran & SOP Teknisi</h1>
            <p className="text-xs text-slate-400 mt-1">Standar Operasional Prosedur Pemeliharaan Utilitas & Peralatan Medis MRCCC Siloam Semanggi</p>
          </div>
          <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl text-xs font-semibold text-sky-400">
            <BookOpen className="w-4 h-4" />
            <span>{Object.values(completedModules).filter(Boolean.valueOf).length} / {TRAINING_MODULES.length} Selesai</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Module List */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Daftar Modul SOP</h3>
            {TRAINING_MODULES.map(mod => {
              const isSel = selectedModule.id === mod.id;
              const isDone = !!completedModules[mod.id];
              return (
                <button
                  key={mod.id}
                  onClick={() => setSelectedModule(mod)}
                  className={`w-full text-left p-4 rounded-2xl border transition flex items-start justify-between gap-3 ${
                    isSel
                      ? 'bg-sky-500/15 border-sky-400 shadow-lg shadow-sky-950/40'
                      : 'bg-slate-900/70 border-slate-800 hover:bg-slate-900 hover:border-slate-700'
                  }`}
                >
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-sky-300 border border-slate-700">{mod.category}</span>
                      {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                    </div>
                    <h4 className="text-sm font-bold text-white truncate">{mod.title}</h4>
                    <div className="flex items-center gap-3 text-[11px] text-slate-400">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {mod.duration}</span>
                      <span className="flex items-center gap-1"><BarChart className="w-3 h-3" /> {mod.difficulty}</span>
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 mt-2 shrink-0 transition ${isSel ? 'text-sky-400 translate-x-1' : 'text-slate-600'}`} />
                </button>
              );
            })}
          </div>

          {/* Module Reader View */}
          <div className="lg:col-span-2 rounded-2xl bg-slate-900/80 border border-slate-800 p-6 shadow-2xl flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <div>
                  <span className="text-xs font-semibold text-sky-400">{selectedModule.category}</span>
                  <h2 className="text-xl font-extrabold text-white mt-0.5">{selectedModule.title}</h2>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-800 border border-slate-700 text-slate-300">{selectedModule.duration}</span>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-800 border border-slate-700 text-slate-300">{selectedModule.difficulty}</span>
                </div>
              </div>

              <p className="text-sm text-slate-300 leading-relaxed">{selectedModule.description}</p>

              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Langkah & Panduan Operasional</h4>
                {selectedModule.content.map((step, idx) => (
                  <div key={idx} className="rounded-xl bg-slate-950/60 border border-slate-800/80 p-4 text-xs text-slate-200 leading-relaxed flex items-start gap-3">
                    <span className="flex items-center justify-center w-5 h-5 rounded-full bg-sky-500/20 text-sky-300 text-[10px] font-bold shrink-0">{idx + 1}</span>
                    <span className="flex-1">{step.replace(/^\d+\.\s*/, '')}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-400">Tuntaskan membaca untuk menandai modul selesai</span>
              <button
                onClick={() => toggleComplete(selectedModule.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition shadow-lg ${
                  completedModules[selectedModule.id]
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30'
                    : 'bg-sky-500 hover:bg-sky-600 text-white'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{completedModules[selectedModule.id] ? 'Modul Selesai ✓' : 'Tandai Selesai'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
