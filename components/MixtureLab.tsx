
import React, { useState } from 'react';
// Fix: Correct import from types.ts
import { Agrochemical } from '../types';
import { FlaskConical, Plus, Trash2, BrainCircuit, CheckCircle2, ShieldAlert } from 'lucide-react';
import { analyzeMixtureSafety } from '../services/geminiService';

interface MixtureLabProps {
  // Fix: Use Agrochemical instead of Chemical
  chemicals: Agrochemical[];
}

const MixtureLab: React.FC<MixtureLabProps> = ({ chemicals }) => {
  const [selectedIngredients, setSelectedIngredients] = useState<{ chemicalId: string, amount: number }[]>([]);
  const [name, setName] = useState('');
  const [purpose, setPurpose] = useState('');
  const [analysis, setAnalysis] = useState<{ isSafe: boolean, warnings: string, recommendations: string } | null>(null);
  const [loading, setLoading] = useState(false);

  const addIngredient = () => {
    setSelectedIngredients([...selectedIngredients, { chemicalId: chemicals[0].id, amount: 0 }]);
  };

  const updateIngredient = (index: number, field: 'chemicalId' | 'amount', value: any) => {
    const next = [...selectedIngredients];
    // Fix: Use specific property assignment to avoid "any not assignable to never" error on union index
    if (field === 'chemicalId') {
      next[index].chemicalId = value as string;
    } else {
      next[index].amount = typeof value === 'string' ? parseFloat(value) : value;
    }
    setSelectedIngredients(next);
  };

  const removeIngredient = (index: number) => {
    setSelectedIngredients(selectedIngredients.filter((_, i) => i !== index));
  };

  const handleSafetyCheck = async () => {
    if (selectedIngredients.length === 0) return;
    setLoading(true);
    const names = selectedIngredients.map(i => chemicals.find(c => c.id === i.chemicalId)?.name || '');
    const result = await analyzeMixtureSafety(names);
    setAnalysis(result);
    setLoading(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm h-fit">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-indigo-100 text-indigo-600 rounded-2xl">
            <FlaskConical className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">Generador de Mezcla</h2>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Nombre de la Mezcla</label>
            <input 
              type="text" 
              className="w-full px-4 py-3 bg-slate-50 text-slate-900 border-none rounded-xl focus:ring-2 focus:ring-indigo-500"
              placeholder="Ej: Control de Roya v2"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Ingredientes</label>
            <div className="space-y-3">
              {selectedIngredients.map((item, idx) => (
                <div key={idx} className="flex gap-2 items-center animate-in slide-in-from-left-2">
                  <select 
                    className="flex-1 px-4 py-3 bg-slate-50 text-slate-900 border-none rounded-xl focus:ring-2 focus:ring-indigo-500 appearance-none"
                    value={item.chemicalId}
                    onChange={(e) => updateIngredient(idx, 'chemicalId', e.target.value)}
                  >
                    {chemicals.map(c => (
                      <option key={c.id} value={c.id} className="text-slate-900">{c.name} ({c.quantity} {c.metric} disp.)</option>
                    ))}
                  </select>
                  <input 
                    type="number"
                    className="w-24 px-4 py-3 bg-slate-50 text-slate-900 border-none rounded-xl focus:ring-2 focus:ring-indigo-500"
                    placeholder="Cant."
                    value={item.amount}
                    onChange={(e) => updateIngredient(idx, 'amount', e.target.value)}
                  />
                  <button onClick={() => removeIngredient(idx)} className="p-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors">
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
              <button 
                onClick={addIngredient}
                className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-slate-400 hover:border-indigo-400 hover:text-indigo-500 transition-all flex items-center justify-center gap-2"
              >
                <Plus className="w-5 h-5" />
                <span>Añadir Compuesto</span>
              </button>
            </div>
          </div>

          <button 
            disabled={loading || selectedIngredients.length === 0}
            onClick={handleSafetyCheck}
            className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-slate-800 disabled:opacity-50 transition-all shadow-lg"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <BrainCircuit className="w-6 h-6 text-indigo-400" />
            )}
            <span>Analizar Seguridad con IA</span>
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {analysis ? (
          <div className={`p-8 rounded-3xl border-2 transition-all animate-in zoom-in-95 duration-300 ${
            analysis.isSafe ? 'bg-emerald-50 border-emerald-100' : 'bg-rose-50 border-rose-100'
          }`}>
            <div className="flex items-center gap-3 mb-4">
              {analysis.isSafe ? (
                <CheckCircle2 className="w-8 h-8 text-emerald-500" />
              ) : (
                <ShieldAlert className="w-8 h-8 text-rose-500" />
              )}
              <h3 className={`text-xl font-bold ${analysis.isSafe ? 'text-emerald-800' : 'text-rose-800'}`}>
                {analysis.isSafe ? 'Mezcla Segura' : '¡Riesgo Detectado!'}
              </h3>
            </div>
            
            <div className="space-y-4">
              <div>
                <p className="text-sm font-bold text-slate-700 uppercase mb-1">Advertencias</p>
                <p className="text-slate-600 leading-relaxed">{analysis.warnings}</p>
              </div>
              <div className="pt-4 border-t border-slate-200/50">
                <p className="text-sm font-bold text-slate-700 uppercase mb-1">Recomendaciones del Experto</p>
                <p className="text-slate-600 leading-relaxed italic">"{analysis.recommendations}"</p>
              </div>
            </div>

            {analysis.isSafe && (
              <button className="mt-8 w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-md shadow-emerald-200">
                Registrar Mezcla y Descontar Stock
              </button>
            )}
          </div>
        ) : (
          <div className="h-full border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center p-10 text-center text-slate-400 bg-slate-50">
            <FlaskConical className="w-16 h-16 mb-4 opacity-20" />
            <p className="text-lg font-medium">Configure los componentes de la mezcla para iniciar el análisis técnico.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MixtureLab;
