
import React, { useState, useEffect } from 'react';
import { Assessment, Intern, AssessmentResult, Track } from '../types';
import { gradeShortAnswer } from '../services/geminiService';

interface TestTakerProps {
  interns: Intern[];
  assessments: Assessment[];
  tracks: Track[];
  onComplete: (result: AssessmentResult) => void;
}

export const TestTaker: React.FC<TestTakerProps> = ({ interns, assessments, tracks, onComplete }) => {
  const [selectedIntern, setSelectedIntern] = useState<string>('');
  const [selectedAssessment, setSelectedAssessment] = useState<string>('');
  const [isStarted, setIsStarted] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (interns.length === 1) setSelectedIntern(interns[0].id);
  }, [interns]);

  const currentAssessment = assessments.find(a => a.id === selectedAssessment);
  const currentIntern = interns.find(i => i.id === selectedIntern);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentAssessment || !currentIntern) return;
    
    setIsSubmitting(true);
    let totalScore = 0;
    let maxScore = 0;
    let feedbacks: string[] = [];

    try {
      for (const q of currentAssessment.questions) {
        maxScore += q.weight;
        const result = await gradeShortAnswer(q, answers[q.id] || "");
        totalScore += result.score;
        feedbacks.push(result.feedback);
      }

      onComplete({
        internId: selectedIntern,
        assessmentId: selectedAssessment,
        score: totalScore,
        maxScore,
        answers,
        feedback: feedbacks.join('\n\n'),
        timestamp: Date.now()
      });
    } finally {
      setIsSubmitting(false);
      setIsStarted(false);
      setAnswers({});
    }
  };

  if (isSubmitting) {
    return (
      <div className="text-center py-20 bg-white rounded-[3rem] shadow-sm">
        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-6"></div>
        <h2 className="text-2xl font-black">AI Analysis in Progress</h2>
        <p className="text-slate-400 mt-2">Evaluating technical depth and logical consistency...</p>
      </div>
    );
  }

  if (isStarted && currentAssessment) {
    return (
      <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-500 mb-20">
        <div className="bg-slate-900 text-white p-10 rounded-3xl shadow-2xl">
          <h2 className="text-4xl font-black">{currentAssessment.title}</h2>
          <p className="text-slate-400 mt-2">{tracks.find(t => t.id === currentAssessment.trackId)?.name}</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          {currentAssessment.questions.map((q, idx) => (
            <div key={q.id} className="bg-white p-8 rounded-3xl border border-slate-100">
              <label className="block text-xl font-bold mb-4">{idx + 1}. {q.text}</label>
              <textarea
                required
                className="w-full p-6 bg-slate-50 border rounded-2xl h-40 outline-none focus:ring-2 focus:ring-blue-500"
                value={answers[q.id] || ''}
                onChange={e => setAnswers({ ...answers, [q.id]: e.target.value })}
              />
            </div>
          ))}
          <button type="submit" className="w-full bg-blue-600 text-white py-6 rounded-3xl font-black text-xl shadow-xl shadow-blue-100">Complete Examination</button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto py-12">
      <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100 space-y-8">
        <h2 className="text-3xl font-black text-center">Assigned Tests</h2>
        <div>
          <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">Select Assessment</label>
          <select 
            className="w-full p-4 bg-slate-50 border rounded-xl font-bold outline-none"
            value={selectedAssessment}
            onChange={e => setSelectedAssessment(e.target.value)}
          >
            <option value="">Choose Test...</option>
            {assessments
              .filter(a => {
                const intern = interns.find(i => i.id === selectedIntern);
                return !intern || a.trackId === intern.trackId;
              })
              .map(a => <option key={a.id} value={a.id}>{a.title}</option>)}
          </select>
        </div>
        <button onClick={() => setIsStarted(true)} disabled={!selectedAssessment} className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black shadow-2xl disabled:opacity-30">Begin Test</button>
      </div>
    </div>
  );
};
