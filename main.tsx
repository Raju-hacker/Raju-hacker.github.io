import React, { useState } from 'react';
import { Exam, Submission, Question } from '../../types';
import { 
  Calendar, 
  Clock, 
  BookOpen, 
  Plus, 
  Search, 
  Trash2, 
  Edit2, 
  Play, 
  Square,
  ChevronRight,
  TrendingUp,
  X,
  ClipboardList
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import QuestionEditor from './QuestionEditor';

interface ExamSchedulerProps {
  exams: Exam[];
  setExams: React.Dispatch<React.SetStateAction<Exam[]>>;
  submissions: Submission[];
}

const CLASSES = [
  "Class 1", "Class 2", "Class 3", "Class 4", "Class 5", 
  "Class 6", "Class 7", "Class 8", "Class 9", "Class 10", 
  "Class 11", "Class 12"
];

export default function ExamScheduler({ exams, setExams, submissions }: ExamSchedulerProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingQuestionsExamId, setEditingQuestionsExamId] = useState<string | null>(null);
  const [newExam, setNewExam] = useState<Partial<Exam>>({
    title: '',
    subject: '',
    class: CLASSES[9],
    duration: 60,
    totalMarks: 100,
    passMarks: 40,
    startTime: '',
    endTime: '',
    questions: []
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'live': return 'bg-emerald-100 text-emerald-600';
      case 'scheduled': return 'bg-blue-100 text-blue-600';
      case 'expired': return 'bg-slate-100 text-slate-500';
      case 'stopped': return 'bg-red-100 text-red-600';
      default: return 'bg-slate-100 text-slate-400';
    }
  };

  const handleToggleStatus = (id: string, currentStatus: string) => {
    setExams(prev => prev.map(e => {
      if (e.id === id) {
        return { ...e, status: currentStatus === 'live' ? 'stopped' : 'live' };
      }
      return e;
    }));
  };

  const handleCreateExam = (e: React.FormEvent) => {
    e.preventDefault();
    const durationCount = Number(newExam.duration);
    const exam: Exam = {
      ...newExam as Exam,
      duration: isNaN(durationCount) ? 60 : durationCount,
      totalMarks: Number(newExam.totalMarks) || 0,
      passMarks: Number(newExam.passMarks) || 0,
      id: `exam-${Date.now()}`,
      status: 'scheduled',
      teacherId: 'teacher-dilip',
      questions: newExam.questions || []
    };
    setExams(prev => [...prev, exam]);
    setShowAddModal(false);
    // Optionally open question editor immediately
    setEditingQuestionsExamId(exam.id);
  };

  const handleUpdateQuestions = (examId: string, updatedQuestions: Question[]) => {
    setExams(prev => prev.map(e => {
      if (e.id === examId) {
        const totalMarks = updatedQuestions.reduce((acc, q) => acc + (Number(q.marks) || 0), 0);
        return { 
          ...e, 
          questions: updatedQuestions,
          totalMarks,
          passMarks: Math.ceil(totalMarks * 0.4)
        };
      }
      return e;
    }));
    setEditingQuestionsExamId(null);
  };

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Exam Repository</h2>
          <p className="text-slate-500 mt-1">Schedule and monitor your academic assessments</p>
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-8 py-4 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100"
        >
          <Plus className="w-5 h-5" />
          Schedule New Exam
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {exams.map((exam) => {
          const examSubmissions = submissions.filter(s => s.examId === exam.id);
          const avgScore = examSubmissions.length > 0 
            ? Math.round(examSubmissions.reduce((a, b) => a + (Number(b.score) || 0), 0) / examSubmissions.length)
            : 0;

          return (
            <motion.div 
              layout
              key={exam.id}
              className="bg-white rounded-[2rem] border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="p-8 flex flex-col lg:flex-row lg:items-center gap-8">
                <div className="flex items-center gap-6 flex-1">
                  <div className="w-16 h-16 rounded-3xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                    <BookOpen className="w-8 h-8" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-xl font-bold text-slate-800">{exam.title}</h3>
                      <span className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                        getStatusColor(exam.status)
                      )}>
                        {exam.status}
                      </span>
                    </div>
                    <p className="text-sm text-slate-500 font-medium flex items-center gap-4">
                      <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {exam.class}</span>
                      <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {exam.duration} Minutes</span>
                      <span className="flex items-center gap-1.5"><TrendingUp className="w-4 h-4" /> {exam.totalMarks} Marks</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-12 lg:px-12 lg:border-x lg:border-slate-100">
                  <div className="text-center">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Submissions</p>
                    <p className="text-xl font-bold text-slate-800">{examSubmissions.length}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Avg Score</p>
                    <p className="text-xl font-bold text-indigo-600">{avgScore}%</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0 lg:ml-auto">
                  <button 
                    onClick={() => handleToggleStatus(exam.id, exam.status)}
                    className={cn(
                      "flex items-center gap-2 px-4 sm:px-5 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-sm",
                      exam.status === 'live' 
                        ? "bg-red-50 text-red-600 hover:bg-red-100" 
                        : "bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
                    )}
                  >
                    {exam.status === 'live' ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    <span>{exam.status === 'live' ? 'Stop' : 'Start'}</span>
                  </button>
                  <button 
                    onClick={() => setEditingQuestionsExamId(exam.id)}
                    className="flex items-center gap-2 px-4 sm:px-5 py-3 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 rounded-xl font-bold text-xs sm:text-sm transition-all shadow-sm"
                  >
                    <Plus className="w-4 h-4" />
                    <span className="hidden sm:inline">Manage Questions</span>
                    <span className="sm:hidden">Questions</span>
                  </button>
                  <div className="flex items-center gap-2">
                    <button className="p-3 bg-slate-50 text-slate-500 hover:bg-slate-100 rounded-xl transition-all">
                      <Edit2 className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                    <button 
                      onClick={() => setExams(prev => prev.filter(e => e.id !== exam.id))}
                      className="p-3 bg-slate-50 text-red-400 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all"
                    >
                      <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
                    </button>
                  </div>
                  <button className="hidden lg:block pl-4 text-slate-300 hover:text-indigo-600">
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}

        {exams.length === 0 && (
          <div className="py-24 bg-white rounded-[2.5rem] border border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-400">
            <ClipboardList className="w-16 h-16 opacity-10 mb-4" />
            <p className="font-medium">No exams currently scheduled</p>
            <button 
              onClick={() => setShowAddModal(true)}
              className="mt-4 text-indigo-600 font-bold hover:underline"
            >
              Create your first test
            </button>
          </div>
        )}
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden"
          >
            <div className="p-8 bg-indigo-600 text-white flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-bold font-display">Schedule Assessment</h3>
                <p className="text-indigo-100 text-sm mt-1">Configure basic exam details</p>
              </div>
              <button 
                onClick={() => setShowAddModal(false)}
                className="p-2 hover:bg-white/10 rounded-xl transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleCreateExam} className="p-10 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Exam Title</label>
                  <input
                    type="text"
                    required
                    value={newExam.title}
                    onChange={(e) => setNewExam({...newExam, title: e.target.value})}
                    className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-600 font-medium"
                    placeholder="e.g. Mid-Term Math Quiz"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Subject</label>
                  <input
                    type="text"
                    required
                    value={newExam.subject}
                    onChange={(e) => setNewExam({...newExam, subject: e.target.value})}
                    className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-600 font-medium"
                    placeholder="e.g. Mathematics"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Target Class</label>
                  <select
                    value={newExam.class}
                    onChange={(e) => setNewExam({...newExam, class: e.target.value})}
                    className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-600 font-medium appearance-none"
                  >
                    {CLASSES.map(cls => <option key={cls} value={cls}>{cls}</option>)}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Duration (Minutes)</label>
                  <input
                    type="number"
                    required
                    value={isNaN(newExam.duration!) ? '' : newExam.duration}
                    onChange={(e) => setNewExam({...newExam, duration: parseInt(e.target.value) || 0})}
                    className="w-full px-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-600 font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-slate-100">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 text-blue-600">Start Time</label>
                  <input
                    type="datetime-local"
                    required
                    value={newExam.startTime}
                    onChange={(e) => setNewExam({...newExam, startTime: e.target.value})}
                    className="w-full px-4 py-4 bg-blue-50/30 border border-blue-100 rounded-2xl outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 text-red-600">End Time</label>
                  <input
                    type="datetime-local"
                    required
                    value={newExam.endTime}
                    onChange={(e) => setNewExam({...newExam, endTime: e.target.value})}
                    className="w-full px-4 py-4 bg-red-50/30 border border-red-100 rounded-2xl outline-none focus:ring-2 focus:ring-red-500 font-medium"
                  />
                </div>
              </div>

              <div className="pt-4 flex gap-6">
                <button 
                  type="button" 
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-5 bg-slate-100 text-slate-600 font-bold rounded-[1.5rem] hover:bg-slate-200 transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-5 bg-indigo-600 text-white font-bold rounded-[1.5rem] shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all"
                >
                  Schedule Exam
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Question Editor Integration */}
      <AnimatePresence>
        {editingQuestionsExamId && (
          <QuestionEditor 
            title={exams.find(e => e.id === editingQuestionsExamId)?.title || "Manage Questions"}
            questions={exams.find(e => e.id === editingQuestionsExamId)?.questions || []}
            onSave={(updatedQuestions) => handleUpdateQuestions(editingQuestionsExamId, updatedQuestions)}
            onClose={() => setEditingQuestionsExamId(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
