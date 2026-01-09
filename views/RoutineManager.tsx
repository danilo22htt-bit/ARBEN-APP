
import React, { useState } from 'react';
import { RoutineItem } from '../types';
import { CATEGORIES } from '../constants';
import { Plus, Trash2, Check, Clock } from 'lucide-react';

interface RoutineManagerProps {
  routine: RoutineItem[];
  setRoutine: React.Dispatch<React.SetStateAction<RoutineItem[]>>;
}

export const RoutineManager: React.FC<RoutineManagerProps> = ({ routine, setRoutine }) => {
  const [newActivity, setNewActivity] = useState('');
  const [newTime, setNewTime] = useState('');

  const toggleComplete = (id: string) => {
    setRoutine(prev => prev.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const removeActivity = (id: string) => {
    setRoutine(prev => prev.filter(item => item.id !== id));
  };

  const addActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newActivity || !newTime) return;

    const newItem: RoutineItem = {
      id: Date.now().toString(),
      time: newTime,
      activity: newActivity,
      completed: false,
      category: 'foco'
    };

    setRoutine(prev => [...prev, newItem].sort((a, b) => a.time.localeCompare(b.time)));
    setNewActivity('');
    setNewTime('');
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-bold tracking-tight">Arquitetura do Dia</h2>
          <p className="text-zinc-500">Sua rotina é o seu algoritmo de sucesso.</p>
        </div>
        <div className="text-right">
          <span className="text-xs text-zinc-500 uppercase tracking-widest block mb-1">Total Hoje</span>
          <span className="text-2xl font-bold">{routine.length} Blocos</span>
        </div>
      </header>

      <form onSubmit={addActivity} className="flex flex-col md:flex-row gap-4 p-6 bg-zinc-900/40 border border-zinc-800 rounded-3xl">
        <div className="flex-1 flex gap-4">
           <input
            type="time"
            value={newTime}
            onChange={(e) => setNewTime(e.target.value)}
            className="bg-black border border-zinc-700 rounded-xl px-4 py-3 text-white focus:border-white transition-colors outline-none w-32"
          />
          <input
            type="text"
            placeholder="Ex: Leitura Profunda"
            value={newActivity}
            onChange={(e) => setNewActivity(e.target.value)}
            className="flex-1 bg-black border border-zinc-700 rounded-xl px-4 py-3 text-white focus:border-white transition-colors outline-none"
          />
        </div>
        <button type="submit" className="bg-white text-black px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-zinc-200 transition-colors">
          <Plus size={20} /> Adicionar
        </button>
      </form>

      <div className="space-y-3">
        {routine.map((item) => (
          <div 
            key={item.id} 
            className={`group flex items-center gap-6 p-5 rounded-2xl border transition-all ${
              item.completed ? 'bg-zinc-900/20 border-zinc-900' : 'bg-zinc-900/60 border-zinc-800'
            }`}
          >
            <button 
              onClick={() => toggleComplete(item.id)}
              className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                item.completed ? 'bg-white border-white text-black' : 'border-zinc-700 text-transparent'
              }`}
            >
              <Check size={16} strokeWidth={3} />
            </button>
            
            <div className="flex items-center gap-3 text-zinc-500 font-mono text-sm w-16">
              <Clock size={14} />
              {item.time}
            </div>

            <div className="flex-1">
              <p className={`font-semibold text-lg transition-all ${item.completed ? 'text-zinc-600 line-through' : 'text-white'}`}>
                {item.activity}
              </p>
              <span className={`text-[10px] uppercase tracking-widest px-2 py-0.5 rounded ${CATEGORIES[item.category].color} text-white font-bold opacity-80`}>
                {CATEGORIES[item.category].label}
              </span>
            </div>

            <button 
              onClick={() => removeActivity(item.id)}
              className="opacity-0 group-hover:opacity-100 p-2 text-zinc-600 hover:text-red-400 transition-all"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}

        {routine.length === 0 && (
          <div className="text-center py-20 border-2 border-dashed border-zinc-800 rounded-3xl">
            <p className="text-zinc-500">Sua caverna está vazia. Comece a planejar sua ascensão.</p>
          </div>
        )}
      </div>
    </div>
  );
};
