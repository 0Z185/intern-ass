
import React, { useState } from 'react';
import { Assessment, Question, Track } from '../types';

interface AssessmentManagerProps {
  assessments: Assessment[];
  tracks: Track[];
  onAddAssessment: (assessment: Omit<Assessment, 'id'>) => void;
  onUpdateAssessment?: (assessment: Assessment) => void;
  onDeleteAssessment?: (id: string) => void;
}

export const AssessmentManager: React.FC<AssessmentManagerProps> = ({ 
  assessments, 
  tracks,
  onAddAssessment,
  onUpdateAssessment,
  onDeleteAssessment
}) => {
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [trackId, setTrackId] = useState('');
  const [questions, setQuestions] = useState<Omit<Question, 'id'>[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (questions.length === 0) return;
    onAddAssessment({
      title,
      trackId,
      questions: questions.map((q, i) => ({ ...q, id: `q-${Date.now()}-${i}` })) as Question[]
    });
    setShowForm(false);
    setTitle('');
    setQuestions([]);
  };

  return (
    <div className="space-y-12">
      <header className="flex items-center justify-between">
        <div>
          <h2 className="text-[32px] font-bold text-[#112b57] tracking-tight">Engine</h2>
          <p className="text-[#6b5e56] text-sm mt-2 font-medium">Configure technical benchmarks and specialized grading logic.</p>
        </div>
        {!showForm && (
          <button 
            onClick={() => setShowForm(true)} 
            className="bg-[#ef7f1a] text-white h-11 px-6 rounded-lg font-bold text-[13px] hover:brightness-110 transition-all shadow-md shadow-[#ef7f1a]/20"
          >
            Create Benchmark
          </button>
        )}
      </header>

      {showForm && (
        <div className="bg-white rounded-3xl border border-[#b6a59b]/20 p-10 shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-300">
          <form onSubmit={handleSubmit} className="space-y-12">
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-[#b6a59b] uppercase tracking-widest">Assessment Name</label>
                <input required className="w-full h-12 px-0 bg-transparent border-b-2 border-[#b6a59b]/20 rounded-none outline-none focus:border-[#ef7f1a] transition-all font-bold text-lg text-[#112b57] placeholder:text-[#b6a59b]/40" value={title} onChange={e => setTitle(e.target.value)} placeholder="Fundamentals of Distributed Systems" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-[#b6a59b] uppercase tracking-widest">Curriculum Track</label>
                <select required className="w-full h-12 px-0 bg-transparent border-b-2 border-[#b6a59b]/20 rounded-none outline-none font-bold text-sm text-[#112b57] appearance-none" value={trackId} onChange={e => setTrackId(e.target.value)}>
                  <option value="">Choose specialization...</option>
                  {tracks.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                </select>
              </div>
            </div>

            <div className="space-y-8">
              {questions.map((q, idx) => (
                <div key={idx} className="p-8 bg-[#b6a59b]/5 rounded-2xl border border-[#b6a59b]/10 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-white bg-[#112b57] size-6 flex items-center justify-center rounded-full shadow-sm">{idx + 1}</span>
                    <button type="button" onClick={() => setQuestions(questions.filter((_, i) => i !== idx))} className="text-[11px] font-bold text-[#b6a59b] hover:text-red-600 uppercase tracking-widest transition-colors">Delete</button>
                  </div>
                  <input required placeholder="Question prompt..." className="w-full h-10 bg-transparent border-b border-[#b6a59b]/20 outline-none focus:border-[#ef7f1a] transition-all font-bold text-[14px] text-[#112b57]" value={q.text} onChange={e => {
                    const n = [...questions]; n[idx].text = e.target.value; setQuestions(n);
                  }} />
                  <input required placeholder="Ideal technical response..." className="w-full h-10 bg-transparent border-b border-[#b6a59b]/20 outline-none focus:border-[#ef7f1a] transition-all text-[13px] text-[#6b5e56] italic" value={q.correctAnswer} onChange={e => {
                    const n = [...questions]; n[idx].correctAnswer = e.target.value; setQuestions(n);
                  }} />
                </div>
              ))}
              <button type="button" onClick={() => setQuestions([...questions, { text: '', type: 'short_answer', correctAnswer: '', weight: 10 }])} className="w-full py-8 border-2 border-dashed border-[#b6a59b]/30 rounded-2xl text-[11px] font-bold text-[#b6a59b] hover:text-[#112b57] hover:border-[#112b57] transition-all uppercase tracking-widest">
                Append Benchmarking Parameter
              </button>
            </div>

            <div className="flex space-x-4 pt-8">
              <button type="submit" className="flex-1 bg-[#112b57] text-white h-12 rounded-xl font-bold text-[13px] active:scale-[0.98] transition-all shadow-lg shadow-[#112b57]/20">Publish Assessment</button>
              <button type="button" onClick={() => setShowForm(false)} className="px-8 h-12 bg-[#b6a59b]/10 text-[#6b5e56] rounded-xl font-bold text-[13px] hover:bg-[#b6a59b]/20 transition-all">Discard</button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-2 gap-8">
        {assessments.map(a => (
          <div key={a.id} className="p-8 rounded-3xl border border-[#b6a59b]/20 bg-white hover:border-[#112b57] transition-all duration-300 group cursor-default shadow-sm hover:shadow-xl hover:shadow-[#112b57]/5">
            <div className="flex justify-between items-start mb-8">
              <span className="text-[10px] font-bold bg-[#b6a59b]/10 text-[#6b5e56] px-3 py-1 rounded-full uppercase tracking-widest border border-[#b6a59b]/20">
                {tracks.find(t => t.id === a.trackId)?.name || 'General'}
              </span>
              <div className="size-2 bg-[#ef7f1a] rounded-full" />
            </div>
            <h4 className="text-xl font-bold text-[#112b57] tracking-tight leading-tight">{a.title}</h4>
            <div className="mt-8 pt-6 border-t border-[#b6a59b]/10 flex items-center justify-between text-[11px] font-bold text-[#b6a59b] uppercase tracking-widest">
              <span>{a.questions.length} Audit Points</span>
              <button onClick={() => onDeleteAssessment?.(a.id)} className="opacity-0 group-hover:opacity-100 hover:text-red-600 transition-all">Destroy</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
