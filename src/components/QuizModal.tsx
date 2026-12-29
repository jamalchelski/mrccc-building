import { useState } from 'react';
import { QUIZ_QUESTIONS, QuizQuestion } from '../data/mrcccData';
import { Award, CheckCircle2, XCircle, RotateCcw, ArrowRight, HelpCircle } from 'lucide-react';

export default function QuizModal() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const currentQ = QUIZ_QUESTIONS[currentIndex];
  const isAnswered = selectedAnswers[currentIndex] !== undefined;

  const handleSelectOption = (optIndex: number) => {
    if (showResults) return;
    setSelectedAnswers(prev => ({ ...prev, [currentIndex]: optIndex }));
  };

  const handleNext = () => {
    if (currentIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setSelectedAnswers({});
    setShowResults(false);
  };

  const score = Object.entries(selectedAnswers).reduce((acc, [qIdx, ans]) => {
    return acc + (QUIZ_QUESTIONS[parseInt(qIdx)].correctAnswer === ans ? 1 : 0);
  }, 0);

  const percentage = Math.round((score / QUIZ_QUESTIONS.length) * 100);

  return (
    <div className="w-full h-[calc(100vh-80px)] mt-[72px] overflow-y-auto p-6 bg-slate-950 text-slate-100 flex items-center justify-center">
      <div className="max-w-2xl w-full rounded-3xl bg-slate-900/90 backdrop-blur-xl border border-slate-700/80 p-6 sm:p-8 shadow-2xl space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-950/40">
              <Award className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-black text-white">Evaluasi & Kuis Kompetensi Teknisi</h2>
              <p className="text-xs text-slate-400">MRCCC Siloam Semanggi Facilities Training</p>
            </div>
          </div>
          {!showResults && (
            <span className="text-xs font-mono font-semibold text-sky-400 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
              Soal {currentIndex + 1} dari {QUIZ_QUESTIONS.length}
            </span>
          )}
        </div>

        {!showResults ? (
          <div className="space-y-6">
            <div className="space-y-2">
              <h3 className="text-base sm:text-lg font-bold text-white leading-snug">{currentQ.question}</h3>
            </div>

            <div className="space-y-2.5">
              {currentQ.options.map((opt, idx) => {
                const isSelected = selectedAnswers[currentIndex] === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left px-4 py-3.5 rounded-xl border text-xs sm:text-sm font-medium transition flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-sky-500/20 border-sky-400 text-white shadow-md'
                        : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-600 hover:bg-slate-800/50'
                    }`}
                  >
                    <span>{opt}</span>
                    <span className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                      isSelected ? 'border-sky-400 bg-sky-500 text-white' : 'border-slate-600'
                    }`}>
                      {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white"></span>}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              <span className="text-xs text-slate-400">Pilih salah satu jawaban yang paling tepat</span>
              <button
                disabled={!isAnswered}
                onClick={handleNext}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold transition shadow-lg ${
                  isAnswered
                    ? 'bg-sky-500 hover:bg-sky-600 text-white cursor-pointer'
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                }`}
              >
                <span>{currentIndex === QUIZ_QUESTIONS.length - 1 ? 'Selesai & Lihat Nilai' : 'Soal Berikutnya'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6 text-center py-4">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-sky-500 to-emerald-500 shadow-2xl shadow-sky-950/50 text-white text-2xl font-black">
              {percentage}%
            </div>
            <div className="space-y-1">
              <h3 className="text-xl font-black text-white">
                {percentage >= 80 ? 'Luar Biasa! Kompetensi Sangat Baik' : 'Tingkatkan Pemahaman SOP Kembali'}
              </h3>
              <p className="text-xs text-slate-400">
                Anda menjawab benar <span className="font-bold text-sky-400">{score}</span> dari {QUIZ_QUESTIONS.length} soal evaluasi teknisi.
              </p>
            </div>

            <div className="space-y-3 text-left pt-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Review Jawaban & Penjelasan</h4>
              {QUIZ_QUESTIONS.map((q, qIdx) => {
                const userAns = selectedAnswers[qIdx];
                const isCorrect = userAns === q.correctAnswer;
                return (
                  <div key={q.id} className="rounded-xl bg-slate-950/80 border border-slate-800 p-3.5 space-y-1.5 text-xs">
                    <div className="flex items-start gap-2">
                      {isCorrect ? <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" /> : <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />}
                      <span className="font-bold text-slate-200">{q.question}</span>
                    </div>
                    <div className="pl-6 space-y-0.5 text-[11px] text-slate-400">
                      <div>Jawaban Anda: <span className={isCorrect ? 'text-emerald-300 font-semibold' : 'text-rose-300 font-semibold'}>{q.options[userAns] ?? 'Tidak dijawab'}</span></div>
                      {!isCorrect && <div>Jawaban benar: <span className="text-emerald-300 font-semibold">{q.options[q.correctAnswer]}</span></div>}
                      <div className="text-sky-300/90 italic pt-0.5">💡 {q.explanation}</div>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              onClick={handleReset}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs transition shadow-lg"
            >
              <RotateCcw className="w-4 h-4" />
              Ulangi Kuis Evaluasi
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
