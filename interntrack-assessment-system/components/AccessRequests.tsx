
import React from 'react';
import { User, AccountStatus, Department } from '../types';

interface AccessRequestsProps {
  pendingUsers: User[];
  onUpdateStatus: (userId: string, status: AccountStatus) => void;
  departments: Department[];
}

export const AccessRequests: React.FC<AccessRequestsProps> = ({ pendingUsers, onUpdateStatus, departments }) => {
  return (
    <div className="space-y-16 animate-in fade-in duration-700">
      <header className="flex items-end justify-between">
        <div>
          <h2 className="text-[32px] font-bold text-[#112b57] tracking-[-0.04em]">Priority Inbox</h2>
          <p className="text-[#112b57]/60 text-sm mt-3 font-medium">Validation required for inbound identity requests.</p>
        </div>
        <div className="text-[11px] font-bold text-[#112b57]/40 uppercase tracking-widest">
          {pendingUsers.length} Unresolved
        </div>
      </header>

      <div className="space-y-4">
        {pendingUsers.map(user => (
          <div key={user.id} className="bg-white p-8 rounded-[24px] border border-[#112b57]/10 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-10 hover:border-[#112b57]/30 transition-colors">
            <div className="flex items-center space-x-6 flex-1">
              <div className="size-14 bg-[#112b57] rounded-2xl flex items-center justify-center text-xl shadow-2xl shadow-[#112b57]/10">
                <span className="text-white font-bold">{user.name.charAt(0)}</span>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-[#112b57] text-lg tracking-tight">{user.name}</h4>
                <p className="text-[12px] text-[#112b57]/50 font-medium mb-4">{user.email}</p>
                <div className="flex items-center space-x-3">
                  <span className="px-2.5 py-1 bg-[#112b57]/5 text-[#112b57] text-[10px] font-bold rounded-md uppercase tracking-wider border border-[#112b57]/10">{user.role}</span>
                  <span className="px-2.5 py-1 bg-[#112b57]/5 text-[#112b57]/40 text-[10px] font-bold rounded-md uppercase tracking-wider border border-[#112b57]/10">
                    {departments.find(d => d.id === user.departmentId)?.name || 'HQ'}
                  </span>
                </div>
              </div>
            </div>

            {user.role === 'INTERN' && (
              <div className="px-8 py-3 bg-[#b6a59b]/5 rounded-xl border border-[#112b57]/5">
                <p className="text-[9px] font-bold text-[#112b57]/30 uppercase tracking-widest mb-1">Supervisor Node</p>
                <p className="text-[13px] font-bold text-[#112b57]">{user.supervisorName || 'Unassigned'}</p>
              </div>
            )}

            <div className="flex items-center space-x-3">
              <button 
                onClick={() => onUpdateStatus(user.id, 'APPROVED')}
                className="bg-[#ef7f1a] text-white h-11 px-8 rounded-xl font-bold text-[13px] active:scale-[0.98] transition-all"
              >
                Authorize
              </button>
              <button 
                onClick={() => onUpdateStatus(user.id, 'REJECTED')}
                className="h-11 px-6 text-[#112b57]/40 hover:text-red-600 font-bold text-[13px] transition-all"
              >
                Reject
              </button>
            </div>
          </div>
        ))}
        {pendingUsers.length === 0 && (
          <div className="flex flex-col items-center justify-center py-32 bg-[#b6a59b]/5 rounded-[32px] border-2 border-dashed border-[#112b57]/5">
            <div className="size-12 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
              <svg className="size-6 text-[#112b57]/20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            </div>
            <p className="text-[#112b57]/20 font-bold uppercase tracking-[0.2em] text-[10px]">Audit Queue Empty</p>
          </div>
        )}
      </div>
    </div>
  );
};
