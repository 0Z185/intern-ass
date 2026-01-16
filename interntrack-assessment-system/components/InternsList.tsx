
import React, { useState } from 'react';
// Fix: Removed non-existent TrackType and imported Track instead
import { Intern, Track, Department } from '../types';

interface InternsListProps {
  interns: Intern[];
  tracks: Track[]; // Added tracks to props to handle selection
  departments: Department[]; // Added departments to props
  onAddIntern: (intern: Omit<Intern, 'id'>) => void;
}

export const InternsList: React.FC<InternsListProps> = ({ interns, tracks, departments, onAddIntern }) => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    departmentId: '', // Changed from department to departmentId
    trackId: '', // Changed track to trackId to match Intern type
    supervisorName: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Fix: Ensure the object matches Omit<Intern, 'id'> by using trackId and departmentId
    onAddIntern({
      ...formData,
      role: 'INTERN',
      status: 'PENDING',
      registrationDate: Date.now()
    } as Omit<Intern, 'id'>);
    setFormData({ name: '', email: '', departmentId: '', trackId: '', supervisorName: '' });
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Intern Management</h2>
          <p className="text-slate-500">Register and track all program participants.</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded-xl hover:bg-blue-700 transition shadow-sm font-medium"
        >
          {showForm ? 'Cancel' : '+ Add Intern'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
              <input
                required
                type="text"
                className="w-full p-2 border rounded-lg"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
              <input
                required
                type="email"
                className="w-full p-2 border rounded-lg"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Department</label>
              <select
                required
                className="w-full p-2 border rounded-lg bg-white"
                value={formData.departmentId}
                onChange={e => setFormData({...formData, departmentId: e.target.value})}
              >
                <option value="">Select Department</option>
                {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Track</label>
              <select
                required
                className="w-full p-2 border rounded-lg bg-white"
                value={formData.trackId}
                onChange={e => setFormData({...formData, trackId: e.target.value})}
              >
                <option value="">Select Track</option>
                {/* Fix: Use the passed tracks prop instead of non-existent TrackType */}
                {tracks.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Supervisor</label>
              <input
                required
                type="text"
                className="w-full p-2 border rounded-lg"
                value={formData.supervisorName}
                onChange={e => setFormData({...formData, supervisorName: e.target.value})}
              />
            </div>
          </div>
          <button type="submit" className="mt-4 w-full bg-slate-900 text-white p-2 rounded-lg font-medium">Save Intern</button>
        </form>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Intern</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Dept & Track</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Supervisor</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {interns.map(intern => (
              <tr key={intern.id} className="hover:bg-slate-50 transition">
                <td className="px-6 py-4">
                  <div className="font-medium text-slate-900">{intern.name}</div>
                  <div className="text-sm text-slate-500">{intern.email}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-xs font-bold text-slate-400 uppercase mb-1">
                    {/* Fix: Find department name from departments prop using departmentId */}
                    {departments.find(d => d.id === intern.departmentId)?.name || 'Unassigned'}
                  </div>
                  <span className="px-3 py-1 rounded-full text-[10px] font-black bg-blue-50 text-blue-600 border border-blue-100 uppercase">
                    {/* Fix: Use trackId and find the track name from props */}
                    {tracks.find(t => t.id === intern.trackId)?.name || intern.trackId}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{intern.supervisorName}</td>
                <td className="px-6 py-4 text-right">
                  <button className="text-slate-400 hover:text-slate-600">Edit</button>
                </td>
              </tr>
            ))}
            {interns.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center text-slate-400">
                  No interns registered yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
