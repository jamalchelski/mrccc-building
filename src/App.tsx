import { useState } from 'react';
import Navbar from './components/Navbar';
import Building3DView from './components/Building3DView';
import TrainingModules from './components/TrainingModules';
import QuizModal from './components/QuizModal';
import HandoversView from './components/HandoversView';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import AiTroubleshootModal from './components/AiTroubleshootModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<'3d-map' | 'training' | 'quiz' | 'handovers' | 'analytics'>('3d-map');
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-slate-950 font-sans text-slate-100">
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAiModal={() => setIsAiModalOpen(true)}
      />

      {/* Main View Router */}
      <main className="w-full h-full">
        {activeTab === '3d-map' && <Building3DView />}
        {activeTab === 'training' && <TrainingModules />}
        {activeTab === 'quiz' && <QuizModal />}
        {activeTab === 'handovers' && <HandoversView />}
        {activeTab === 'analytics' && <AnalyticsDashboard />}
      </main>

      {/* AI Troubleshoot Modal */}
      <AiTroubleshootModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
      />
    </div>
  );
}
