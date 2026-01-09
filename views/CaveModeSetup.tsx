
import React, { useState } from 'react';
import { CaveModeStats, NavigationTab } from '../types';
import { CheckCircle2, Circle, Target, Lock } from 'lucide-react';

interface CaveModeSetupProps {
  stats: CaveModeStats;
  setStats: React.Dispatch<React.SetStateAction<CaveModeStats>>;
  setActiveTab: (tab: NavigationTab) => void;
}

export const CaveModeSetup: React.FC<CaveModeSetupProps> = ({ stats, setStats, setActiveTab }) => {
  const durations = [30, 60, 90];
  const [localGoals, setLocalGoals] = useState(stats.goals.map(g => g.text));
  const [selectedDuration, setSelectedDuration] = useState(stats.duration);

  const handleGoalChange = (index: number, value: string) => {
    const newGoals = [...localGoals];
    newGoals[index] = value;
    setLocalGoals(newGoals);
  };

  const handleCommit = () => {
    if (localGoals.some(g => g.trim() === '')) {
      alert("Para entrar na Caverna, você deve definir seus 3 objetivos inegociáveis.");
      return;
    }

    setStats(prev => ({
      ...prev,
      duration: selectedDuration,
      daysRemaining: selectedDuration,
      startDate: new Date().toISOString(),
      isActive: true,
      goals: localGoals.map((text, i) => ({
        id: (i + 1).toString(),
        text,
        completed: false
      }))
    }));
    setActiveTab('overview');
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      <header>
        <h2 className="text-4xl font-bold tracking-tight mb-2">Protocolo de Ativação</h2>
        <p className="text-zinc-500">O Modo Caverna exige clareza absoluta. Defina o seu horizonte.</p>
      </header>

      <section className="space-y-6">
        <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
          <Circle size={12} className="fill-white" /> 1. Escolha a Duração
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {durations.map((d) => (
            <button
              key={d}
              onClick={() => setSelectedDuration(d)}
              className={`p-6 rounded-2xl border transition-all text-left ${
                selectedDuration === d 
                  ? 'border-white bg-zinc-900 shadow-[0_0_20px_rgba(255,255,255,0.05)]' 
                  : 'border-zinc-800 hover:border-zinc-700'
              }`}
            >
              <span className="text-3xl font-bold block mb-1">{d} Dias</span>
              <span className="text-zinc-500 text-xs uppercase tracking-tighter">Ciclo de Evolução</span>
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 flex items-center gap-2">
          <Target size={16} /> 2. Trindade de Foco (Seus 3 Objetivos)
        </h3>
        <div className="space-y-4">
          {localGoals.map((goal, i) => (
            <div key={i} className="relative group">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-700 font-black text-xl group-focus-within:text-white transition-colors">
                0{i + 1}
              </span>
              <input
                type="text"
                placeholder="Defina um objetivo claro e mensurável..."
                value={goal}
                onChange={(e) => handleGoalChange(i, e.target.value)}
                className="w-full bg-zinc-900/40 border border-zinc-800 rounded-2xl py-5 pl-14 pr-6 focus:border-zinc-500 outline-none transition-all text-lg font-medium placeholder:text-zinc-700"
              />
            </div>
          ))}
        </div>
        <p className="text-xs text-zinc-600 italic">
          * Tudo o que não estiver nestes 3 campos deve ser ignorado durante o Modo Caverna.
        </p>
      </section>

      <button 
        onClick={handleCommit}
        className="group w-full py-8 bg-white text-black font-black text-xl rounded-3xl hover:bg-zinc-200 transition-all flex items-center justify-center gap-3 uppercase tracking-[0.2em]"
      >
        <Lock size={20} className="group-hover:scale-110 transition-transform" />
        Selas Compromisso
      </button>
    </div>
  );
};
