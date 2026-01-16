
import React, { useState } from 'react';
import { User, UserRole, Track, Department, AccessLevel } from '../types';

interface UserManagerProps {
  users: User[];
  tracks: Track[];
  departments: Department[];
  onUpdateUser: (user: User) => void;
  onDeleteUser: (id: string) => void;
  onCreateUser: (user: Omit<User, 'id' | 'registrationDate'>) => void;
}

export const UserManager: React.FC<UserManagerProps> = ({ users, tracks, departments, onUpdateUser, onDeleteUser, onCreateUser }) => {
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [newData, setNewData] = useState<Omit<User, 'id' | 'registrationDate' | 'status'>>({
    name: '',
    email: '',
    role: 'INTERN',
    departmentId: '',
    trackId: '',
    supervisorName: '',
    accessLevel: 'Intern'
  });

  // State for the assignment modal to prevent partial updates
  const [draftUser, setDraftUser] = useState<User | null>(null);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    onCreateUser({ ...newData, status: 'APPROVED' });
    setNewData({ name: '', email: '', role: 'INTERN', departmentId: '', trackId: '', supervisorName: '', accessLevel: 'Intern' });
    setIsCreating(false);
  };

  const handleRoleChange = (role: UserRole) => {
    let level: AccessLevel = 'Intern';
    if (role === 'SUPERVISOR') level = 'Supervisor';
    if (role === 'HR') level = 'HR Officer';
    setNewData({ ...newData, role, accessLevel: level });
  };

  const handleSaveAssignment = () => {
    if (draftUser) {
      onUpdateUser(draftUser);
      setDraftUser(null);
    }
  };

  const supervisors = users.filter(u => u.role === 'SUPERVISOR' && u.status === 'APPROVED');

  return (
    <div className="space-y-12">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-[32px] font-bold text-[#112b57] tracking-tight">Directory</h2>
          <p className="text-[#112b57]/60 text-sm mt-2 font-medium">Comprehensive audit log of all validated program entities.</p>
        </div>
        <button 
          onClick={() => setIsCreating(true)}
          className="bg-[#ef7f1a] text-white h-11 px-6 rounded-lg font-bold text-[13px] hover:brightness-110 transition-all active:scale-[0.98] shadow-md shadow-[#ef7f1a]/20"
        >
          Provision Identity
        </button>
      </header>

      <div className="overflow-hidden border border-[#112b57]/10 rounded-2xl bg-white shadow-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-[#112b57]/5 border-b border-[#112b57]/10">
              <th className="px-6 py-4 text-[10px] font-bold text-[#112b57]/50 uppercase tracking-[0.15em]">Member</th>
              <th className="px-6 py-4 text-[10px] font-bold text-[#112b57]/50 uppercase tracking-[0.15em]">Association & Mentor</th>
              <th className="px-6 py-4 text-[10px] font-bold text-[#112b57]/50 uppercase tracking-[0.15em]">Tier</th>
              <th className="px-6 py-4 text-[10px] font-bold text-[#112b57]/50 uppercase tracking-[0.15em] text-right">Utility</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#112b57]/5">
            {users.map(u => (
              <tr key={u.id} className="hover:bg-[#112b57]/5 transition-colors">
                <td className="px-6 py-5">
                  <div className="flex items-center space-x-3">
                    <div className="size-8 rounded-md bg-[#112b57] text-white flex items-center justify-center font-bold text-[11px]">
                      {u.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-[13px] font-bold text-[#112b57]">{u.name}</p>
                      <p className="text-[11px] text-[#112b57]/60 font-medium">{u.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <p className="text-[12px] font-bold text-[#112b57]">
                    {departments.find(d => d.id === u.departmentId)?.name || 'General Operations'}
                  </p>
                  <p className="text-[10px] text-[#ef7f1a] font-black uppercase tracking-widest mt-0.5">
                    {u.role === 'INTERN' ? (u.supervisorName ? `Mentor: ${u.supervisorName}` : 'MENTOR REQUIRED') : 'CORE FACULTY'}
                  </p>
                </td>
                <td className="px-6 py-5">
                  <span className={`inline-flex items-center space-x-1.5 text-[10px] font-bold uppercase tracking-widest ${
                    u.role === 'SUPER_ADMIN' ? 'text-[#ef7f1a]' : 'text-[#112b57]'
                  }`}>
                    <span className={`size-1.5 rounded-full ${u.role === 'SUPER_ADMIN' ? 'bg-[#ef7f1a]' : 'bg-[#112b57]'}`} />
                    <span>{u.accessLevel}</span>
                  </span>
                </td>
                <td className="px-6 py-5 text-right space-x-3">
                  <button onClick={() => setDraftUser({ ...u })} className="text-[11px] font-bold text-[#112b57] hover:text-[#ef7f1a] transition-colors uppercase tracking-widest">Assign</button>
                  <button onClick={() => confirm('Revoke access?') && onDeleteUser(u.id)} className="text-[11px] font-bold text-[#112b57]/40 hover:text-red-600 transition-colors uppercase tracking-widest">Revoke</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Assignment Modal */}
      {draftUser && (
        <div className="fixed inset-0 bg-[#112b57]/20 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-lg rounded-3xl border border-[#112b57]/10 p-10 shadow-2xl animate-in zoom-in-95 duration-200">
            <h3 className="text-xl font-bold text-[#112b57] mb-8">Refine Assignment: {draftUser.name}</h3>
            <div className="space-y-6">
              {draftUser.role === 'INTERN' && (
                <>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-[#112b57]/40 uppercase tracking-widest ml-1">Curriculum Track</label>
                    <select 
                      className="w-full h-11 px-4 bg-[#112b57]/5 border border-[#112b57]/10 rounded-lg outline-none font-bold text-xs text-[#112b57] appearance-none" 
                      value={draftUser.trackId || ''} 
                      onChange={e => setDraftUser({...draftUser, trackId: e.target.value})}
                    >
                      <option value="">Choose Track...</option>
                      {tracks.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-[#112b57]/40 uppercase tracking-widest ml-1">Supervisor Override</label>
                    <select 
                      className="w-full h-11 px-4 bg-[#112b57]/5 border border-[#112b57]/10 rounded-lg outline-none font-bold text-xs text-[#112b57] appearance-none" 
                      value={draftUser.supervisorName || ''} 
                      onChange={e => setDraftUser({...draftUser, supervisorName: e.target.value})}
                    >
                      <option value="">Choose Mentor...</option>
                      {supervisors.map(s => (
                        <option key={s.id} value={s.name}>
                          {s.name} ({departments.find(d => d.id === s.departmentId)?.name || 'N/A'})
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-[#112b57]/40 uppercase tracking-widest ml-1">Business Unit</label>
                <select 
                  className="w-full h-11 px-4 bg-[#112b57]/5 border border-[#112b57]/10 rounded-lg outline-none font-bold text-xs text-[#112b57] appearance-none" 
                  value={draftUser.departmentId} 
                  onChange={e => setDraftUser({...draftUser, departmentId: e.target.value})}
                >
                  {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                </select>
              </div>
              <div className="flex space-x-3 pt-4">
                <button 
                  onClick={handleSaveAssignment} 
                  className="flex-1 h-12 bg-[#ef7f1a] text-white rounded-xl font-bold text-[13px] shadow-lg shadow-[#ef7f1a]/20 active:scale-[0.98] transition-all"
                >
                  Save and Commit
                </button>
                <button 
                  onClick={() => setDraftUser(null)} 
                  className="px-6 h-12 bg-[#112b57]/5 text-[#112b57]/60 rounded-xl font-bold text-[13px] hover:bg-[#112b57]/10 transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {isCreating && (
        <div className="fixed inset-0 bg-[#112b57]/20 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
          <div className="bg-white w-full max-w-lg rounded-3xl border border-[#112b57]/10 p-10 shadow-2xl animate-in zoom-in-95 duration-200">
            <h3 className="text-xl font-bold text-[#112b57] mb-8 tracking-tight">Identity Provisioning</h3>
            <form onSubmit={handleCreate} className="space-y-6">
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-[#112b57]/40 uppercase tracking-widest ml-1">Full Name</label>
                    <input required className="w-full h-11 px-4 bg-[#112b57]/5 border border-[#112b57]/10 rounded-lg outline-none focus:border-[#ef7f1a] transition-all font-bold text-xs text-[#112b57]" value={newData.name} onChange={e => setNewData({...newData, name: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-[#112b57]/40 uppercase tracking-widest ml-1">Email Identifier</label>
                    <input required type="email" className="w-full h-11 px-4 bg-[#112b57]/5 border border-[#112b57]/10 rounded-lg outline-none focus:border-[#ef7f1a] transition-all font-bold text-xs text-[#112b57]" value={newData.email} onChange={e => setNewData({...newData, email: e.target.value})} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-[#112b57]/40 uppercase tracking-widest ml-1">Account Role</label>
                    <select className="w-full h-11 px-4 bg-[#112b57]/5 border border-[#112b57]/10 rounded-lg outline-none font-bold text-xs text-[#112b57] appearance-none" value={newData.role} onChange={e => handleRoleChange(e.target.value as UserRole)}>
                      <option value="INTERN">Intern</option>
                      <option value="SUPERVISOR">Supervisor</option>
                      <option value="HR">HR Officer</option>
                      <option value="SUPER_ADMIN">System Admin</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-[#112b57]/40 uppercase tracking-widest ml-1">Business Unit</label>
                    <select required className="w-full h-11 px-4 bg-[#112b57]/5 border border-[#112b57]/10 rounded-lg outline-none font-bold text-xs text-[#112b57] appearance-none" value={newData.departmentId} onChange={e => setNewData({...newData, departmentId: e.target.value})}>
                      <option value="">Select...</option>
                      {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-[#112b57]/40 uppercase tracking-widest ml-1">Access Tier</label>
                  <select required className="w-full h-11 px-4 bg-[#112b57]/5 border border-[#112b57]/10 rounded-lg outline-none font-bold text-xs text-[#112b57] appearance-none" value={newData.accessLevel} onChange={e => setNewData({...newData, accessLevel: e.target.value as AccessLevel})}>
                    <option value="Intern">Intern Access</option>
                    <option value="Supervisor">Supervisor Access</option>
                    <option value="HR Officer">HR Officer Access</option>
                  </select>
                </div>
              </div>
              <div className="flex space-x-3 pt-6 border-t border-[#112b57]/10">
                <button type="submit" className="flex-1 bg-[#ef7f1a] text-white h-12 rounded-xl font-bold text-[13px] active:scale-[0.98] transition-all shadow-md shadow-[#ef7f1a]/20">Execute Provision</button>
                <button type="button" onClick={() => setIsCreating(false)} className="px-8 h-12 bg-[#112b57]/5 text-[#112b57]/60 rounded-xl font-bold text-[13px] hover:bg-[#112b57]/10 transition-all">Dismiss</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
