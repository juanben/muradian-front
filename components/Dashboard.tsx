
import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
// Fix: Correct import from types.ts
import { Agrochemical, Role } from '../types';
import { Droplets, Sprout, ShieldCheck, Activity } from 'lucide-react';

interface DashboardProps {
  // Fix: Use Agrochemical instead of Chemical
  chemicals: Agrochemical[];
  role: Role;
}

const Dashboard: React.FC<DashboardProps> = ({ chemicals, role }) => {
  // Fix: Use quantity instead of stock
  const data = chemicals.map(c => ({ name: c.name, stock: c.quantity }));
  
  const stats = [
    { label: 'Productos en Stock', value: chemicals.length, icon: Droplets, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Mezclas Realizadas', value: 124, icon: ShieldCheck, color: 'text-emerald-600', bg: 'bg-emerald-100' },
    { label: 'Personal Activo', value: 32, icon: Sprout, color: 'text-amber-600', bg: 'bg-amber-100' },
    // Fix: Use quantity instead of stock
    { label: 'Alertas Críticas', value: chemicals.filter(c => c.quantity < 10).length, icon: Activity, color: 'text-rose-600', bg: 'bg-rose-100' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div className={`${stat.bg} ${stat.color} w-12 h-12 rounded-2xl flex items-center justify-center mb-4`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
            <p className="text-2xl font-bold text-slate-800 mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Niveles de Stock por Producto</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="stock" fill="#10b981" radius={[8, 8, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm flex flex-col">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Actividad Reciente</h3>
          <div className="flex-1 space-y-6">
            {[
              { text: 'Mezcla "Roya V2" completada por Roberto', time: 'hace 2h' },
              { text: 'Reabastecimiento de Cupravit (20Kg)', time: 'hace 5h' },
              { text: 'Nueva tarea asignada a Juan Empleado', time: 'hace 1d' },
              { text: 'Alerta: Stock bajo en Vertimec', time: 'hace 1d' },
            ].map((item, i) => (
              <div key={i} className="flex gap-4 group">
                <div className="relative">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 ring-4 ring-emerald-100 mt-1.5 z-10 relative"></div>
                  {i !== 3 && <div className="absolute top-4 left-[3px] w-[2px] h-full bg-slate-100 group-hover:bg-slate-200 transition-colors"></div>}
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-800">{item.text}</p>
                  <p className="text-xs text-slate-400 mt-1">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="mt-8 text-emerald-600 font-bold text-sm hover:underline flex items-center justify-center gap-2">
            Ver registro completo
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
