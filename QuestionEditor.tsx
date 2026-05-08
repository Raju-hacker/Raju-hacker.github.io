import React, { useState } from 'react';
import { Exam, Question } from '../../types';
import { 
  Sparkles, 
  BrainCircuit, 
  Loader2, 
  CheckCircle2, 
  Plus, 
  Eye, 
  Trash2,
  Edit2,
  BookOpen,
  Settings2,
  ChevronRight
} from 'lucide-react';
import { generateExamQuestions } from '../../services/geminiService';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';
import QuestionEditor from './QuestionEditor';

interface AIAssistantProps {
  setExams: React.Dispatch<React.SetStateAction<Exam[]>>;
  onNavigateExams: () => void;
}

const CLASSES = [
  "Class 1", "Class 2", "Class 3", "Class 4", "Class 5", 
  "Class 6", "Class 7", "Class 8", "Class 9", "Class 10", 
  "Class 11", "Class 12"
];

export default function AIAssistant({ setExams, onNavigateExams }: AIAssistantProps) {
  const [loading, setLoading] = useState(false);
  const [config, setConfig] = useState({
    title: '',
    subject: '',
    topic: '',
    class: CLASSES[9],
    difficulty: 'Medium',
    questionCount: 10,
    questionType: 'mcq' as 'mcq' | 'mixed' | 'short-answer',
    duration: 30,
    startDate: new Date().toISOString().split('T')[0],
    startTime: '09:00',
    endDate: new Date().toISOString().split('T')[0],
    endTime: '10:00'
  });

  const [generatedQuestions, setGeneratedQuestions] = useState<Question[]>([]);
  const [success, setSuccess] = useState(false);
  const [isEditingDraft, setIsEditingDraft] = useState(false);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setGeneratedQuestions([]);
    setSuccess(false);

    const prompt = `
      Subject: ${config.subject}
      Topic: ${config.topic}
      Class: ${config.class}
      Difficulty: ${config.difficulty}
      Target count: ${config.questionCount}
      Preferred Type: ${config.questionType}
    `;

    try {
      const questionsData = await generateExamQuestions(prompt);
      const mappedQuestions = questionsData.map((q: any, i: number) => ({
        ...q,
        options: q.options || [],
        marks: Number(q.marks) || 5, // Default to 5 if missing or NaN
        id: `q-${Date.now()}-${i}`,
      }));
      setGeneratedQuestions(mappedQuestions);
    } catch (error) {
      alert('AI Generation failed. Please check your API key and try again.');
    } finally {
      setLoading(false);
    }
  };

  const saveExam = () => {
    const marksTotal = generatedQuestions.reduce((acc, q) => acc + (Number(q.marks) || 0), 0);
    
    // Construct start and end dates
    const startDateTime = new Date(`${config.startDate}T${config.startTime}`).toISOString();
    const endDateTime = new Date(`${config.endDate}T${config.endTime}`).toISOString();

    const exam: Exam = {
      id: `exam-ai-${Date.now()}`,
      title: config.title || `${config.subject} AI Quiz`,
      subject: config.subject,
      class: config.class,
      startTime: startDateTime,
      endTime: endDateTime,
      duration: config.duration,
      totalMarks: marksTotal,
      passMarks: Math.ceil(marksTotal * 0.4),
      questions: generatedQuestions,
      status: 'scheduled',
      teacherId: 'teacher-dilip'
    };

    setExams(prev => [...prev, exam]);
    setSuccess(true);
    setTimeout(() => {
      onNavigateExams();
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div className="text-center space-y-4">
        <div className="w-20 h-20 bg-indigo-600 rounded-[2rem] flex items-center justify-center text-white mx-auto shadow-2xl shadow-indigo-100 mb-6">
          <BrainCircuit className="w-10 h-10" />
        </div>
        <h2 className="text-3xl font-black text-slate-800 tracking-tight font-display">AI Test Architect</h2>
        <p className="text-slate-500 max-w-xl mx-auto">
          Describe your exam requirements below and let our AI engine craft perfectly structured questions for your class.
        </p>
      </div>

      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl shadow-indigo-100/50 overflow-hidden p-10 relative group">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full blur-3xl opacity-50 -mr-32 -mt-32 transition-transform group-hover:scale-110 duration-700" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl opacity-50 -ml-32 -mb-32 transition-transform group-hover:scale-110 duration-700" />
        
        <form onSubmit={handleGenerate} className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
          <div className="space-y-2 col-span-1 md:col-span-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
               <BookOpen className="w-4 h-4 text-indigo-500" /> Exam Title
            </label>
            <input
              type="text"
              required
              value={config.title}
              onChange={(e) => setConfig({...config, title: e.target.value})}
              className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-600 font-medium"
              placeholder="e.g. Weekly Chemistry Challenge"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Subject</label>
            <input
              type="text"
              required
              value={config.subject}
              onChange={(e) => setConfig({...config, subject: e.target.value})}
              className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-600 font-medium"
              placeholder="e.g. Science"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Target Class</label>
            <select
              value={config.class}
              onChange={(e) => setConfig({...config, class: e.target.value})}
              className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-600 font-medium"
            >
              {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 font-medium">Difficulty Level</label>
            <div className="grid grid-cols-3 gap-3 p-1.5 bg-slate-100 rounded-2xl">
              {['Easy', 'Medium', 'Hard'].map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setConfig({...config, difficulty: lvl})}
                  className={cn(
                    "py-2 rounded-xl text-xs font-bold font-sans transition-all",
                    config.difficulty === lvl ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
                  )}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Question Topic</label>
            <input
              type="text"
              required
              value={config.topic}
              onChange={(e) => setConfig({...config, topic: e.target.value})}
              className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-600 font-medium"
              placeholder="e.g. Periodic Table, Quadratic Equations"
            />
          </div>

          {/* New Fields */}
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Question Strategy</label>
            <div className="grid grid-cols-3 gap-3 p-1.5 bg-slate-100 rounded-2xl">
              {[
                { id: 'mcq', label: 'MCQs' },
                { id: 'short-answer', label: 'Short' },
                { id: 'mixed', label: 'Mixed' }
              ].map((type) => (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setConfig({...config, questionType: type.id as any})}
                  className={cn(
                    "py-2 rounded-xl text-xs font-bold transition-all",
                    config.questionType === type.id ? "bg-white text-indigo-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
                  )}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Question Count</label>
            <input
              type="number"
              min="1"
              max="50"
              value={config.questionCount}
              onChange={(e) => setConfig({...config, questionCount: parseInt(e.target.value) || 10})}
              className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-600 font-medium"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Duration (Minutes)</label>
            <input
              type="number"
              min="5"
              max="300"
              value={config.duration}
              onChange={(e) => setConfig({...config, duration: parseInt(e.target.value) || 30})}
              className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-600 font-medium"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Start Protocol</label>
            <div className="flex gap-2">
              <input
                type="date"
                required
                value={config.startDate}
                onChange={(e) => setConfig({...config, startDate: e.target.value})}
                className="flex-1 px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-600 font-medium text-xs"
              />
              <input
                type="time"
                required
                value={config.startTime}
                onChange={(e) => setConfig({...config, startTime: e.target.value})}
                className="w-28 px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-600 font-medium text-xs"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700">Expiry Protocol</label>
            <div className="flex gap-2">
              <input
                type="date"
                required
                value={config.endDate}
                onChange={(e) => setConfig({...config, endDate: e.target.value})}
                className="flex-1 px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-600 font-medium text-xs"
              />
              <input
                type="time"
                required
                value={config.endTime}
                onChange={(e) => setConfig({...config, endTime: e.target.value})}
                className="w-28 px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-600 font-medium text-xs"
              />
            </div>
          </div>

          <div className="col-span-1 md:col-span-2 pt-6">
            <button
              type="submit"
              disabled={loading}
              className={cn(
                "w-full py-5 text-white font-black rounded-[1.5rem] shadow-xl transition-all flex items-center justify-center gap-3 disabled:opacity-70 active:scale-[0.98]",
                loading 
                  ? "bg-slate-800 shadow-slate-100" 
                  : "bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200"
              )}
            >
              {loading ? (
                <div className="flex items-center gap-3">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  >
                    <Loader2 className="w-6 h-6" />
                  </motion.div>
                  <motion.span
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  >
                    Engine Computing Questions...
                  </motion.span>
                </div>
              ) : (
                <>
                  <Sparkles className="w-6 h-6" />
                  Construct Exam with AI
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      <AnimatePresence>
        {generatedQuestions.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between px-4">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Plus className="w-5 h-5 text-indigo-500" />
                Generated Content ({generatedQuestions.length} Questions)
              </h3>
              <div className="flex gap-4">
                <button 
                  onClick={() => setIsEditingDraft(true)}
                  className="px-6 py-3 bg-indigo-50 text-indigo-600 font-bold hover:bg-indigo-100 rounded-2xl transition-all flex items-center gap-2"
                >
                  <Edit2 className="w-4 h-4" />
                  Refine Draft
                </button>
                <button 
                  onClick={() => setGeneratedQuestions([])}
                  className="px-6 py-3 text-slate-500 font-bold hover:text-slate-800 transition-colors"
                >
                  Clear Results
                </button>
                <button 
                  onClick={saveExam}
                  disabled={success}
                  className={cn(
                    "px-8 py-3 rounded-2xl font-bold transition-all shadow-lg flex items-center gap-2",
                    success ? "bg-emerald-500 text-white" : "bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-100"
                  )}
                >
                  {success ? (
                    <>
                      <CheckCircle2 className="w-5 h-5" />
                      Exam Published!
                    </>
                  ) : (
                    <>
                      <Plus className="w-5 h-5" />
                      Publish Exam
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {generatedQuestions.map((q, i) => (
                <div key={q.id} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6 group">
                  <div className="flex justify-between items-start">
                    <div className="flex gap-4">
                      <span className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center font-bold text-slate-400 group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors">
                        {i + 1}
                      </span>
                      <p className="text-lg font-bold text-slate-800 pt-1 leading-relaxed">{q.text}</p>
                    </div>
                    <div className="flex items-center gap-2">
                       <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-bold uppercase rounded-md">
                         {q.marks} Marks
                       </span>
                    </div>
                  </div>

                  {q.type === 'mcq' && q.options && q.options.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-14">
                      {q.options.map((opt, idx) => (
                        <div 
                          key={idx} 
                          className={cn(
                            "px-6 py-4 rounded-2xl border flex items-center gap-3 font-medium",
                            opt === q.correctAnswer 
                              ? "bg-emerald-50 border-emerald-200 text-emerald-700" 
                              : "bg-slate-50 border-slate-100 text-slate-600"
                          )}
                        >
                          <span className="w-6 h-6 rounded-lg bg-white/50 flex items-center justify-center text-[10px] font-bold border border-slate-200">
                            {String.fromCharCode(65 + idx)}
                          </span>
                          {opt}
                          {opt === q.correctAnswer && <CheckCircle2 className="w-4 h-4 ml-auto" />}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="pl-14 text-sm">
                      <div className="p-6 bg-slate-50 border border-slate-100 rounded-2xl flex items-start gap-4">
                        <div className="p-2 bg-white shadow-sm border border-slate-100 rounded-lg text-emerald-500 mt-1">
                           <CheckCircle2 className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Model Reference Answer</p>
                          <p className="text-slate-700 font-medium leading-relaxed">{q.correctAnswer}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isEditingDraft && (
          <QuestionEditor 
            title="Refine AI Draft"
            questions={generatedQuestions}
            onSave={(updated) => {
              setGeneratedQuestions(updated);
              setIsEditingDraft(false);
            }}
            onClose={() => setIsEditingDraft(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
