
import React from 'react';
import { User, Role } from '../types';
import { UserPlus, MoreVertical, Calendar, Mail, Shield } from 'lucide-react';

interface EmployeeManagerProps {
  employees: User[];
}

const EmployeeManager: React.FC<EmployeeManagerProps> = ({ employees }) => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Personal Operativo</h2>
          <p className="text-slate-500">Gestión de roles y asignaciones de campo</p>
        </div>
        <button className="flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-xl hover:bg-slate-800 transition-all shadow-sm">
          <UserPlus className="w-5 h-5" />
          <span>Contratar Personal</span>
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-100">
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Empleado</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Rol / Especialidad</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Estado</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {employees.map((emp) => (
              <tr key={emp.id} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-500 uppercase">
                      {emp.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-slate-800">{emp.name}</p>
                      <div className="flex items-center gap-1 text-slate-400 text-sm">
                        <Mail className="w-3 h-3" />
                        <span>{emp.email}</span>
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <Shield className={`w-4 h-4 ${
                      emp.role === Role.ADMIN ? 'text-indigo-500' : 
                      emp.role.includes('SUPERVISOR') ? 'text-emerald-500' : 
                      'text-slate-400'
                    }`} />
                    <span className="text-sm font-medium text-slate-600">{emp.role.replace('_', ' ')}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                    Activo
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 transition-opacity">
                    <button className="p-2 hover:bg-white border border-transparent hover:border-slate-200 rounded-lg transition-all text-slate-700">
                      <Calendar className="w-4 h-4" />
                    </button>
                    <button className="p-2 hover:bg-white border border-transparent hover:border-slate-200 rounded-lg transition-all text-slate-700">
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeeManager;
