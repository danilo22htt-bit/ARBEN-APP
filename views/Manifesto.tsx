
import React from 'react';
import { ArrowRight, Target, Clock, Zap, ShieldCheck } from 'lucide-react';

export const Manifesto: React.FC = () => {
  const principles = [
    {
      icon: <Target className="text-white" size={24} />,
      title: "3 Objetivos, Nada Mais",
      desc: "O Modo Caverna não é sobre multitarefa. Você escolhe três metas reais. Se tentar focar em tudo, não focará em nada."
    },
    {
      icon: <Clock className="text-white" size={24} />,
      title: "Ciclos Fechados",
      desc: "Você define um prazo de 30, 60 ou 90 dias. É um compromisso com data de início e fim. Disciplina com prazo é progresso."
    },
    {
      icon: <Zap className="text-white" size={24} />,
      title: "Execução Sobre Ruído",
      desc: "Tudo o que não contribui para seus 3 objetivos é ruído. Durante a Caverna, você ignora o que é secundário para focar no que é vital."
    }
  ];

  return (
    <div className="space-y-12 animate-in slide-in-from-bottom-4 duration-700">
      <header className="max-w-2xl">
        <div className="flex items-center gap-2 text-zinc-500 mb-4">
          <ShieldCheck size={18} />
          <span className="text-xs font-bold uppercase tracking-[0.2em]">Protocolo Estratégico</span>
        </div>
        <h2 className="text-5xl font-black mb-6 tracking-tighter uppercase">O que é o <br/><span className="text-zinc-500 text-outline">Modo Caverna?</span></h2>
        <p className="text-zinc-400 text-xl leading-relaxed font-medium">
          É um sistema de isolamento produtivo. O objetivo é simples: desaparecer da superfície para construir algo que realmente importa, sem distrações.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {principles.map((p, idx) => (
          <div key={idx} className="p-8 bg-zinc-900/40 border border-zinc-800 rounded-3xl hover:border-zinc-500 transition-all duration-300">
            <div className="w-12 h-12 bg-zinc-800 rounded-2xl flex items-center justify-center mb-6 border border-zinc-700">
              {p.icon}
            </div>
            <h4 className="text-xl font-bold mb-3 tracking-tight">{p.title}</h4>
            <p className="text-zinc-500 text-sm leading-relaxed font-medium">{p.desc}</p>
          </div>
        ))}
      </div>

      <section className="bg-white text-black p-12 rounded-3xl relative overflow-hidden group">
        <div className="relative z-10">
          <h3 className="text-sm font-black uppercase tracking-[0.3em] mb-4 opacity-50">A Regra de Ouro</h3>
          <p className="text-3xl font-bold mb-10 leading-tight max-w-xl">
            "Se não serve para um dos seus 3 pilares, então deve ser eliminado."
          </p>
          <button className="flex items-center gap-4 font-black uppercase tracking-widest text-sm hover:gap-6 transition-all duration-300">
            Entendido. Iniciar Protocolo <ArrowRight size={20} />
          </button>
        </div>
        <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-zinc-200 rounded-full blur-3xl opacity-50 group-hover:bg-zinc-300 transition-colors"></div>
      </section>

      <footer className="text-center pt-8 border-t border-zinc-900">
        <p className="text-zinc-600 text-xs font-bold uppercase tracking-widest">Arben Evolution • Cave Mode System v2.0</p>
      </footer>
    </div>
  );
};
