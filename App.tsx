
import React, { useState, useEffect } from 'react';
import { Role, User, Agrochemical, Tool, KardexEntry } from './types';
import { INITIAL_CHEMICALS, INITIAL_TOOLS, MOCK_USERS, MOCK_KARDEX } from './constants';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import InventoryView from './components/InventoryView';
import MixtureLab from './components/MixtureLab';
import EmployeeManager from './components/EmployeeManager';
import KardexView from './components/KardexView';
import Login from './components/Login';
import { Bell, Search, User as UserIcon, Settings, ChevronDown } from 'lucide-react';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [chemicals, setChemicals] = useState<Agrochemical[]>(INITIAL_CHEMICALS);
  const [tools, setTools] = useState<Tool[]>(INITIAL_TOOLS);
  const [kardexEntries, setKardexEntries] = useState<KardexEntry[]>(MOCK_KARDEX);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setActiveTab('dashboard');
  };

  useEffect(() => {
    if (currentUser?.role === Role.HARVER) {
      setActiveTab('dashboard');
    }
  }, [currentUser]);

  if (!isAuthenticated || !currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  const handleAddChemical = (chemical: Agrochemical) => {
    setChemicals([...chemicals, chemical]);
  };

  const handleEditChemical = (chemical: Agrochemical) => {
    setChemicals(chemicals.map(c => c.id === chemical.id ? chemical : c));
  };

  const handleDeleteChemical = (id: string) => {
    setChemicals(chemicals.filter(c => c.id !== id));
  };

  const handleAddTool = (tool: Tool) => {
    setTools([...tools, tool]);
  };

  const handleEditTool = (tool: Tool) => {
    setTools(tools.map(t => t.id === tool.id ? tool : t));
  };

  const handleDeleteTool = (id: string) => {
    setTools(tools.filter(t => t.id !== id));
  };

  const handleUpdateQuantity = (id: string, type: 'CHEMICAL' | 'TOOL', amount: number) => {
    if (type === 'CHEMICAL') {
      setChemicals(chemicals.map(c => c.id === id ? { ...c, quantity: c.quantity + amount } : c));
    } else {
      setTools(tools.map(t => t.id === id ? { ...t, quantity: t.quantity + amount } : t));
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard chemicals={chemicals} role={currentUser.role} />;
      case 'inventory':
        return (
          <InventoryView 
            chemicals={chemicals} 
            tools={tools} 
            onAddChemical={handleAddChemical}
            onEditChemical={handleEditChemical}
            onDeleteChemical={handleDeleteChemical}
            onAddTool={handleAddTool}
            onEditTool={handleEditTool}
            onDeleteTool={handleDeleteTool}
            onUpdateQuantity={handleUpdateQuantity}
          />
        );
      case 'kardex':
        return <KardexView entries={kardexEntries} />;
      case 'mixtures':
        return <MixtureLab chemicals={chemicals} />;
      case 'employees':
        return <EmployeeManager employees={MOCK_USERS.filter(u => u.role === Role.HARVER || u.role.includes('SUPERVISOR') || u.role === Role.KARDEX_ADMIN)} />;
      default:
        return <Dashboard chemicals={chemicals} role={currentUser.role} />;
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50">
      <Sidebar 
        role={currentUser.role} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onLogout={handleLogout} 
      />

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-20 bg-white border-b border-slate-100 px-8 flex items-center justify-between z-10">
          <div className="relative w-96 hidden md:block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Buscar registros, facturas, IDs..." 
              className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500/20 transition-all"
            />
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <button className="p-2.5 text-slate-400 hover:text-emerald-500 hover:bg-emerald-50 rounded-xl transition-all relative">
                <Bell className="w-5 h-5" />
              </button>
              <button className="p-2.5 text-slate-400 hover:text-emerald-500 hover:bg-emerald-50 rounded-xl transition-all">
                <Settings className="w-5 h-5" />
              </button>
            </div>

            <div className="h-8 w-[1px] bg-slate-100"></div>

            <div className="relative">
              <button 
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-3 pl-2 pr-1 py-1 hover:bg-slate-50 rounded-2xl transition-colors"
              >
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-bold text-slate-800 leading-none">{currentUser.name}</p>
                  <p className="text-[10px] font-medium text-slate-400 mt-1 uppercase tracking-wider">{currentUser.role.replace('_', ' ')}</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-white">
                  <UserIcon className="w-5 h-5" />
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>
              
              {showProfileMenu && (
                <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 py-2">
                  <div className="px-4 py-2 border-b border-slate-50 mb-2">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Organización</p>
                    <p className="text-xs font-bold text-slate-700">Florícola Eterna S.A.</p>
                  </div>
                  <a href="#" className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50">Mi Perfil</a>
                  <button 
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-rose-600 hover:bg-rose-50"
                  >
                    Cerrar Sesión
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
