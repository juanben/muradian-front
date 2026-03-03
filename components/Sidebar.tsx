
import React from 'react';
import { Role } from '../types';
import { 
  LayoutDashboard, 
  FlaskConical, 
  Users, 
  Archive, 
  BookOpen, 
  LogOut,
  Flower2
} from 'lucide-react';

interface SidebarProps {
  role: Role;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ role, activeTab, setActiveTab, onLogout }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: [Role.ADMIN, Role.KARDEX_ADMIN, Role.FIELD_SUPERVISOR] },
    { id: 'inventory', label: 'Inventario / Activos', icon: Archive, roles: [Role.ADMIN, Role.KARDEX_ADMIN] },
    { id: 'kardex', label: 'Libro Kardex', icon: BookOpen, roles: [Role.ADMIN, Role.KARDEX_ADMIN] },
    { id: 'mixtures', label: 'Laboratorio Mezclas', icon: FlaskConical, roles: [Role.ADMIN, Role.KARDEX_ADMIN] },
    { id: 'employees', label: 'Personal (Harvers)', icon: Users, roles: [Role.ADMIN, Role.FIELD_SUPERVISOR] },
  ];

  return (
    <div className="w-64 h-full bg-slate-900 text-white flex flex-col p-4">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="p-2 bg-emerald-500 rounded-lg">
          <Flower2 className="w-6 h-6 text-white" />
        </div>
        <h1 className="text-xl font-bold tracking-tight">FloriGest <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded ml-1 font-normal opacity-50">v2.0</span></h1>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.filter(item => item.roles.includes(role)).map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === item.id 
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/20' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <button
        onClick={onLogout}
        className="mt-auto flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-red-400 hover:bg-red-400/10 rounded-xl transition-all"
      >
        <LogOut className="w-5 h-5" />
        <span className="font-medium">Cerrar Sesión</span>
      </button>
    </div>
  );
};

export default Sidebar;
