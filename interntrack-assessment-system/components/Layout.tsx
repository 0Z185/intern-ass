
import React from 'react';
import { User, Department } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: User;
  onLogout: () => void;
  pendingCount: number;
  departments: Department[];
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab, user, onLogout, pendingCount, departments }) => {
  const allTabs = [
    { id: 'dashboard', label: 'Overview', icon: 'M4 5h16a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1z M9 20v-5 M15 20v-5', roles: ['SUPER_ADMIN', 'SUPERVISOR', 'HR'] },
    { id: 'intern-dashboard', label: 'My Progress', icon: 'M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z', roles: ['INTERN'] },
    { id: 'access-requests', label: 'Priority Inbox', icon: 'M3 8l7.89 5.26a2 2 0 002.22 0L21 8 M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z', roles: ['SUPER_ADMIN', 'HR'], badge: pendingCount },
    { id: 'users', label: 'Program Directory', icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197', roles: ['SUPER_ADMIN', 'HR'] },
    { id: 'departments', label: 'Business Units', icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16', roles: ['SUPER_ADMIN', 'HR'] },
    { id: 'tracks', label: 'Tracks & Curricula', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2', roles: ['SUPER_ADMIN', 'HR'] },
    { id: 'interns', label: 'My Roster', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857', roles: ['SUPERVISOR'] },
    { id: 'assessments', label: 'Benchmark Engine', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z', roles: ['SUPER_ADMIN', 'SUPERVISOR'] },
    { id: 'take-test', label: 'Live Assessments', icon: 'M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z', roles: ['INTERN'] },
    { id: 'results', label: 'Outcomes Audit', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', roles: ['SUPER_ADMIN', 'SUPERVISOR', 'INTERN', 'HR'] },
  ];

  const visibleTabs = allTabs.filter(tab => tab.roles.includes(user.role));

  return (
    <div className="min-h-screen flex bg-white font-sans selection:bg-[#112b57] selection:text-white">
      <nav className="w-[280px] border-r border-[#112b57]/10 flex flex-col h-screen sticky top-0 px-5 pt-10 pb-6 bg-[#fcfcfd]">
        <div className="flex items-center space-x-3 px-3 mb-12">
          <div className="size-8 bg-[#112b57] rounded-lg flex items-center justify-center">
            <div className="size-3 bg-white rounded-sm rotate-45" />
          </div>
          <span className="font-bold text-[15px] tracking-tight text-[#112b57]">InternTrack OS</span>
        </div>
        
        <div className="flex-1 space-y-8 custom-scroll overflow-y-auto pr-2">
          <section>
            <p className="px-3 text-[10px] font-bold text-[#112b57]/40 uppercase tracking-[0.12em] mb-4">Navigation</p>
            <div className="space-y-1">
              {visibleTabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-md transition-all duration-150 group ${
                    activeTab === tab.id
                      ? 'bg-[#112b57] text-white shadow-md'
                      : 'text-[#112b57] hover:bg-[#112b57]/5'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <svg className={`size-[18px] ${activeTab === tab.id ? 'text-white' : 'text-[#112b57]/40'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={tab.icon} />
                    </svg>
                    <span className="font-bold text-[13px] tracking-tight">{tab.label}</span>
                  </div>
                  {tab.badge && tab.badge > 0 && (
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full tabular-nums ${activeTab === tab.id ? 'bg-[#ef7f1a] text-white' : 'bg-[#112b57] text-white'}`}>
                      {tab.badge}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </section>
        </div>

        <div className="pt-6 border-t border-[#112b57]/10">
          <div className="bg-[#112b57]/5 border border-[#112b57]/5 rounded-xl p-4">
            <div className="flex items-center space-x-3">
              <div className="size-9 rounded-full bg-[#112b57] flex items-center justify-center overflow-hidden">
                <span className="font-bold text-white text-xs">{user.name.charAt(0)}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-bold text-[#112b57] truncate tracking-tight">{user.name}</p>
                <div className="flex items-center text-[9px] text-[#112b57]/50 font-bold uppercase tracking-wider">
                  {user.accessLevel}
                </div>
              </div>
            </div>
            <button 
              onClick={onLogout}
              className="mt-4 w-full py-2 text-[11px] font-bold text-[#112b57] hover:bg-white border border-[#112b57]/10 rounded-lg transition-all"
            >
              Sign Out
            </button>
          </div>
        </div>
      </nav>

      <main className="flex-1 min-w-0 bg-white">
        <div className="max-w-5xl mx-auto px-16 py-16">
          {children}
        </div>
      </main>
    </div>
  );
};
