
import React, { useState } from 'react';
import { User } from '../types';
import { ShieldCheck, ArrowRight, Mail, Lock, User as UserIcon } from 'lucide-react';

interface AuthProps {
  onLogin: (user: User) => void;
}

export const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock Auth Logic
    if (isLogin) {
      const users = JSON.parse(localStorage.getItem('arben_users') || '[]');
      const user = users.find((u: any) => u.email === email && u.password === password);
      
      if (user) {
        onLogin({ email: user.email, name: user.name });
      } else {
        alert('Credenciais inválidas. (Tente registrar primeiro)');
      }
    } else {
      const users = JSON.parse(localStorage.getItem('arben_users') || '[]');
      if (users.find((u: any) => u.email === email)) {
        alert('Este email já está em uso.');
        return;
      }
      
      const newUser = { email, password, name };
      users.push(newUser);
      localStorage.setItem('arben_users', JSON.stringify(users));
      onLogin({ email: newUser.email, name: newUser.name });
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6">
      <div className="w-full max-w-md space-y-8 animate-in fade-in zoom-in duration-500">
        <div className="text-center space-y-6">
          <div className="relative mx-auto w-20 h-20 bg-white rounded-[1.8rem] flex items-center justify-center transform transition-transform hover:rotate-6 duration-500 shadow-2xl shadow-white/5">
            <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
              <path d="M16 2L4 30H9L16 14L23 30H28L16 2Z" fill="black"/>
              <path d="M12 22H20V24H12V22Z" fill="white"/>
            </svg>
            <div className="absolute -inset-2 bg-white/5 blur-2xl rounded-full -z-10"></div>
          </div>
          <div className="space-y-1">
            <h1 className="text-4xl font-black tracking-tighter uppercase italic">Arben Evolution</h1>
            <p className="text-zinc-500 text-xs font-bold uppercase tracking-[0.3em]">Protocolo de Performance</p>
          </div>
        </div>

        <div className="bg-zinc-900/50 border border-zinc-800 p-8 rounded-3xl backdrop-blur-sm shadow-2xl">
          <div className="flex gap-4 mb-8 p-1 bg-black rounded-xl border border-zinc-800">
            <button 
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${isLogin ? 'bg-zinc-800 text-white' : 'text-zinc-500'}`}
            >
              Login
            </button>
            <button 
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${!isLogin ? 'bg-zinc-800 text-white' : 'text-zinc-500'}`}
            >
              Cadastro
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase ml-1">Nome</label>
                <div className="relative">
                  <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={18} />
                  <input 
                    type="text" 
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-black border border-zinc-800 rounded-xl py-3 pl-12 pr-4 text-white focus:border-zinc-500 outline-none transition-all"
                    placeholder="Seu nome"
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-500 uppercase ml-1">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={18} />
                <input 
                  type="email" 
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-black border border-zinc-800 rounded-xl py-3 pl-12 pr-4 text-white focus:border-zinc-500 outline-none transition-all"
                  placeholder="operador@arben.com"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-zinc-500 uppercase ml-1">Senha</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-600" size={18} />
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-black border border-zinc-800 rounded-xl py-3 pl-12 pr-4 text-white focus:border-zinc-500 outline-none transition-all"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-white text-black font-black text-sm uppercase tracking-widest rounded-xl hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 mt-4"
            >
              {isLogin ? 'Entrar no Sistema' : 'Criar Conta'} <ArrowRight size={18} />
            </button>
          </form>
        </div>

        <p className="text-center text-zinc-600 text-[10px] font-bold uppercase tracking-widest leading-relaxed">
          Ao entrar, você concorda em manter o silêncio absoluto,<br/>o foco incondicional e a disciplina total.
        </p>
      </div>
    </div>
  );
};
