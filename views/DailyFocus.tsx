
import React, { useState } from 'react';
import { DailyFocus } from '../types';
import { X, Plus, Trash2, Ban, Target, Sparkles, CheckCircle } from 'lucide-react';

interface DailyFocusProps {
  dailyFocus: DailyFocus;
  setDailyFocus: React.Dispatch<React.SetStateAction<DailyFocus>>;
}

export const DailyFocusView: React.FC<DailyFocusProps> = ({ dailyFocus, setDailyFocus }) => {
  const [notToDoInput, setNotToDoInput] = useState('');
  const [mustDoInput, setMustDoInput] = useState('');
  const [isCleared, setIsCleared] = useState(false);

  const addItem = (type: 'notToDo' | 'mustDo', text: string) => {
    if (!text.trim()) return;
    setDailyFocus(prev => ({
      ...prev,
      [type]: [...prev[type], text.trim()]
    }));
    if (type === 'notToDo') setNotToDoInput('');
    else setMustDoInput('');
    setIsCleared(false);
  };

  const removeItem = (type: 'notToDo' | 'mustDo', index: number) => {
    setDailyFocus(prev => ({
      ...prev,
      [type]: prev[type].filter((_, i) => i !== index)
    }));
  };

  const handleClearAll = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const confirmed = window.confirm('Deseja realmente apagar todas as notas de foco e barreiras de hoje?');
    
    if (confirmed) {
      // Limpa o estado global (dispara salvamento automático no App.tsx)
      setDailyFocus({
        notToDo: [],
        mustDo: []
      });
      
      // Limpa os inputs locais
      setNotToDoInput('');
      setMustDoInput('');
      
      // Feedback visual
      setIsCleared(true);
      setTimeout(() => setIsCleared(false), 3000);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-700">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="flex items-center gap-2 text-zinc-600 mb-2">
            <Sparkles size={14} />
            <span className="text-[10px] font-black uppercase tracking-[0.4em]">Filtro Diário</span>
          </div>
          <h2 className="text-4xl font-black tracking-tighter uppercase leading-none">
            Clareza é <span className="text-zinc-500">Poder.</span>
          </h2>
        </div>
        
        <button 
          type="button"
          onClick={handleClearAll}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all active:scale-95 shadow-lg border ${
            isCleared 
              ? 'bg-emerald-500/10 border-emerald-500 text-emerald-500' 
              : 'bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-red-500 hover:border-red-900'
          }`}
        >
          {isCleared ? (
            <>
              <CheckCircle size={14} /> Sistema Limpo
            </>
          ) : (
            <>
              <Trash2 size={14} /> Reiniciar Dia
            </>
          )}
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Coluna: NÃO fazer */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-zinc-900 flex items-center justify-center border border-zinc-800">
              <Ban size={16} className="text-red-500" />
            </div>
            <h3 className="text-xs font-black uppercase tracking-[0.3em] text-zinc-400">Diga NÃO hoje</h3>
          </div>

          <div className="relative group">
            <input 
              type="text"
              placeholder="Ex: Redes sociais antes das 18h..."
              value={notToDoInput}
              onChange={(e) => setNotToDoInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addItem('notToDo', notToDoInput)}
              className="w-full bg-zinc-900/40 border border-zinc-800 rounded-2xl py-5 pl-6 pr-14 focus:border-red-900/50 outline-none transition-all placeholder:text-zinc-700"
            />
            <button 
              type="button"
              onClick={() => addItem('notToDo', notToDoInput)}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-zinc-500 hover:text-white transition-colors"
            >
              <Plus size={20} />
            </button>
          </div>

          <div className="space-y-2">
            {dailyFocus.notToDo.map((item, idx) => (
              <div key={idx} className="group flex items-center justify-between p-4 bg-zinc-900/20 border border-zinc-900 rounded-xl hover:bg-zinc-900/40 transition-all">
                <p className="text-sm font-medium text-zinc-500 line-through decoration-zinc-800">{item}</p>
                <button 
                  type="button"
                  onClick={() => removeItem('notToDo', idx)}
                  className="opacity-0 group-hover:opacity-100 p-1 text-zinc-700 hover:text-white transition-all"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
            {dailyFocus.notToDo.length === 0 && (
              <p className="text-[10px] text-zinc-800 font-bold uppercase tracking-widest text-center py-4 italic">Nenhuma restrição definida.</p>
            )}
          </div>
        </section>

        {/* Coluna: PRECISO fazer */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
              <Target size={16} className="text-black" />
            </div>
            <h3 className="text-xs font-black uppercase tracking-[0.3em] text-zinc-400">Missões de Hoje</h3>
          </div>

          <div className="relative group">
            <input 
              type="text"
              placeholder="Ex: Finalizar proposta comercial..."
              value={mustDoInput}
              onChange={(e) => setMustDoInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addItem('mustDo', mustDoInput)}
              className="w-full bg-zinc-900/40 border border-zinc-800 rounded-2xl py-5 pl-6 pr-14 focus:border-zinc-500 outline-none transition-all placeholder:text-zinc-700 font-bold"
            />
            <button 
              type="button"
              onClick={() => addItem('mustDo', mustDoInput)}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-zinc-500 hover:text-white transition-colors"
            >
              <Plus size={20} />
            </button>
          </div>

          <div className="space-y-2">
            {dailyFocus.mustDo.map((item, idx) => (
              <div key={idx} className="group flex items-center justify-between p-5 bg-zinc-900/40 border border-zinc-800 rounded-2xl hover:border-zinc-700 transition-all shadow-lg shadow-black/20">
                <div className="flex items-center gap-4">
                  <div className="w-2 h-2 rounded-full bg-white opacity-20"></div>
                  <p className="text-sm font-bold text-white">{item}</p>
                </div>
                <button 
                  type="button"
                  onClick={() => removeItem('mustDo', idx)}
                  className="opacity-0 group-hover:opacity-100 p-1 text-zinc-600 hover:text-white transition-all"
                >
                  <X size={14} />
                </button>
              </div>
            ))}
            {dailyFocus.mustDo.length === 0 && (
              <p className="text-[10px] text-zinc-800 font-bold uppercase tracking-widest text-center py-4 italic">Defina sua prioridade absoluta.</p>
            )}
          </div>
        </section>
      </div>

      <footer className="pt-10 border-t border-zinc-900">
        <div className="bg-zinc-900/30 p-8 rounded-[2rem] border border-zinc-800/50 flex flex-col md:flex-row items-center gap-6 justify-between text-center md:text-left">
          <div className="space-y-1">
            <h4 className="text-xs font-black uppercase tracking-widest">Compromisso do Dia</h4>
            <p className="text-zinc-500 text-sm italic">"A diferença entre quem você é e quem você quer ser é o que você faz hoje."</p>
          </div>
          <div className="flex gap-4">
             <div className="px-4 py-2 bg-black border border-zinc-800 rounded-xl">
               <span className="block text-[10px] font-black text-zinc-600 uppercase tracking-tighter">Missões</span>
               <span className="text-xl font-black">{dailyFocus.mustDo.length}</span>
             </div>
             <div className="px-4 py-2 bg-black border border-zinc-800 rounded-xl">
               <span className="block text-[10px] font-black text-zinc-600 uppercase tracking-tighter">Barreiras</span>
               <span className="text-xl font-black">{dailyFocus.notToDo.length}</span>
             </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
