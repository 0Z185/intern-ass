
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { UserManager } from './components/UserManager';
import { TrackManager } from './components/TrackManager';
import { DepartmentManager } from './components/DepartmentManager';
import { AssessmentManager } from './components/AssessmentManager';
import { TestTaker } from './components/TestTaker';
import { Login } from './components/Login';
import { AccessRequests } from './components/AccessRequests';
import { Intern, Assessment, AssessmentResult, User, AccountStatus, Track, Department } from './types';

const DEFAULT_TRACKS: Track[] = [
  { id: 't-1', name: 'Software Engineering', description: 'Core development and systems' },
  { id: 't-2', name: 'UI/UX Design', description: 'User interface and experience' },
  { id: 't-3', name: 'Data Science', description: 'Analytics and machine learning' }
];

const DEFAULT_DEPTS: Department[] = [
  { id: 'd-1', name: 'Human Resources' },
  { id: 'd-2', name: 'Technology' },
  { id: 'd-3', name: 'Operations' }
];

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [tracks, setTracks] = useState<Track[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [assessments, setAssessments] = useState<Assessment[]>([]);
  const [results, setResults] = useState<AssessmentResult[]>([]);

  useEffect(() => {
    const savedUsers = localStorage.getItem('it_users');
    const savedTracks = localStorage.getItem('it_tracks');
    const savedDepts = localStorage.getItem('it_depts');
    const savedAssessments = localStorage.getItem('it_assessments');
    const savedResults = localStorage.getItem('it_results');
    const savedSession = localStorage.getItem('it_user');

    if (savedUsers) {
      setAllUsers(JSON.parse(savedUsers));
    } else {
      const admin: User = {
        id: 'admin-1',
        name: 'System Administrator',
        email: 'admin@company.com',
        role: 'SUPER_ADMIN',
        departmentId: 'd-1',
        status: 'APPROVED',
        accessLevel: 'HR Officer',
        registrationDate: Date.now()
      };
      setAllUsers([admin]);
    }

    setTracks(savedTracks ? JSON.parse(savedTracks) : DEFAULT_TRACKS);
    setDepartments(savedDepts ? JSON.parse(savedDepts) : DEFAULT_DEPTS);
    if (savedAssessments) setAssessments(JSON.parse(savedAssessments));
    if (savedResults) setResults(JSON.parse(savedResults));
    
    if (savedSession) {
      const parsedUser = JSON.parse(savedSession);
      setUser(parsedUser);
      if (parsedUser.role === 'INTERN') setActiveTab('intern-dashboard');
    }
  }, []);

  useEffect(() => { if (allUsers.length > 0) localStorage.setItem('it_users', JSON.stringify(allUsers)); }, [allUsers]);
  useEffect(() => localStorage.setItem('it_tracks', JSON.stringify(tracks)), [tracks]);
  useEffect(() => localStorage.setItem('it_depts', JSON.stringify(departments)), [departments]);
  useEffect(() => localStorage.setItem('it_assessments', JSON.stringify(assessments)), [assessments]);
  useEffect(() => localStorage.setItem('it_results', JSON.stringify(results)), [results]);
  useEffect(() => {
    if (user) localStorage.setItem('it_user', JSON.stringify(user));
    else localStorage.removeItem('it_user');
  }, [user]);

  const findDefaultSupervisor = (deptId: string): string => {
    const supervisors = allUsers.filter(u => u.role === 'SUPERVISOR' && u.departmentId === deptId && u.status === 'APPROVED');
    return supervisors.length > 0 ? supervisors[0].name : '';
  };

  const handleLogin = (u: User) => {
    setUser(u);
    if (u.role === 'INTERN') setActiveTab('intern-dashboard');
    else setActiveTab('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setActiveTab('dashboard');
  };

  const handleRegister = (data: any, departmentId: string) => {
    const supervisor = data.role === 'INTERN' ? findDefaultSupervisor(departmentId) : '';
    const newUser: User = {
      ...data,
      departmentId,
      supervisorName: supervisor || data.supervisorName,
      id: `u-${Date.now()}`,
      status: 'PENDING',
      registrationDate: Date.now()
    };
    setAllUsers(prev => [...prev, newUser]);
  };

  const handleCreateUser = (data: any) => {
    const supervisor = data.role === 'INTERN' ? findDefaultSupervisor(data.departmentId) : '';
    const newUser: User = {
      ...data,
      supervisorName: supervisor || data.supervisorName,
      id: `u-${Date.now()}`,
      registrationDate: Date.now()
    };
    setAllUsers(prev => [...prev, newUser]);
  };

  const updateUser = (updatedUser: User) => {
    setAllUsers(allUsers.map(u => u.id === updatedUser.id ? updatedUser : u));
    if (user?.id === updatedUser.id) setUser(updatedUser);
  };

  const deleteUser = (userId: string) => setAllUsers(allUsers.filter(u => u.id !== userId));

  const updateUserStatus = (userId: string, status: AccountStatus) => {
    setAllUsers(allUsers.map(u => u.id === userId ? { ...u, status } : u));
  };

  const handleTestCompletion = (result: AssessmentResult) => {
    setResults([...results, result]);
    setActiveTab('results');
  };

  if (!user) return <Login onLogin={handleLogin} users={allUsers} onRegister={handleRegister} tracks={tracks} departments={departments} />;

  const approvedUsers = allUsers.filter(u => u.status === 'APPROVED');
  const interns = approvedUsers.filter(u => u.role === 'INTERN') as Intern[];
  const pendingUsers = allUsers.filter(u => u.status === 'PENDING');

  const filteredResults = user.role === 'INTERN' 
    ? results.filter(r => r.internId === user.id)
    : user.role === 'SUPERVISOR'
      ? results.filter(r => {
          const intern = interns.find(i => i.id === r.internId);
          return intern?.supervisorName === user.name;
        })
      : results;

  return (
    <Layout user={user} activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} pendingCount={pendingUsers.length} departments={departments}>
      {activeTab === 'dashboard' && <Dashboard interns={interns} results={results} tracks={tracks} />}
      {activeTab === 'intern-dashboard' && <Dashboard interns={interns} results={results} tracks={tracks} currentUser={user} isPersonal={true} />}
      
      {activeTab === 'access-requests' && (user.role === 'SUPER_ADMIN' || user.role === 'HR') && (
        <AccessRequests pendingUsers={pendingUsers} onUpdateStatus={updateUserStatus} departments={departments} />
      )}
      {activeTab === 'users' && (user.role === 'SUPER_ADMIN' || user.role === 'HR') && (
        <UserManager users={allUsers} tracks={tracks} departments={departments} onUpdateUser={updateUser} onDeleteUser={deleteUser} onCreateUser={handleCreateUser} />
      )}
      {activeTab === 'tracks' && (user.role === 'SUPER_ADMIN' || user.role === 'HR') && (
        <TrackManager tracks={tracks} onUpdateTracks={setTracks} />
      )}
      {activeTab === 'departments' && (user.role === 'SUPER_ADMIN' || user.role === 'HR') && (
        <DepartmentManager departments={departments} onUpdateDepartments={setDepartments} />
      )}
      {activeTab === 'interns' && user.role === 'SUPERVISOR' && (
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
           <h2 className="text-2xl font-black mb-6 text-[#112b57]">My Assigned Interns</h2>
           <div className="space-y-4">
             {interns.filter(i => i.supervisorName === user.name).map(i => (
               <div key={i.id} className="p-4 border rounded-2xl flex justify-between items-center hover:border-[#ef7f1a] transition-all">
                 <div>
                   <p className="font-bold text-[#112b57]">{i.name}</p>
                   <p className="text-[10px] text-[#112b57]/40 uppercase font-bold">{tracks.find(t => t.id === i.trackId)?.name}</p>
                 </div>
                 <span className="text-[10px] bg-[#112b57]/5 text-[#112b57] px-2 py-1 rounded font-black uppercase">
                    {departments.find(d => d.id === i.departmentId)?.name || 'HQ'}
                 </span>
               </div>
             ))}
           </div>
        </div>
      )}
      {activeTab === 'assessments' && <AssessmentManager assessments={assessments} tracks={tracks} onAddAssessment={(a) => setAssessments([...assessments, {...a, id: `a-${Date.now()}`}])} onDeleteAssessment={(id) => setAssessments(assessments.filter(a => a.id !== id))} />}
      {activeTab === 'take-test' && <TestTaker interns={user.role === 'INTERN' ? [user as Intern] : interns} assessments={assessments} tracks={tracks} onComplete={handleTestCompletion} />}
      {activeTab === 'results' && (
        <div className="space-y-6">
          <h2 className="text-3xl font-black text-[#112b57]">Outcome Audit</h2>
          <div className="grid grid-cols-1 gap-6">
            {filteredResults.sort((a,b) => b.timestamp - a.timestamp).map((res, idx) => {
              const intern = allUsers.find(u => u.id === res.internId);
              const assessment = assessments.find(a => a.id === res.assessmentId);
              const percentage = Math.round((res.score / res.maxScore) * 100);
              return (
                <div key={idx} className="bg-white p-8 rounded-[2rem] border border-[#112b57]/10 shadow-sm">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center space-x-4">
                      <div className={`size-12 rounded-xl flex items-center justify-center font-black ${percentage > 70 ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>{percentage}%</div>
                      <div>
                        <h4 className="font-black text-[#112b57]">{intern?.name}</h4>
                        <p className="text-[10px] text-[#112b57]/40 font-bold uppercase tracking-widest">{assessment?.title}</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 p-4 bg-[#112b57]/5 rounded-xl text-sm italic text-[#112b57]/70 leading-relaxed font-medium">"{res.feedback}"</div>
                </div>
              );
            })}
            {filteredResults.length === 0 && (
              <div className="text-center py-20 bg-[#112b57]/5 rounded-[2rem] border-2 border-dashed border-[#112b57]/10">
                <p className="text-[#112b57]/30 font-bold uppercase tracking-widest text-xs">No audit logs available</p>
              </div>
            )}
          </div>
        </div>
      )}
    </Layout>
  );
};

export default App;
