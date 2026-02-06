
import React, { useState } from 'react';
import { Lock, User, ArrowRight } from 'lucide-react';

interface AdminLoginProps {
  onLoginSuccess: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'corpauto2024') {
      onLoginSuccess();
    } else {
      setError('Invalid credentials. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brandDark px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <h1 className="font-body font-semibold text-4xl mb-2">
            <span className="text-brandCyan">Corp</span>
            <span className="text-white">Auto</span>
          </h1>
          <p className="text-zinc-500 uppercase tracking-widest text-xs">Admin Portal Login</p>
        </div>

        <form onSubmit={handleLogin} className="bg-white p-8 md:p-10 shadow-2xl space-y-6">
          {error && (
            <div className="bg-red-50 text-red-600 text-xs p-3 font-bold uppercase tracking-wider text-center border-l-4 border-red-500">
              {error}
            </div>
          )}

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Username</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-300" size={18} />
              <input 
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-200 py-4 pl-10 pr-4 focus:outline-none focus:border-brandCyan transition-colors text-brandDark"
                placeholder="Username"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-300" size={18} />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-zinc-50 border border-zinc-200 py-4 pl-10 pr-4 focus:outline-none focus:border-brandCyan transition-colors text-brandDark"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-brandDark text-white py-4 font-bold uppercase tracking-[0.2em] text-xs flex items-center justify-center space-x-3 hover:bg-brandCyan transition-colors shadow-xl active:scale-95"
          >
            <span>Enter Dashboard</span>
            <ArrowRight size={16} />
          </button>
        </form>

        <p className="mt-8 text-center">
          <a href="#/" className="text-zinc-500 text-[10px] uppercase tracking-widest hover:text-brandCyan transition-colors">Return to Site</a>
        </p>
      </div>
    </div>
  );
};
