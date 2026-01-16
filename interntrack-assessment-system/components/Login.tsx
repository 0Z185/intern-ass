
import React, { useState } from 'react';
import { User, UserRole, AccountStatus, Track, Department, AccessLevel } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
  users: User[];
  onRegister: (user: Omit<User, 'id' | 'status' | 'registrationDate'>, departmentId: string) => void;
  tracks: Track[];
  departments: Department[];
}

export const Login: React.FC<LoginProps> = ({ onLogin, users, onRegister, tracks, departments }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [requestSent, setRequestSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState('');
  
  const [regData, setRegData] = useState({
    name: '', 
    email: '', 
    role: 'INTERN' as UserRole, 
    departmentId: '', 
    trackId: '', 
    supervisorName: '',
    accessLevel: 'Intern' as AccessLevel
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (!user) { setError("The provided identifier was not found in our records."); return; }
    if (user.status === 'PENDING') { setError("Your access request is currently under administrative review."); return; }
    onLogin(user);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    onRegister(regData, regData.departmentId);
    setRequestSent(true);
    setIsRegistering(false);
  };

  const handleRoleChange = (role: UserRole) => {
    let level: AccessLevel = 'Intern';
    if (role === 'SUPERVISOR') level = 'Supervisor';
    if (role === 'HR') level = 'HR Officer';
    setRegData({ ...regData, role, accessLevel: level });
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 selection:bg-[#ef7f1a] selection:text-white">
      <div className="w-full max-w-[440px] space-y-10">
        <div className="space-y-6 text-center">
          <div className="size-16 bg-[#112b57] rounded-3xl flex items-center justify-center mx-auto shadow-xl shadow-[#112b57]/10">
            <div className="size-6 bg-white rounded-sm rotate-45" />
          </div>
          <div className="space-y-2">
            <h1 className="text-3xl font-extrabold text-[#112b57] tracking-tight leading-tight">
              FCIS Graduate <br/> Internship Program
            </h1>
            <p className="text-[#112b57]/50 text-[11px] font-bold uppercase tracking-[0.2em]">
              Official Access Management
            </p>
          </div>
        </div>

        {error && (
          <div className="p-4 bg-red-50 border border-red-100 text-red-900 text-xs font-bold rounded-2xl animate-in fade-in slide-in-from-top-1">
            {error}
          </div>
        )}

        <div className="bg-white border border-[#112b57]/10 p-10 rounded-[2.5rem] shadow-[0_20px_50px_rgba(17,43,87,0.05)]">
          {requestSent ? (
            <div className="text-center space-y-8 py-4">
              <div className="size-16 bg-[#b6a59b]/20 rounded-full flex items-center justify-center mx-auto">
                <svg className="size-8 text-[#112b57]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8" />
                </svg>
              </div>
              <div className="space-y-3">
                <h3 className="text-[#112b57] font-bold text-xl">Access Dispatched</h3>
                <p className="text-[#112b57]/70 text-sm leading-relaxed">Identity verification is in progress. Please await HR or Supervisor approval.</p>
              </div>
              <button onClick={() => setRequestSent(false)} className="w-full h-12 border-2 border-[#112b57] text-[#112b57] font-bold text-[13px] rounded-xl hover:bg-[#112b57] hover:text-white transition-all">Back to Login</button>
            </div>
          ) : isRegistering ? (
            <form onSubmit={handleRegister} className="space-y-5">
              <div className="space-y-4">
                <input required placeholder="Full Name" className="w-full h-12 px-4 bg-[#112b57]/5 border border-transparent rounded-xl text-[#112b57] text-sm outline-none focus:border-[#ef7f1a] focus:bg-white transition-all font-medium placeholder:text-[#112b57]/30" value={regData.name} onChange={e => setRegData({...regData, name: e.target.value})} />
                <input required type="email" placeholder="Official Email" className="w-full h-12 px-4 bg-[#112b57]/5 border border-transparent rounded-xl text-[#112b57] text-sm outline-none focus:border-[#ef7f1a] focus:bg-white transition-all font-medium placeholder:text-[#112b57]/30" value={regData.email} onChange={e => setRegData({...regData, email: e.target.value})} />
                
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-[#112b57]/60 uppercase tracking-widest ml-1">Identity Type</label>
                    <select required className="w-full h-12 px-4 bg-[#112b57]/5 border border-transparent rounded-xl text-[#112b57] text-[13px] font-bold outline-none appearance-none" value={regData.role} onChange={e => handleRoleChange(e.target.value as UserRole)}>
                      <option value="INTERN">Intern</option>
                      <option value="SUPERVISOR">Supervisor</option>
                      <option value="HR">HR Officer</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-[#112b57]/60 uppercase tracking-widest ml-1">Access Tier</label>
                    <select required className="w-full h-12 px-4 bg-[#112b57]/5 border border-transparent rounded-xl text-[#112b57] text-[13px] font-bold outline-none appearance-none" value={regData.accessLevel} onChange={e => setRegData({...regData, accessLevel: e.target.value as AccessLevel})}>
                      <option value="Intern">Intern Access</option>
                      <option value="Supervisor">Supervisor Access</option>
                      <option value="HR Officer">HR Officer Access</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-[#112b57]/60 uppercase tracking-widest ml-1">Organizational Unit</label>
                  <select required className="w-full h-12 px-4 bg-[#112b57]/5 border border-transparent rounded-xl text-[#112b57] text-[13px] font-bold outline-none appearance-none" value={regData.departmentId} onChange={e => setRegData({...regData, departmentId: e.target.value})}>
                    <option value="">Choose Unit...</option>
                    {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                  </select>
                </div>
              </div>
              <button type="submit" className="w-full h-12 bg-[#ef7f1a] text-white font-bold text-[13px] rounded-xl active:scale-[0.98] transition-all shadow-lg shadow-[#ef7f1a]/20">Request Deployment</button>
              <button type="button" onClick={() => setIsRegistering(false)} className="w-full text-[#112b57]/50 text-[11px] font-bold uppercase tracking-widest hover:text-[#112b57] transition-all pt-2">Cancel</button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-8">
              <div className="space-y-3">
                <label className="text-[10px] font-bold text-[#112b57]/60 uppercase tracking-[0.2em] ml-1">Identifier</label>
                <input required type="email" className="w-full h-14 px-5 bg-[#112b57]/5 border border-transparent rounded-2xl text-[#112b57] text-base outline-none focus:border-[#ef7f1a] focus:bg-white transition-all font-bold" placeholder="name@fcis.edu" value={email} onChange={e => setEmail(e.target.value)} />
              </div>
              <div className="space-y-4">
                <button type="submit" className="w-full h-14 bg-[#ef7f1a] text-white font-bold text-[15px] rounded-2xl active:scale-[0.98] transition-all shadow-xl shadow-[#ef7f1a]/20">Sign In</button>
                <button type="button" onClick={() => setIsRegistering(true)} className="w-full text-[#112b57]/60 text-[11px] font-bold uppercase tracking-[0.15em] hover:text-[#112b57] transition-all">Create New Identity</button>
              </div>
            </form>
          )}
        </div>
        <footer className="text-center">
          <p className="text-[#112b57]/30 text-[10px] font-bold uppercase tracking-widest">&copy; 2024 Faculty of Computer and Information Sciences</p>
        </footer>
      </div>
    </div>
  );
};
