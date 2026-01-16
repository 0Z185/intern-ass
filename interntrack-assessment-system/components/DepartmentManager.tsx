
import React, { useState } from 'react';
import { Department } from '../types';

interface DepartmentManagerProps {
  departments: Department[];
  onUpdateDepartments: (depts: Department[]) => void;
}

export const DepartmentManager: React.FC<DepartmentManagerProps> = ({ departments, onUpdateDepartments }) => {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    onUpdateDepartments([...departments, { id: `d-${Date.now()}`, name: name.trim() }]);
    setName('');
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Audit Warning: Deleting this unit may disrupt organizational mapping. Proceed?')) {
      onUpdateDepartments(departments.filter(d => d.id !== id));
    }
  };

  return (
    <div className="space-y-16 animate-in fade-in duration-700">
      <header className="flex items-end justify-between">
        <div>
          <h2 className="text-[32px] font-bold text-[#112b57] tracking-[-0.04em]">Business Units</h2>
          <p className="text-[#112b57]/60 text-sm mt-3 font-medium">Define the core functional nodes of the organizational hierarchy.</p>
        </div>
        {!showForm && (
          <button 
            onClick={() => setShowForm(true)}
            className="bg-[#112b57] text-white h-11 px-6 rounded-lg font-bold text-[13px] hover:bg-[#112b57]/90 transition-all active:scale-[0.98]"
          >
            Register Unit
          </button>
        )}
      </header>

      {showForm && (
        <div className="bg-white p-12 rounded-[24px] border border-[#112b57]/10 shadow-2xl animate-in zoom-in-95 duration-200">
          <form onSubmit={handleSubmit} className="space-y-10">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-[#112b57]/40 uppercase tracking-widest ml-1">Official Designation</label>
              <input 
                required
                className="w-full h-12 bg-transparent border-b-2 border-[#112b57]/10 rounded-none outline-none focus:border-[#ef7f1a] transition-all font-bold text-xl text-[#112b57] placeholder:text-[#112b57]/10"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="e.g. Engineering Operations"
              />
            </div>
            <div className="flex space-x-3">
              <button type="submit" className="flex-1 bg-[#ef7f1a] text-white h-12 rounded-xl font-bold text-[13px] active:scale-[0.98] transition-all">
                Execute Registration
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="px-10 h-12 bg-[#b6a59b]/10 text-[#112b57]/60 rounded-xl font-bold text-[13px] hover:bg-[#b6a59b]/20 transition-all">
                Dismiss
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {departments.map(dept => (
          <div key={dept.id} className="bg-white p-8 rounded-[24px] border border-[#112b57]/10 shadow-sm flex flex-col justify-between group hover:border-[#112b57] transition-all duration-300">
            <div>
              <div className="flex justify-between items-start mb-4">
                <span className="text-[10px] font-bold text-[#112b57]/30 uppercase tracking-[0.2em]">Unit Node</span>
                <button 
                  onClick={() => handleDelete(dept.id)}
                  className="opacity-0 group-hover:opacity-100 text-[#112b57]/20 hover:text-red-600 transition-all"
                >
                  <svg className="size-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
              </div>
              <h3 className="text-lg font-bold text-[#112b57] tracking-tight">{dept.name}</h3>
            </div>
            <div className="mt-8 pt-6 border-t border-[#112b57]/5 flex items-center justify-between">
               <span className="text-[9px] font-bold text-[#112b57]/20 uppercase tracking-widest">{dept.id}</span>
               <span className="size-1.5 bg-[#ef7f1a] rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
