
import React from 'react';
import { CaveModeStats, RoutineItem } from '../types';
import { Target, Zap, Clock, ShieldCheck, CheckCircle2, ArrowUpRight, Lock } from 'lucide-react';

interface OverviewProps {
  stats: CaveModeStats;
  routine: RoutineItem[];
  setStats: React.Dispatch<React.SetStateAction<CaveModeStats>>;
}

export const Overview: React.FC<OverviewProps> = ({ stats, routine, setStats }) => {
  const completedCount = routine.filter(item => item.completed).length;
  const progress = routine.length > 0 ? (completedCount / routine.length) * 100 : 0;
  
  const daysPassed = stats.duration - stats.daysRemaining;
  const cycleProgress = (daysPassed / stats.duration) * 100;

  const toggleGoal = (id: string) => {
    setStats(prev => ({
      ...prev,
      goals: prev.goals.map(g => g.id === id ? { ...g, completed: !g.completed } : g)
    }));
  };

  // Lógica de Momentum (Estado Psicológico)
  const getMomentumStatus = (streak: number) => {
    if (streak === 0) return { label: "Estado: Inativo", sub: "O sistema aguarda o primeiro passo." };
    if (streak <= 3) return { label: "Estado: Inércia Rompida", sub: "A primeira barreira foi vencida." };
    if (streak <= 6) return { label: "Estado: Fluxo Emergente", sub: "O ritmo está sendo estabelecido." };
    if (streak <= 13) return { label: "Estado: Alta Performance", sub: "A mente começou a se alinhar ao propósito." };
    if (streak <= 29) return { label: "Estado: Consistência Blindada", sub: "Você se tornou previsivelmente excelente." };
    return { label: "Estado: Dominância Ativa", sub: "O protocolo agora é sua natureza." };
  };

  // Lógica de Integridade (Frase Dinâmica)
  const getIntegrityPhrase = (percent: number) => {
    if (percent === 0) return "Nenhuma promessa foi cumprida hoje.";
    if (percent <= 33) return "Você iniciou. Não interrompa o ciclo.";
    if (percent <= 66) return "O cansaço é uma sugestão, a disciplina é uma ordem.";
    if (percent < 100) return "Zona crítica. Finalize com precisão.";
    return "Integridade Restaurada. Compromisso honrado.";
  };

  const momentum = getMomentumStatus(stats.streak);
  const integrityPhrase = getIntegrityPhrase(progress);

  if (!stats.isActive) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center space-y-8 animate-in fade-in zoom-in duration-1000">
        <div className="relative">
          <div className="absolute inset-0 bg-white/5 blur-3xl rounded-full"></div>
          <div className="relative w-24 h-24 bg-zinc-900 border border-zinc-800 rounded-[2rem] flex items-center justify-center rotate-12 group-hover:rotate-0 transition-transform duration-500">
            <Lock size={40} className="text-zinc-600" />
          </div>
        </div>
        <div className="max-w-xs">
          <h2 className="text-3xl font-black tracking-tighter uppercase mb-3">Protocolo Offline</h2>
          <p className="text-zinc-500 text-sm leading-relaxed font-medium">
            O sistema aguarda sua ativação. Defina seus objetivos e entre na Caverna.
          </p>
        </div>
        <button 
          className="px-10 py-4 bg-white text-black font-black text-xs uppercase tracking-[0.3em] rounded-full hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-white/10"
          onClick={() => window.dispatchEvent(new CustomEvent('changeTab', { detail: 'cave-mode' }))}
        >
          Iniciar Protocolo
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
      {/* Header Estratégico */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-zinc-600">
            <ShieldCheck size={14} />
            <span className="text-[10px] font-black uppercase tracking-[0.4em]">Estado: Operação Ativa</span>
          </div>
          <h2 className="text-5xl font-black tracking-tighter uppercase leading-none">
            Foco Total, <br/>
            <span className="text-zinc-500">Operador.</span>
          </h2>
        </div>
        
        <div className="flex items-center gap-4 bg-zinc-900/50 p-2 pr-6 rounded-full border border-zinc-800">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black">
            <Clock size={20} strokeWidth={3} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Dia do Ciclo</p>
            <p className="text-xl font-black">{daysPassed + 1} <span className="text-zinc-600 text-sm">/ {stats.duration}</span></p>
          </div>
        </div>
      </header>

      {/* Grid de Performance */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Progresso do Ciclo */}
        <div className="group relative bg-zinc-900/40 border border-zinc-800 p-8 rounded-[2.5rem] overflow-hidden transition-all hover:border-zinc-700">
          <div className="absolute top-0 left-0 w-full h-1 bg-zinc-800">
             <div className="h-full bg-white transition-all duration-1000" style={{ width: `${cycleProgress}%` }}></div>
          </div>
          <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.2em] mb-4">Ciclo de Evolução</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-4xl font-black tracking-tighter">{stats.daysRemaining}</h3>
            <span className="text-zinc-500 text-xs font-bold uppercase tracking-widest">Dias Restantes</span>
          </div>
          <ArrowUpRight className="absolute bottom-6 right-6 text-zinc-800 group-hover:text-zinc-400 transition-colors" size={24} />
        </div>

        {/* Integridade Diária */}
        <div className="relative bg-zinc-900/40 border border-zinc-800 p-8 rounded-[2.5rem] overflow-hidden transition-all hover:border-zinc-700">
          <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.2em] mb-4">Integridade Hoje</p>
          <div className="flex items-baseline gap-2">
            <h3 className="text-4xl font-black tracking-tighter">{Math.round(progress)}%</h3>
            <span className="text-zinc-500 text-xs font-bold uppercase tracking-widest">{completedCount}/{routine.length} Blocos</span>
          </div>
          <div className="mt-4 flex gap-1 h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
            {routine.map((item, idx) => (
              <div 
                key={idx} 
                className={`flex-1 transition-all duration-500 ${item.completed ? 'bg-emerald-500' : 'bg-transparent'}`}
              />
            ))}
          </div>
          <p className="text-[10px] text-zinc-500 font-bold uppercase mt-4 tracking-tighter h-4">
            {integrityPhrase}
          </p>
        </div>

        {/* Momentum (Streak) */}
        <div className="relative bg-zinc-900/40 border border-zinc-800 p-8 rounded-[2.5rem] overflow-hidden transition-all hover:border-zinc-700">
          <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.2em] mb-4">Momentum</p>
          <div className="flex items-center gap-3">
            <h3 className="text-4xl font-black tracking-tighter">{stats.streak}</h3>
            <div className="w-10 h-10 bg-amber-500/10 rounded-xl flex items-center justify-center">
              <Zap size={20} className="text-amber-500 fill-amber-500 animate-pulse" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-[10px] text-white font-black uppercase tracking-widest block">{momentum.label}</p>
            <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-tighter leading-tight mt-1">
              {momentum.sub}
            </p>
          </div>
        </div>
      </div>

      {/* A Trindade de Missão */}
      <section className="space-y-8">
        <div className="flex items-center gap-4">
          <div className="h-px flex-1 bg-zinc-900"></div>
          <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.5em] flex items-center gap-2 whitespace-nowrap">
            <Target size={14} /> Objetivos Principais
          </h3>
          <div className="h-px flex-1 bg-zinc-900"></div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {stats.goals.map((goal, index) => (
            <button
              key={goal.id}
              onClick={() => toggleGoal(goal.id)}
              className={`group flex items-center gap-8 p-8 rounded-[2rem] border transition-all duration-500 text-left ${
                goal.completed 
                  ? 'bg-zinc-900/10 border-zinc-900 opacity-40 grayscale' 
                  : 'bg-zinc-900/60 border-zinc-800 hover:border-zinc-500 hover:bg-zinc-900 shadow-xl'
              }`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                goal.completed ? 'bg-zinc-800 text-zinc-600' : 'bg-white text-black'
              }`}>
                {goal.completed ? <CheckCircle2 size={24} /> : <span className="font-black text-xl">0{index + 1}</span>}
              </div>
              
              <div className="flex-1">
                <p className={`text-xl font-bold tracking-tight transition-all ${goal.completed ? 'line-through' : 'text-white'}`}>
                  {goal.text || "Objetivo não definido"}
                </p>
                <p className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] mt-2 group-hover:text-zinc-400 transition-colors">
                  {goal.completed ? "Concluído" : "Em execução"}
                </p>
              </div>

              {!goal.completed && (
                <div className="w-8 h-8 rounded-full border border-zinc-700 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                  <CheckCircle2 size={16} className="text-zinc-500" />
                </div>
              )}
            </button>
          ))}
        </div>
      </section>

      {/* Rodapé Estratégico */}
      <div className="pt-10 flex flex-col items-center">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent mb-8"></div>
        <p className="text-zinc-600 text-xs font-medium italic max-w-md text-center leading-relaxed">
          "A clareza precede a maestria. Sua única tarefa hoje é honrar o compromisso que você assumiu com seu eu de amanhã."
        </p>
      </div>
    </div>
  );
};
