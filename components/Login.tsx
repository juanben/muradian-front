
import React, { useState } from 'react';
import { Flower2, Mail, Lock, ArrowRight, ShieldCheck } from 'lucide-react';
import { User, Role } from '../types';
import { MOCK_USERS } from '../constants';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulación de autenticación
    setTimeout(() => {
      const user = MOCK_USERS.find(u => u.email === email) || MOCK_USERS[0];
      onLogin(user);
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen w-full bg-slate-50 flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-slate-900 z-0 rounded-b-[40px]"></div>
      
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 bg-white rounded-[40px] shadow-2xl overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-700">
        
        {/* Left Side: Branding */}
        <div className="hidden lg:flex flex-col justify-between p-12 bg-emerald-600 text-white relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-white/20 backdrop-blur-md rounded-2xl">
                <Flower2 className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-3xl font-bold tracking-tight">FloriGest</h1>
            </div>
            
            <h2 className="text-4xl font-bold leading-tight mb-6">
              Gestión inteligente para tu producción floral.
            </h2>
            <p className="text-emerald-100 text-lg leading-relaxed">
              Control de inventario, gestión de mezclas agroquímicas y monitoreo de personal en tiempo real.
            </p>
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur-md rounded-3xl border border-white/20">
              <div className="w-12 h-12 rounded-full bg-emerald-500 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm font-bold">Certificación ISO 9001</p>
                <p className="text-xs text-emerald-200">Seguridad y calidad en cada proceso.</p>
              </div>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-emerald-500 rounded-full blur-3xl opacity-50"></div>
          <div className="absolute top-20 -left-20 w-60 h-60 bg-emerald-400 rounded-full blur-3xl opacity-30"></div>
        </div>

        {/* Right Side: Form */}
        <div className="p-8 lg:p-16 flex flex-col justify-center">
          <div className="mb-10 text-center lg:text-left">
            <h3 className="text-3xl font-extrabold text-slate-800 mb-2">Bienvenido</h3>
            <p className="text-slate-500">Ingresa tus credenciales para acceder al sistema</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Correo Electrónico</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input 
                  type="email" 
                  required
                  placeholder="nombre@floricola.com"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-sm font-bold text-slate-700">Contraseña</label>
                <a href="#" className="text-xs text-emerald-600 font-bold hover:underline">¿Olvidaste tu contraseña?</a>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-slate-800 transition-all shadow-lg shadow-slate-200 disabled:opacity-70"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>Iniciar Sesión</span>
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          {/* Quick Access for Demo */}
          <div className="mt-12 pt-8 border-t border-slate-100">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center mb-6">Acceso rápido para demostración</p>
            <div className="grid grid-cols-2 gap-3">
              {MOCK_USERS.map((user) => (
                <button
                  key={user.id}
                  onClick={() => onLogin(user)}
                  className="flex flex-col items-start p-3 bg-slate-50 hover:bg-emerald-50 border border-transparent hover:border-emerald-100 rounded-2xl transition-all group"
                >
                  <span className="text-[10px] font-bold text-emerald-600 uppercase mb-1">{user.role.replace('_', ' ')}</span>
                  <span className="text-xs font-bold text-slate-700 group-hover:text-emerald-700">{user.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
