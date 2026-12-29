import { useState, useEffect } from 'react';
import { MessageSquareText, Plus, ShieldAlert, User, Clock, CheckCircle2 } from 'lucide-react';

interface HandoverLog {
  id: string;
  floor: string;
  technicianName: string;
  shift: string;
  note: string;
  priority: string;
  timestamp: string;
}

export default function HandoversView() {
  const [logs, setLogs] = useState<HandoverLog[]>([]);
  const [floor, setFloor] = useState('1');
  const [technicianName, setTechnicianName] = useState('');
  const [shift, setShift] = useState('Pagi (07:00 - 15:00)');
  const [priority, setPriority] = useState('P1');
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchHandovers = async () => {
    try {
      const res = await fetch('/api/handovers');
      const data = await res.json();
      if (data.handovers) setLogs(data.handovers);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    fetchHandovers();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim() || !technicianName.trim()) return;

    setLoading(true);
    try {
      const res = await fetch('/api/handovers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ floor, technicianName, shift, note, priority })
      });
      const data = await res.json();
      if (data.success) {
        setLogs(prev => [data.log, ...prev]);
        setNote('');
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-[calc(100vh-80px)] mt-[72px] overflow-y-auto p-6 bg-slate-950 text-slate-100">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <h1 className="text-2xl font-black text-white tracking-tight">Catatan Serah Terima Shift Teknisi</h1>
            <p className="text-xs text-slate-400 mt-1">Komunikasi & Log Pelaporan Antar Shift Gedung MRCCC Siloam Semanggi</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* New Handover Form */}
          <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-5 shadow-xl space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
              <Plus className="w-4 h-4 text-sky-400" />
              <span>Buat Catatan Shift Baru</span>
            </h3>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">Nama Teknisi</label>
                <input
                  type="text"
                  required
                  value={technicianName}
                  onChange={(e) => setTechnicianName(e.target.value)}
                  placeholder="Contoh: Budi Santoso"
                  className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-sky-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">Lantai Target</label>
                  <select
                    value={floor}
                    onChange={(e) => setFloor(e.target.value)}
                    className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
                  >
                    {['1', '2', 'LB', '5', '16', '18', '26', '27', '28', '29', '30', '37'].map(f => (
                      <option key={f} value={f}>Lantai {f}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">Prioritas</label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
                  >
                    <option value="P1">P1 Kritis</option>
                    <option value="P2">P2 Menengah</option>
                    <option value="P3">P3 Standar</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">Shift Kerja</label>
                <select
                  value={shift}
                  onChange={(e) => setShift(e.target.value)}
                  className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-sky-500"
                >
                  <option value="Pagi (07:00 - 15:00)">Pagi (07:00 - 15:00)</option>
                  <option value="Siang (15:00 - 23:00)">Siang (15:00 - 23:00)</option>
                  <option value="Malam (23:00 - 07:00)">Malam (23:00 - 07:00)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">Catatan & Temuan Pemeliharaan</label>
                <textarea
                  required
                  rows={4}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Tuliskan kendala, parameter mesin, atau status perbaikan..."
                  className="w-full rounded-xl bg-slate-950 border border-slate-700 p-3 text-xs text-slate-100 placeholder-slate-600 focus:outline-none focus:border-sky-500 resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs transition shadow-lg flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>Publikasikan Catatan Shift</span>
              </button>
            </form>
          </div>

          {/* Handover Log Feed */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Feed Laporan Shift Aktif</h3>
            {logs.length === 0 ? (
              <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-8 text-center text-slate-500 text-xs">
                Belum ada catatan shift yang dipublikasikan.
              </div>
            ) : (
              logs.map(log => (
                <div key={log.id} className="rounded-2xl bg-slate-900/70 border border-slate-800 p-4 space-y-3 shadow-lg">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/80 pb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="w-7 h-7 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold text-xs">
                        Lt {log.floor}
                      </span>
                      <div>
                        <div className="text-xs font-bold text-white">{log.technicianName}</div>
                        <div className="text-[10px] text-slate-400">{log.shift}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${
                        log.priority === 'P1' ? 'bg-red-500/20 text-red-300 border-red-500/40' : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                      }`}>
                        Prioritas {log.priority}
                      </span>
                      <span className="text-[10px] text-slate-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed">{log.note}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
