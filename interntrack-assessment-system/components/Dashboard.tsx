
import React from 'react';
import { Intern, AssessmentResult, Track, User } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface DashboardProps {
  interns: Intern[];
  results: AssessmentResult[];
  tracks: Track[];
  currentUser?: User;
  isPersonal?: boolean;
}

export const Dashboard: React.FC<DashboardProps> = ({ interns, results, tracks, currentUser, isPersonal }) => {
  // If personal, filter results for only the current user
  const displayResults = isPersonal && currentUser 
    ? results.filter(r => r.internId === currentUser.id)
    : results;

  // Mock trend data based on results if possible, or use fallback
  const trendData = displayResults.length > 0 
    ? displayResults.slice(-7).map((r, i) => ({ 
        name: `T-${displayResults.length - i}`, 
        score: Math.round((r.score / r.maxScore) * 100) 
      }))
    : [
        { name: '01', score: 62 }, { name: '02', score: 68 }, { name: '03', score: 65 },
        { name: '04', score: 82 }, { name: '05', score: 78 }, { name: '06', score: 92 },
        { name: '07', score: 88 }
      ];

  const avgScore = displayResults.length > 0
    ? Math.round(displayResults.reduce((acc, r) => acc + (r.score / r.maxScore), 0) / displayResults.length * 100)
    : 0;

  return (
    <div className="space-y-16 animate-in fade-in duration-700">
      <header className="flex items-end justify-between">
        <div>
          <h2 className="text-[32px] font-bold text-[#112b57] tracking-tight leading-none">
            {isPersonal ? 'Personal Performance' : 'System Intelligence'}
          </h2>
          <p className="text-[#6b5e56] text-[14px] mt-3 font-medium">
            {isPersonal 
              ? `Tracking your progress in the ${tracks.find(t => t.id === (currentUser as Intern)?.trackId)?.name || 'assigned'} track.`
              : 'Monitoring real-time deployment of internship curricula.'}
          </p>
        </div>
        {!isPersonal && (
          <div className="flex p-1 bg-[#b6a59b]/10 border border-[#b6a59b]/20 rounded-lg">
            <button className="px-3 py-1.5 text-[11px] font-bold text-white bg-[#112b57] shadow-sm rounded-md">Cohort View</button>
            <button className="px-3 py-1.5 text-[11px] font-bold text-[#112b57] hover:bg-white/50 rounded-md ml-1 transition-all">Unit Audit</button>
          </div>
        )}
      </header>

      <div className="grid grid-cols-3 gap-12 border-y border-[#b6a59b]/20 py-10">
        {[
          { 
            label: isPersonal ? 'Assessments Taken' : 'Deployed Interns', 
            value: isPersonal ? displayResults.length : interns.length, 
            detail: isPersonal ? 'Milestones reached' : 'Across global hubs' 
          },
          { 
            label: isPersonal ? 'Average Mastery' : 'Audit Completions', 
            value: isPersonal ? `${avgScore}%` : results.length, 
            detail: isPersonal ? 'Knowledge retention' : 'Validation velocity' 
          },
          { 
            label: isPersonal ? 'Current Status' : 'System Accuracy', 
            value: isPersonal ? 'ACTIVE' : '98.4%', 
            detail: isPersonal ? 'Mid-program review' : 'AI grading stability' 
          },
        ].map((stat, i) => (
          <div key={i}>
            <p className="text-[10px] font-bold text-[#b6a59b] uppercase tracking-[0.15em] mb-4">{stat.label}</p>
            <span className="text-4xl font-bold text-[#112b57] tracking-tighter tabular-nums">{stat.value}</span>
            <p className="text-11px] text-[#6b5e56] font-medium mt-3">{stat.detail}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-5 gap-16">
        <div className="col-span-3 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#112b57]">
              {isPersonal ? 'Growth Velocity' : 'Performance Velocity'}
            </h3>
            <div className="flex items-center space-x-2">
              <span className="size-2 bg-[#ef7f1a] rounded-full" />
              <span className="text-[11px] font-bold text-[#b6a59b] uppercase tracking-widest">
                {isPersonal ? 'Personal Scores' : 'Aggregate Scores'}
              </span>
            </div>
          </div>
          <div className="h-[300px] -ml-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#112b57" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#112b57" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#b6a59b', fontSize: 10}} />
                <YAxis hide domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#112b57', border: 'none', borderRadius: '8px', padding: '12px' }}
                  itemStyle={{ color: '#fff', fontSize: '11px', fontWeight: 'bold' }}
                  labelStyle={{ display: 'none' }}
                />
                <Area type="monotone" dataKey="score" stroke="#112b57" strokeWidth={3} fill="url(#scoreGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="col-span-2 space-y-8">
          <h3 className="text-sm font-bold text-[#112b57]">
            {isPersonal ? 'Curriculum Roadmap' : 'Track Distribution'}
          </h3>
          <div className="space-y-6">
            {isPersonal && currentUser ? (
              // Show specific progress for the intern's track
              <div className="p-6 bg-[#112b57]/5 rounded-2xl border border-[#112b57]/10">
                <p className="text-[10px] font-bold text-[#112b57]/40 uppercase tracking-widest mb-2">Primary Specialization</p>
                <p className="text-lg font-bold text-[#112b57] mb-4">
                  {tracks.find(t => t.id === (currentUser as Intern).trackId)?.name}
                </p>
                <div className="space-y-4">
                   <div className="flex justify-between items-center text-[11px] font-bold text-[#112b57]">
                      <span>Completion Status</span>
                      <span>{displayResults.length} / 5 Tests</span>
                   </div>
                   <div className="h-1.5 w-full bg-[#112b57]/10 rounded-full overflow-hidden">
                      <div className="h-full bg-[#ef7f1a] transition-all duration-700" style={{ width: `${(displayResults.length / 5) * 100}%` }} />
                   </div>
                </div>
              </div>
            ) : (
              tracks.map((t) => {
                const count = interns.filter(i => i.trackId === t.id).length;
                const percentage = interns.length ? (count / interns.length) * 100 : 0;
                return (
                  <div key={t.id}>
                    <div className="flex justify-between items-center mb-2.5">
                      <span className="text-[12px] font-bold text-[#112b57]">{t.name}</span>
                      <span className="text-[11px] font-bold text-[#6b5e56] tabular-nums">{count} active</span>
                    </div>
                    <div className="h-1 w-full bg-[#b6a59b]/10 rounded-full overflow-hidden">
                      <div className="h-full bg-[#112b57] transition-all duration-700 ease-out" style={{ width: `${percentage}%` }} />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
