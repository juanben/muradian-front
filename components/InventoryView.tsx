
import React, { useState } from 'react';
import { Agrochemical, Tool } from '../types';
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  Filter,
  Package,
  Wrench,
  Info,
  ChevronRight
} from 'lucide-react';

interface InventoryViewProps {
  chemicals: Agrochemical[];
  tools: Tool[];
  onAddChemical: (chemical: Agrochemical) => void;
  onEditChemical: (chemical: Agrochemical) => void;
  onDeleteChemical: (id: string) => void;
  onAddTool: (tool: Tool) => void;
  onEditTool: (tool: Tool) => void;
  onDeleteTool: (id: string) => void;
  onUpdateQuantity: (id: string, type: 'CHEMICAL' | 'TOOL', amount: number) => void;
}

const InventoryView: React.FC<InventoryViewProps> = ({ 
  chemicals, 
  tools,
  onAddChemical,
  onEditChemical,
  onDeleteChemical,
  onAddTool,
  onEditTool,
  onDeleteTool,
  onUpdateQuantity
}) => {
  const [activeCategory, setActiveCategory] = useState<'CHEMICAL' | 'TOOL'>('CHEMICAL');
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<Agrochemical | Tool | null>(null);
  const [increaseAmounts, setIncreaseAmounts] = useState<{ [key: string]: number }>({});

  // Form state
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    description: '',
    cost: 0,
    metric: 'Kg',
    quantity: 0,
    needValidation: false,
  });

  const filteredItems: (Agrochemical | Tool)[] = (activeCategory === 'CHEMICAL' ? chemicals : tools).filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenModal = (item?: Agrochemical | Tool) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        code: item.code,
        name: item.name,
        description: 'description' in item ? item.description : '',
        cost: item.cost,
        metric: 'metric' in item ? (item as Agrochemical).metric : 'Unidades',
        quantity: item.quantity,
        needValidation: item.needValidation,
      });
    } else {
      setEditingItem(null);
      setFormData({
        code: '',
        name: '',
        description: '',
        cost: 0,
        metric: activeCategory === 'CHEMICAL' ? 'Kg' : 'Unidades',
        quantity: 0,
        needValidation: false,
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeCategory === 'CHEMICAL') {
      const chemical: Agrochemical = {
        id: editingItem?.id || Math.random().toString(36).substr(2, 9),
        code: formData.code,
        name: formData.name,
        description: formData.description,
        cost: formData.cost,
        metric: formData.metric,
        quantity: formData.quantity,
        expDate: new Date().toISOString().split('T')[0],
        needValidation: formData.needValidation,
        isOnKardex: true,
      };
      if (editingItem) onEditChemical(chemical);
      else onAddChemical(chemical);
    } else {
      const tool: Tool = {
        id: editingItem?.id || Math.random().toString(36).substr(2, 9),
        code: formData.code,
        name: formData.name,
        description: formData.description,
        cost: formData.cost,
        quantity: formData.quantity,
        needValidation: formData.needValidation,
        isOnKardex: true,
      };
      if (editingItem) onEditTool(tool);
      else onAddTool(tool);
    }
    setIsModalOpen(false);
  };

  const handleIncreaseAmountChange = (id: string, value: string) => {
    const amount = parseInt(value) || 0;
    setIncreaseAmounts(prev => ({ ...prev, [id]: amount }));
  };

  const handleQuickIncrease = (id: string) => {
    const amount = increaseAmounts[id] || 0;
    if (amount > 0) {
      onUpdateQuantity(id, activeCategory, amount);
      setIncreaseAmounts(prev => ({ ...prev, [id]: 0 }));
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Inventario de Activos</h1>
          <p className="text-slate-500 mt-1">Gestión centralizada de insumos y herramientas físicas</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 active:scale-95"
        >
          <Plus className="w-5 h-5" />
          <span>Nuevo Registro</span>
        </button>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 overflow-hidden">
        {/* Barra de Búsqueda y Filtros estilo Referencia */}
        <div className="p-6 border-b border-slate-50 flex flex-col lg:flex-row gap-4 items-center">
          <div className="flex bg-slate-100 p-1 rounded-2xl w-full lg:w-auto">
            <button 
              onClick={() => setActiveCategory('CHEMICAL')}
              className={`flex-1 lg:flex-none px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeCategory === 'CHEMICAL' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
            >
              Agroquímicos
            </button>
            <button 
              onClick={() => setActiveCategory('TOOL')}
              className={`flex-1 lg:flex-none px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeCategory === 'TOOL' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
            >
              Herramientas
            </button>
          </div>

          <div className="flex-1 relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 w-5 h-5" />
            <input 
              type="text" 
              placeholder="Filtrar por detalle o ID..." 
              className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-emerald-500/20 transition-all placeholder:text-slate-300"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <button className="p-3.5 bg-slate-50 text-slate-600 rounded-2xl hover:text-emerald-600 hover:bg-emerald-50 transition-all">
            <Filter className="w-5 h-5" />
          </button>
        </div>

        {/* Tabla Refinada estilo Figma */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.1em]">
                <th className="px-8 py-5">Identificador</th>
                <th className="px-8 py-5">Detalle / Ítem</th>
                <th className="px-8 py-5 text-center">Cant. Disponible</th>
                <th className="px-8 py-5 text-center w-48">Aumentar Stock</th>
                <th className="px-8 py-5 text-right">Costo Unit.</th>
                <th className="px-8 py-5 text-center">Estado</th>
                <th className="px-8 py-5 text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredItems.length > 0 ? (
                filteredItems.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${activeCategory === 'CHEMICAL' ? 'bg-blue-50 text-blue-500' : 'bg-amber-50 text-amber-500'}`}>
                          {activeCategory === 'CHEMICAL' ? <Package className="w-5 h-5" /> : <Wrench className="w-5 h-5" />}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-800">{item.code}</p>
                          <p className="text-[10px] text-slate-400 uppercase font-medium">Lote: 2024-XP</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <p className="text-sm font-extrabold text-slate-900">{item.name}</p>
                      <p className="text-xs text-slate-400 line-clamp-1">{'description' in item ? item.description : 'Material de producción'}</p>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <p className="text-base font-black text-slate-800">{item.quantity}</p>
                      <p className="text-[10px] text-slate-400 uppercase font-bold">{'metric' in item ? (item as Agrochemical).metric : 'Unidades'}</p>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2 justify-center">
                        <input 
                          type="number" 
                          min="0"
                          placeholder="0"
                          className="w-16 px-2 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-bold text-center focus:ring-2 focus:ring-emerald-500/20 transition-all"
                          value={increaseAmounts[item.id] || ''}
                          onChange={(e) => handleIncreaseAmountChange(item.id, e.target.value)}
                        />
                        <button 
                          onClick={() => handleQuickIncrease(item.id)}
                          className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 transition-all active:scale-90"
                          title="Aumentar stock"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <p className="text-sm font-bold text-slate-500">${item.cost.toFixed(2)}</p>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <div className="flex flex-col items-center gap-1.5">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                          item.needValidation ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'
                        }`}>
                          {item.needValidation ? 'Validación Req.' : 'Verificado'}
                        </span>
                        {item.isOnKardex && (
                          <span className="text-[9px] font-bold text-slate-300 uppercase">En Libro Kardex</span>
                        )}
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end gap-2 transition-opacity">
                        <button 
                          onClick={() => handleOpenModal(item)}
                          className="p-2 text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => activeCategory === 'CHEMICAL' ? onDeleteChemical(item.id) : onDeleteTool(item.id)}
                          className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-slate-500 hover:text-slate-600 rounded-xl transition-all">
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-8 py-20 text-center">
                    <div className="flex flex-col items-center text-slate-300">
                      <Search className="w-12 h-12 mb-4 opacity-20" />
                      <p className="text-lg font-medium">No se encontraron resultados</p>
                      <p className="text-sm">Intenta con otros términos o cambia de categoría</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer Info */}
        <div className="bg-slate-50 px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-[11px] font-bold text-slate-500 uppercase">
            <Info className="w-4 h-4" />
            <span>Mostrando {filteredItems.length} registros encontrados</span>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-slate-600 disabled:opacity-30" disabled>Anterior</button>
            <button className="px-4 py-2 text-xs font-bold text-emerald-600 hover:text-emerald-700">Siguiente</button>
          </div>
        </div>
      </div>

      {/* Modal for Create/Edit */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black text-slate-900">
                  {editingItem ? 'Editar Registro' : 'Nuevo Registro'}
                </h2>
                <p className="text-slate-500 text-sm">
                  {activeCategory === 'CHEMICAL' ? 'Insumo Agroquímico' : 'Herramienta de Trabajo'}
                </p>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-slate-600 hover:text-slate-800 hover:bg-slate-50 rounded-xl transition-all"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Código / ID</label>
                  <input 
                    required
                    type="text" 
                    className="w-full px-4 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-emerald-500/20 transition-all"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Nombre del Ítem</label>
                  <input 
                    required
                    type="text" 
                    className="w-full px-4 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-emerald-500/20 transition-all"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Detalle / Descripción</label>
                <textarea 
                  className="w-full px-4 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-emerald-500/20 transition-all min-h-[100px]"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Costo Unitario ($)</label>
                  <input 
                    required
                    type="number" 
                    step="0.01"
                    className="w-full px-4 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-emerald-500/20 transition-all"
                    value={formData.cost}
                    onChange={(e) => setFormData({ ...formData, cost: parseFloat(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">
                    {activeCategory === 'CHEMICAL' ? 'Unidad de Medida' : 'Cantidad Inicial'}
                  </label>
                  {activeCategory === 'CHEMICAL' ? (
                    <input 
                      required
                      type="text" 
                      placeholder="Kg, L, etc."
                      className="w-full px-4 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-emerald-500/20 transition-all"
                      value={formData.metric}
                      onChange={(e) => setFormData({ ...formData, metric: e.target.value })}
                    />
                  ) : (
                    <input 
                      required
                      type="number" 
                      className="w-full px-4 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-emerald-500/20 transition-all"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) })}
                    />
                  )}
                </div>
              </div>

              {activeCategory === 'CHEMICAL' && (
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Cantidad Inicial</label>
                  <input 
                    required
                    type="number" 
                    className="w-full px-4 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-emerald-500/20 transition-all"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: parseInt(e.target.value) })}
                  />
                </div>
              )}

              <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-2xl">
                <input 
                  type="checkbox" 
                  id="validation"
                  className="w-5 h-5 rounded-lg border-slate-200 text-emerald-600 focus:ring-emerald-500/20"
                  checked={formData.needValidation}
                  onChange={(e) => setFormData({ ...formData, needValidation: e.target.checked })}
                />
                <label htmlFor="validation" className="text-sm font-bold text-slate-700">Requiere validación de supervisor</label>
              </div>

              <div className="flex gap-4 pt-4">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-6 py-4 bg-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-200 transition-all"
                >
                  Cancelar
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-6 py-4 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200"
                >
                  {editingItem ? 'Guardar Cambios' : 'Crear Registro'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default InventoryView;
