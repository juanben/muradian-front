
import React, { useState, useMemo } from 'react';
import { KardexEntry } from '../types';
import { INITIAL_CHEMICALS, INITIAL_TOOLS } from '../constants';
import { 
  Plus, 
  Search, 
  Calendar, 
  ChevronDown, 
  ArrowRight,
  TrendingUp,
  Calculator,
  Download,
  Package,
  Wrench
} from 'lucide-react';

interface KardexViewProps {
  entries: KardexEntry[];
}

interface CalculatedRow extends KardexEntry {
  balanceQty: number;
  balancePrice: number;
  balanceTotal: number;
}

const KardexView: React.FC<KardexViewProps> = ({ entries }) => {
  const [activeKardexType, setActiveKardexType] = useState<'TOOL' | 'CHEMICAL'>('TOOL');
  const [selectedItemId, setSelectedItemId] = useState('all');
  const [dateFrom, setDateFrom] = useState('2023-11-01');
  const [dateTo, setDateTo] = useState('2023-11-30');

  // Filtrar entradas por tipo y item seleccionado
  const filteredEntries = useMemo(() => {
    return entries.filter(entry => {
      const matchesType = entry.itemType === activeKardexType;
      const matchesItem = selectedItemId === 'all' || entry.itemId === selectedItemId;
      return matchesType && matchesItem;
    });
  }, [entries, activeKardexType, selectedItemId]);

  // Lógica de cálculo del Método Promedio Ponderado
  const calculatedData = useMemo(() => {
    let currentQty = 0;
    let currentTotal = 0;
    
    return [...filteredEntries]
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .map(entry => {
        if (entry.transaction === 'IN') {
          currentQty += entry.quantity;
          currentTotal += entry.total;
        } else {
          // En Salidas, el costo unitario es el promedio anterior
          const avgPrice = currentQty > 0 ? currentTotal / currentQty : 0;
          currentQty -= entry.quantity;
          currentTotal -= (entry.quantity * avgPrice);
        }

        const avgPrice = currentQty > 0 ? currentTotal / currentQty : 0;

        return {
          ...entry,
          balanceQty: currentQty,
          balancePrice: avgPrice,
          balanceTotal: currentTotal
        };
      });
  }, [filteredEntries]);

  // Totales para la sección de Comprobación
  const totals = useMemo(() => {
    const compras = calculatedData.filter(d => d.transaction === 'IN').reduce((acc, curr) => acc + curr.total, 0);
    const ventas = calculatedData.filter(d => d.transaction === 'OUT').reduce((acc, curr) => acc + (curr.quantity * curr.balancePrice), 0);
    const initial = 1200.00; // Mock initial inv
    return {
      initial,
      compras,
      ventas,
      final: initial + compras - ventas
    };
  }, [calculatedData]);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Selector de Libro Kardex */}
      <div className="flex justify-center mb-8">
        <div className="bg-slate-200 p-1 rounded-2xl flex gap-1">
          <button 
            onClick={() => { setActiveKardexType('TOOL'); setSelectedItemId('all'); }}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeKardexType === 'TOOL' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <Wrench className="w-4 h-4" />
            Kardex de Herramientas
          </button>
          <button 
            onClick={() => { setActiveKardexType('CHEMICAL'); setSelectedItemId('all'); }}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${activeKardexType === 'CHEMICAL' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            <Package className="w-4 h-4" />
            Kardex de Agroquímicos
          </button>
        </div>
      </div>

      {/* Header Estilo Título Imagen */}
      <div className="text-center space-y-1">
        <h1 className="text-2xl font-black text-slate-900 uppercase tracking-widest">
          {activeKardexType === 'TOOL' ? 'Kardex de Herramientas' : 'Kardex de Agroquímicos'}
        </h1>
        <p className="text-sm font-bold text-slate-500 italic">Método Promedio Ponderado</p>
        <div className="flex items-center justify-center gap-3 mt-4">
          <span className="text-sm font-bold text-slate-700">Periodo:</span>
          <div className="relative">
            <select className="appearance-none bg-slate-100 border-2 border-slate-900 rounded-lg px-8 py-1 font-bold text-sm text-slate-900 focus:ring-0">
              <option>2023</option>
              <option>2024</option>
              <option>2025</option>
            </select>
            <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-900" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2rem] shadow-xl border border-slate-200 overflow-hidden">
        {/* Barra de Filtros estilo Wireframe */}
        <div className="p-6 bg-slate-50/50 border-b border-slate-100 flex flex-wrap items-center gap-6">
          <button className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-xl font-bold text-sm shadow-md hover:bg-emerald-700 transition-all active:scale-95">
            <Plus className="w-4 h-4" />
            <span>Registrar Movimiento</span>
          </button>

          <div className="flex items-center gap-2">
            <label className="text-xs font-black uppercase text-slate-400">
              {activeKardexType === 'TOOL' ? 'Herramienta:' : 'Agroquímico:'}
            </label>
            <div className="relative">
              <select 
                value={selectedItemId}
                onChange={(e) => setSelectedItemId(e.target.value)}
                className="bg-white border-2 border-slate-900 rounded-lg px-4 py-1.5 text-sm font-bold text-slate-900 pr-10 focus:ring-0 outline-none"
              >
                <option value="all">Todos los items</option>
                {activeKardexType === 'TOOL' ? (
                  INITIAL_TOOLS.map(t => <option key={t.id} value={t.id}>{t.name}</option>)
                ) : (
                  INITIAL_CHEMICALS.map(c => <option key={c.id} value={c.id}>{c.name}</option>)
                )}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-900" />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-xs font-black uppercase text-slate-400">Desde:</label>
            <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="bg-white border-2 border-slate-900 rounded-lg px-3 py-1.5 text-sm font-bold text-slate-900 focus:ring-0 outline-none" />
          </div>

          <div className="flex items-center gap-2">
            <label className="text-xs font-black uppercase text-slate-400">Hasta:</label>
            <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="bg-white border-2 border-slate-900 rounded-lg px-3 py-1.5 text-sm font-bold text-slate-900 focus:ring-0 outline-none" />
          </div>
        </div>

        {/* Tabla Promedio Ponderado */}
        <div className="overflow-x-auto">
          <table className="w-full text-center border-collapse">
            <thead>
              {/* Nivel 1: Categorías */}
              <tr className="bg-slate-900 text-white">
                <th className="px-4 py-3 border-r border-slate-700"></th>
                <th className="px-4 py-3 border-r border-slate-700"></th>
                <th colSpan={3} className="px-4 py-3 border-r border-slate-700 uppercase text-[10px] font-black tracking-widest bg-emerald-600/20">Entrada</th>
                <th colSpan={3} className="px-4 py-3 border-r border-slate-700 uppercase text-[10px] font-black tracking-widest bg-rose-600/20">Salida</th>
                <th colSpan={3} className="px-4 py-3 uppercase text-[10px] font-black tracking-widest bg-blue-600/20">Existencias</th>
              </tr>
              {/* Nivel 2: Columnas Reales */}
              <tr className="bg-slate-50 border-b-2 border-slate-900 text-[10px] font-black text-slate-900 uppercase tracking-tighter">
                <th className="px-4 py-4 border-r-2 border-slate-900 w-28">Fecha</th>
                <th className="px-6 py-4 border-r-2 border-slate-900 text-left">Detalle</th>
                
                {/* ENTRADA */}
                <th className="px-2 py-4 border-r border-slate-300">Cant.</th>
                <th className="px-2 py-4 border-r border-slate-300">P. Unit</th>
                <th className="px-2 py-4 border-r-2 border-slate-900">Total</th>
                
                {/* SALIDA */}
                <th className="px-2 py-4 border-r border-slate-300">Cant.</th>
                <th className="px-2 py-4 border-r border-slate-300">P. Unit</th>
                <th className="px-2 py-4 border-r-2 border-slate-900">Costo Venta</th>
                
                {/* EXISTENCIAS */}
                <th className="px-2 py-4 border-r border-slate-300">Cant.</th>
                <th className="px-2 py-4 border-r border-slate-300">Precio</th>
                <th className="px-2 py-4">Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {calculatedData.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-4 border-r-2 border-slate-900 text-[11px] font-bold text-slate-500">
                    {new Date(row.date).toLocaleDateString('es-EC')}
                  </td>
                  <td className="px-6 py-4 border-r-2 border-slate-900 text-left">
                    <p className="text-sm font-black text-slate-900">{row.detail}</p>
                    <p className="text-[9px] text-slate-400 font-bold uppercase">{row.itemId}</p>
                  </td>

                  {/* ENTRADA VALUES */}
                  <td className={`px-2 py-4 border-r border-slate-100 font-bold ${row.transaction === 'IN' ? 'text-emerald-600' : 'text-slate-200'}`}>
                    {row.transaction === 'IN' ? row.quantity : '-'}
                  </td>
                  <td className={`px-2 py-4 border-r border-slate-100 font-medium ${row.transaction === 'IN' ? 'text-slate-600' : 'text-slate-200'}`}>
                    {row.transaction === 'IN' ? `$${row.unitPrice.toFixed(2)}` : '-'}
                  </td>
                  <td className={`px-2 py-4 border-r-2 border-slate-900 font-black ${row.transaction === 'IN' ? 'text-slate-900' : 'text-slate-200'}`}>
                    {row.transaction === 'IN' ? `$${row.total.toFixed(2)}` : '-'}
                  </td>

                  {/* SALIDA VALUES */}
                  <td className={`px-2 py-4 border-r border-slate-100 font-bold ${row.transaction === 'OUT' ? 'text-rose-600' : 'text-slate-200'}`}>
                    {row.transaction === 'OUT' ? row.quantity : '-'}
                  </td>
                  <td className={`px-2 py-4 border-r border-slate-100 font-medium ${row.transaction === 'OUT' ? 'text-slate-600' : 'text-slate-200'}`}>
                    {row.transaction === 'OUT' ? `$${row.balancePrice.toFixed(2)}` : '-'}
                  </td>
                  <td className={`px-2 py-4 border-r-2 border-slate-900 font-black ${row.transaction === 'OUT' ? 'text-slate-900' : 'text-slate-200'}`}>
                    {row.transaction === 'OUT' ? `$${(row.quantity * row.balancePrice).toFixed(2)}` : '-'}
                  </td>

                  {/* EXISTENCIAS VALUES */}
                  <td className="px-2 py-4 border-r border-slate-100 font-black text-blue-700 bg-blue-50/30">
                    {row.balanceQty}
                  </td>
                  <td className="px-2 py-4 border-r border-slate-100 font-bold text-slate-600 bg-blue-50/30">
                    ${row.balancePrice.toFixed(2)}
                  </td>
                  <td className="px-2 py-4 font-black text-slate-900 bg-blue-50/30">
                    ${row.balanceTotal.toFixed(2)}
                  </td>
                </tr>
              ))}
              {/* Filas vacías para estética */}
              {[...Array(3)].map((_, i) => (
                <tr key={`empty-${i}`} className="h-12">
                  <td className="border-r-2 border-slate-900"></td>
                  <td className="border-r-2 border-slate-900"></td>
                  <td className="border-r border-slate-100"></td>
                  <td className="border-r border-slate-100"></td>
                  <td className="border-r-2 border-slate-900"></td>
                  <td className="border-r border-slate-100"></td>
                  <td className="border-r border-slate-100"></td>
                  <td className="border-r-2 border-slate-900"></td>
                  <td className="border-r border-slate-100"></td>
                  <td className="border-r border-slate-100"></td>
                  <td></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer Comprobación estilo Wireframe */}
        <div className="p-8 bg-slate-100 border-t-2 border-slate-900 flex flex-col md:flex-row justify-between items-start gap-8">
          <div className="space-y-4 w-full max-w-sm">
            <h4 className="text-sm font-black text-slate-900 uppercase flex items-center gap-2">
              <Calculator className="w-4 h-4 text-blue-600" />
              Comprobación Contable:
            </h4>
            <div className="space-y-2 border-l-4 border-slate-900 pl-4">
              <div className="flex justify-between text-sm font-bold text-slate-500">
                <span>Inv. Inicial</span>
                <span className="text-slate-900">${totals.initial.toLocaleString('es-EC', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-emerald-600">
                <span>Compras (+)</span>
                <span>${totals.compras.toLocaleString('es-EC', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-rose-600">
                <span>Ventas (-)</span>
                <span>${totals.ventas.toLocaleString('es-EC', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="pt-2 border-t-2 border-slate-900 flex justify-between text-lg font-black text-slate-900">
                <span>Total Existencias</span>
                <span>${totals.final.toLocaleString('es-EC', { minimumFractionDigits: 2 })}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3">
             <button className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg active:scale-95">
                <Download className="w-5 h-5" />
                <span>Exportar Reporte Ponderado</span>
             </button>
             <p className="text-[10px] text-slate-400 font-bold uppercase text-center italic">Documento generado bajo NIIF</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KardexView;
