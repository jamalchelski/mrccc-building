import { Building2, Award, CheckCircle2, ShieldAlert, BarChart3, Activity } from 'lucide-react';
import { RAW_ITEMS, FLOORS_ORDER } from '../data/mrcccData';

export default function AnalyticsDashboard() {
  const totalItems = RAW_ITEMS.length;
  const p1Count = RAW_ITEMS.filter(i => i.priority === 'P1').length;
  const p2Count = RAW_ITEMS.filter(i => i.priority === 'P2').length;
  const p3Count = RAW_ITEMS.filter(i => i.priority === 'P3').length;
  const utilCount = RAW_ITEMS.filter(i => i.note === 'Utilitas').length;
  const nonUtilCount = RAW_ITEMS.filter(i => i.note === 'Non Utilitas').length;

  return (
    <div className="w-full h-[calc(100vh-80px)] mt-[72px] overflow-y-auto p-6 bg-slate-950 text-slate-100">
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="border-b border-slate-800 pb-5">
          <h1 className="text-2xl font-black text-white tracking-tight">Statistik & Ringkasan Fasilitas Gedung</h1>
          <p className="text-xs text-slate-400 mt-1">Analisis Titik Pengecekan & Kesiapan Operasional MRCCC Siloam Semanggi</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-5 shadow-xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-400">Total Titik Inspeksi</span>
              <Building2 className="w-4 h-4 text-sky-400" />
            </div>
            <div className="text-3xl font-black text-white">{totalItems}</div>
            <div className="text-[11px] text-slate-400">Tersebar di {FLOORS_ORDER.length} lantai gedung</div>
          </div>

          <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-5 shadow-xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-red-400">Prioritas 1 (Kritis)</span>
              <ShieldAlert className="w-4 h-4 text-red-400" />
            </div>
            <div className="text-3xl font-black text-red-400">{p1Count}</div>
            <div className="text-[11px] text-slate-400">Cyclotron, Linac, MRI, ICU, OT</div>
          </div>

          <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-5 shadow-xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-400">Prioritas 2 (Menengah)</span>
              <Activity className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-3xl font-black text-amber-400">{p2Count}</div>
            <div className="text-[11px] text-slate-400">AHU, Chiller, dan Sistem Pendukung</div>
          </div>

          <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-5 shadow-xl space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-400">Prioritas 3 (Standar)</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-3xl font-black text-emerald-400">{p3Count}</div>
            <div className="text-[11px] text-slate-400">IPD Floors & Panel Shaft</div>
          </div>
        </div>

        {/* Breakdown section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-6 space-y-4 shadow-xl">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Klasifikasi Utilitas vs Non-Utilitas</h3>
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-slate-300 font-medium">Sistem Utilitas (HVAC, Chiller, Water Cooling)</span>
                  <span className="font-bold text-cyan-400">{utilCount} Titik</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-cyan-500 rounded-full" style={{ width: `${(utilCount / totalItems) * 100}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-slate-300 font-medium">Sistem Non-Utilitas (Kelistrikan, Panel, UPS)</span>
                  <span className="font-bold text-purple-400">{nonUtilCount} Titik</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full bg-purple-500 rounded-full" style={{ width: `${(nonUtilCount / totalItems) * 100}%` }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-6 space-y-4 shadow-xl">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">Informasi Fasilitas Gedung</h3>
            <div className="space-y-2.5 text-xs text-slate-300">
              <div className="flex justify-between py-1.5 border-b border-slate-800">
                <span className="text-slate-400">Nama Rumah Sakit</span>
                <span className="font-semibold text-white">MRCCC Siloam Semanggi</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-800">
                <span className="text-slate-400">Jumlah Lantai Terpetakan</span>
                <span className="font-semibold text-white">{FLOORS_ORDER.length} Lantai (37 → 1)</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-slate-800">
                <span className="text-slate-400">Standar Keselamatan</span>
                <span className="font-semibold text-white">Hospital Facilities ISO / K3RS</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-slate-400">Status Integrasi AI Mentor</span>
                <span className="font-semibold text-sky-400">Aktif (Gemini 4)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
