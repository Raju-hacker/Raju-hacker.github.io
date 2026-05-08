import React from 'react';
import { Exam, User, Submission } from '../../types';
import { 
  Users, 
  ClipboardCheck, 
  GraduationCap, 
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../../lib/utils';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';

interface TeacherOverviewProps {
  exams: Exam[];
  students: User[];
  submissions: Submission[];
}

export default function TeacherOverview({ exams, students, submissions }: TeacherOverviewProps) {
  const activeExams = exams.filter(e => e.status === 'live');
  const totalSubmissions = submissions.length;
  const avgScore = totalSubmissions > 0 
    ? Math.round(submissions.reduce((acc, curr) => acc + (Number(curr.score) || 0), 0) / totalSubmissions)
    : 0;
  
  const passCount = submissions.filter(s => {
    const exam = exams.find(e => e.id === s.examId);
    return (Number(s.score) || 0) >= (exam?.passMarks || 40);
  }).length;
  
  const passRate = totalSubmissions > 0 ? Math.round((passCount / totalSubmissions) * 100) : 0;

  const stats = [
    { label: 'Active Exams', value: activeExams.length, icon: ClipboardCheck, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Total Students', value: students.length, icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { label: 'Average Score', value: `${avgScore}%`, icon: GraduationCap, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Pass Rate', value: `${passRate}%`, icon: TrendingUp, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  // Dummy Chart Data
  const chartData = [
    { name: 'Mon', submissions: 12, avg: 75 },
    { name: 'Tue', submissions: 19, avg: 72 },
    { name: 'Wed', submissions: 15, avg: 85 },
    { name: 'Thu', submissions: 22, avg: 80 },
    { name: 'Fri', submissions: 30, avg: 78 },
    { name: 'Sat', submissions: 10, avg: 88 },
    { name: 'Sun', submissions: 5, avg: 82 },
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex items-center gap-4 transition-all hover:border-blue-200 hover:shadow-md"
          >
            <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center shrink-0`}>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
              <p className="text-xl font-display font-bold text-slate-900 tracking-tight">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xs font-bold flex items-center gap-2 uppercase tracking-widest text-slate-500">
              <TrendingUp className="w-3.5 h-3.5 text-blue-500" />
              Activity Metrics
            </h3>
            <select className="text-[10px] font-bold bg-slate-50 border border-slate-200 rounded px-2 py-1 outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-48 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 10}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontSize: '10px' }}
                  cursor={{ fill: '#f8fafc' }}
                />
                <Bar dataKey="submissions" fill="#3b82f6" radius={[2, 2, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-xs font-bold mb-6 flex items-center gap-2 uppercase tracking-widest text-slate-500">
            <Clock className="w-3.5 h-3.5 text-blue-500" />
            Live Feed
          </h3>
          <div className="space-y-3">
            {submissions.slice(0, 4).map((s, i) => (
              <div key={s.id} className="flex items-center gap-3 p-3 bg-slate-50/50 rounded-lg border border-slate-100 hover:bg-white transition-all cursor-default">
                <div className="w-7 h-7 rounded-md bg-white border border-slate-200 flex items-center justify-center text-blue-600 font-bold text-[10px] shadow-sm">
                  {students.find(st => st.id === s.studentId)?.profile.name?.charAt(0)}
                </div>
                <div className="flex-1">
                  <p className="text-[11px] font-bold text-slate-900 leading-none mb-1">
                    {students.find(st => st.id === s.studentId)?.profile.name}
                  </p>
                  <p className="text-[9px] text-slate-400 font-medium italic">Checked in at {new Date(s.submitTime || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                </div>
                <div className="text-right">
                  <div className="text-xs font-black text-blue-600">{Number(s.score) || 0}%</div>
                  <div className="w-16 h-1 bg-slate-200 rounded-full mt-1 overflow-hidden">
                    <div className="h-full bg-blue-500" style={{ width: `${Number(s.score) || 0}%` }} />
                  </div>
                </div>
              </div>
            ))}
            {submissions.length === 0 && (
              <div className="flex flex-col items-center justify-center py-8 text-slate-300">
                <AlertCircle className="w-8 h-8 opacity-20 mb-2" />
                <p className="text-[11px] font-bold uppercase tracking-tighter">System Idle</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-xs font-bold flex items-center gap-2 uppercase tracking-widest text-slate-500">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            Control Center / Active Modules
          </h3>
          <button className="text-[10px] font-bold text-blue-600 hover:underline">View All Units</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">
                <th className="px-4 sm:px-6 py-3">Unit Title</th>
                <th className="hidden sm:table-cell px-6 py-3">Classification</th>
                <th className="hidden md:table-cell px-6 py-3">Timestamp</th>
                <th className="px-4 sm:px-6 py-3 text-center">Status</th>
                <th className="px-4 sm:px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {exams.map((exam) => (
                <tr key={exam.id} className="hover:bg-blue-50/30 transition-colors group">
                  <td className="px-4 sm:px-6 py-3.5">
                    <p className="text-[11px] font-bold text-slate-900 truncate max-w-[120px] sm:max-w-none">{exam.title}</p>
                    <p className="text-[9px] text-slate-400 font-medium sm:hidden uppercase">{exam.class}</p>
                    <p className="hidden sm:block text-[9px] text-slate-400 font-medium">UID: {exam.id.slice(0, 8)}</p>
                  </td>
                  <td className="hidden sm:table-cell px-6 py-3.5 text-[10px] text-slate-500 font-bold uppercase">{exam.class}</td>
                  <td className="hidden md:table-cell px-6 py-3.5 text-[10px] text-slate-500 font-medium">{new Date(exam.startTime).toLocaleDateString()}</td>
                  <td className="px-4 sm:px-6 py-3.5 text-center">
                    <span className={cn(
                      "inline-block px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest",
                      exam.status === 'live' ? "bg-emerald-100 text-emerald-600 border border-emerald-200" :
                      exam.status === 'scheduled' ? "bg-blue-100 text-blue-600 border border-blue-200" :
                      "bg-slate-100 text-slate-600 border border-slate-200"
                    )}>
                      {exam.status}
                    </span>
                  </td>
                  <td className="px-4 sm:px-6 py-3.5 text-right">
                    <button className="text-blue-600 font-bold text-[10px] uppercase tracking-tighter opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">Access Log</button>
                  </td>
                </tr>
              ))}
              {exams.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-slate-300 font-bold uppercase text-[10px] tracking-widest italic">No Data Stream</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
