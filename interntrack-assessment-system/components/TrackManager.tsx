
import React, { useState } from 'react';
import { Track } from '../types';

interface TrackManagerProps {
  tracks: Track[];
  onUpdateTracks: (tracks: Track[]) => void;
}

export const TrackManager: React.FC<TrackManagerProps> = ({ tracks, onUpdateTracks }) => {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', description: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      onUpdateTracks(tracks.map(t => t.id === editingId ? { ...t, ...formData } : t));
    } else {
      onUpdateTracks([...tracks, { id: `t-${Date.now()}`, ...formData }]);
    }
    setFormData({ name: '', description: '' });
    setShowForm(false);
    setEditingId(null);
  };

  const handleEdit = (track: Track) => {
    setEditingId(track.id);
    setFormData({ name: track.name, description: track.description });
    setShowForm(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Irreversible: Deleting a track may affect dependent assessments. Proceed?')) {
      onUpdateTracks(tracks.filter(t => t.id !== id));
    }
  };

  return (
    <div className="space-y-16 animate-in fade-in duration-700">
      <header className="flex items-end justify-between">
        <div>
          <h2 className="text-[32px] font-bold text-[#112b57] tracking-[-0.04em]">Curricula</h2>
          <p className="text-[#112b57]/60 text-sm mt-3 font-medium">Architect the vertical specializations for the current program cycle.</p>
        </div>
        {!showForm && (
          <button 
            onClick={() => { setShowForm(true); setEditingId(null); setFormData({ name: '', description: '' }); }}
            className="bg-[#112b57] text-white h-11 px-6 rounded-lg font-bold text-[13px] hover:bg-[#112b57]/90 transition-all active:scale-[0.98] shadow-lg shadow-[#112b57]/10"
          >
            Define New Track
          </button>
        )}
      </header>

      {showForm && (
        <div className="bg-white p-12 rounded-[24px] border border-[#112b57]/10 shadow-2xl animate-in slide-in-from-top-4 duration-300">
          <form onSubmit={handleSubmit} className="space-y-10">
            <div className="space-y-8">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-[#112b57]/40 uppercase tracking-widest ml-1">Track Identity</label>
                <input 
                  required
                  className="w-full h-12 bg-transparent border-b-2 border-[#112b57]/10 rounded-none outline-none focus:border-[#ef7f1a] transition-all font-bold text-xl text-[#112b57] placeholder:text-[#112b57]/10"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Quantitative Finance"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-[#112b57]/40 uppercase tracking-widest ml-1">Curriculum Focus</label>
                <textarea 
                  required
                  className="w-full bg-[#b6a59b]/10 border border-transparent rounded-xl p-5 outline-none focus:bg-white focus:border-[#ef7f1a] transition-all font-medium text-[14px] text-[#112b57] h-32 resize-none"
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Define the core competencies and learning objectives..."
                />
              </div>
            </div>
            <div className="flex space-x-3">
              <button type="submit" className="flex-1 bg-[#ef7f1a] text-white h-12 rounded-xl font-bold text-[13px] active:scale-[0.98] transition-all">
                {editingId ? 'Commit Updates' : 'Initialize Track'}
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="px-10 h-12 bg-[#b6a59b]/10 text-[#112b57]/60 rounded-xl font-bold text-[13px] hover:bg-[#b6a59b]/20 transition-all">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {tracks.map(track => (
          <div key={track.id} className="bg-white p-10 rounded-[24px] border border-[#112b57]/10 shadow-sm group hover:border-[#ef7f1a] transition-all duration-300">
            <div className="flex justify-between items-start mb-6">
               <h3 className="text-xl font-bold text-[#112b57] tracking-tight">{track.name}</h3>
               <span className="size-2 rounded-full bg-[#ef7f1a]" />
            </div>
            <p className="text-[14px] text-[#112b57]/70 leading-relaxed font-medium mb-10 h-[60px] line-clamp-3">{track.description}</p>
            <div className="flex items-center space-x-6 pt-6 border-t border-[#112b57]/5">
              <button onClick={() => handleEdit(track)} className="text-[11px] font-bold text-[#112b57] hover:underline uppercase tracking-widest">Edit Details</button>
              <button onClick={() => handleDelete(track.id)} className="text-[11px] font-bold text-[#112b57]/40 hover:text-red-600 transition-colors uppercase tracking-widest">Destroy</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
