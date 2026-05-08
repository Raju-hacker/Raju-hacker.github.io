import React, { useState } from 'react';
import { User } from '../../types';
import { 
  Plus, 
  Search, 
  MoreHorizontal, 
  UserPlus, 
  Trash2, 
  ShieldCheck, 
  ShieldAlert,
  Edit2,
  X,
  ClipboardList
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion } from 'motion/react';

interface StudentManagerProps {
  students: User[];
  setStudents: React.Dispatch<React.SetStateAction<User[]>>;
}

const CLASSES = [
  "Class 1", "Class 2", "Class 3", "Class 4", "Class 5", 
  "Class 6", "Class 7", "Class 8", "Class 9", "Class 10", 
  "Class 11", "Class 12"
];

export default function StudentManager({ students, setStudents }: StudentManagerProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newStudent, setNewStudent] = useState({ 
    username: '', 
    password: '', 
    name: '', 
    class: CLASSES[9] 
  });

  const filteredStudents = students.filter(s => 
    s.profile.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.username.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    const student: User = {
      id: `std-${Date.now()}`,
      username: newStudent.username,
      password: newStudent.password,
      role: 'student',
      status: 'active',
      profile: {
        name: newStudent.name,
        class: newStudent.class,
        setupComplete: false
      }
    };
    setStudents(prev => [...prev, student]);
    setNewStudent({ username: '', password: '', name: '', class: CLASSES[9] });
    setShowAddModal(false);
  };

  const toggleStudentStatus = (id: string) => {
    setStudents(prev => prev.map(s => 
      s.id === id ? { ...s, status: s.status === 'active' ? 'disabled' : 'active' } : s
    ));
  };

  const deleteStudent = (id: string) => {
    if (confirm('Are you sure you want to remove this student?')) {
      setStudents(prev => prev.filter(s => s.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-[2rem] border border-slate-200">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search by name or ID..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-indigo-600 font-medium"
          />
        </div>
        <button 
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
        >
          <UserPlus className="w-5 h-5" />
          Add New Student
        </button>
      </div>

      <div className="bg-white rounded-[2rem] border border-slate-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                <th className="px-4 sm:px-8 py-4">Student Info</th>
                <th className="hidden sm:table-cell px-8 py-4">Class</th>
                <th className="hidden md:table-cell px-8 py-4">Username</th>
                <th className="hidden lg:table-cell px-8 py-4">Status</th>
                <th className="px-4 sm:px-8 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-600">
              {filteredStudents.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 sm:px-8 py-5">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center font-bold text-xs sm:text-sm shrink-0",
                        s.status === 'active' ? "bg-indigo-100 text-indigo-600" : "bg-slate-200 text-slate-500"
                      )}>
                        {s.profile.name?.charAt(0)}
                      </div>
                      <div className="min-w-0">
                        <span className="font-bold text-slate-800 block truncate">{s.profile.name}</span>
                        <span className="sm:hidden text-[10px] text-slate-400 font-bold uppercase">{s.profile.class}</span>
                      </div>
                    </div>
                  </td>
                  <td className="hidden sm:table-cell px-8 py-5">
                    <span className="px-3 py-1 bg-slate-100 rounded-lg text-xs font-bold text-slate-600">
                      {s.profile.class}
                    </span>
                  </td>
                  <td className="hidden md:table-cell px-8 py-5 text-sm">{s.username}</td>
                  <td className="hidden lg:table-cell px-8 py-5">
                    {s.status === 'active' ? (
                      <span className="flex items-center gap-1.5 text-emerald-600 text-xs font-bold">
                        <ShieldCheck className="w-4 h-4" />
                        Enabled
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5 text-red-400 text-xs font-bold">
                        <ShieldAlert className="w-4 h-4" />
                        Disabled
                      </span>
                    )}
                  </td>
                  <td className="px-4 sm:px-8 py-5">
                    <div className="flex items-center justify-end gap-1 sm:gap-2">
                      <button 
                        onClick={() => toggleStudentStatus(s.id)}
                        className={cn(
                          "p-2 rounded-lg transition-colors shrink-0",
                          s.status === 'active' ? "text-amber-500 hover:bg-amber-50" : "text-emerald-500 hover:bg-emerald-50"
                        )}
                        title={s.status === 'active' ? "Disable Access" : "Enable Access"}
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => deleteStudent(s.id)}
                        className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition-colors shrink-0"
                        title="Delete Student"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-slate-400 hover:bg-slate-50 rounded-lg transition-colors shrink-0 hidden sm:block">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-8 py-12 text-center text-slate-400 italic">
                    No students found Matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden"
          >
            <div className="p-8 bg-indigo-600 text-white flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold font-display">Enroll New Student</h3>
                <p className="text-indigo-100 text-xs mt-1">Credentials will be used for login</p>
              </div>
              <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-white/10 rounded-xl transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleAddStudent} className="p-8 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Full Name</label>
                  <input
                    type="text"
                    required
                    value={newStudent.name}
                    onChange={(e) => setNewStudent({...newStudent, name: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none transition-all"
                    placeholder="Enter full name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Class</label>
                  <select
                    value={newStudent.class}
                    onChange={(e) => setNewStudent({...newStudent, class: e.target.value})}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none transition-all"
                  >
                    {CLASSES.map(cls => (
                      <option key={cls} value={cls}>{cls}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Username</label>
                <input
                  type="text"
                  required
                  value={newStudent.username}
                  onChange={(e) => setNewStudent({...newStudent, username: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none transition-all"
                  placeholder="e.g. aryan_10"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Password</label>
                <input
                  type="text"
                  required
                  value={newStudent.password}
                  onChange={(e) => setNewStudent({...newStudent, password: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-600 outline-none transition-all"
                  placeholder="Create a password"
                />
              </div>

              <div className="pt-4 flex gap-4">
                <button 
                  type="button" 
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-4 bg-slate-100 text-slate-600 font-bold rounded-2xl hover:bg-slate-200 transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 py-4 bg-indigo-600 text-white font-bold rounded-2xl shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all"
                >
                  Enroll Student
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
