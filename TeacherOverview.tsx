import React, { useState } from 'react';
import { User } from '../../types';
import { BookOpen, Lock, User as UserIcon, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LoginProps {
  onLogin: (user: User) => void;
  students: User[];
}

const TEACHER_AUTH = {
  username: "Dilip Singh",
  password: "a1b2c3@@@"
};

export default function Login({ onLogin, students }: LoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Check Teacher Credentials
    if (username === TEACHER_AUTH.username && password === TEACHER_AUTH.password) {
      onLogin({
        id: 'teacher-dilip',
        username: TEACHER_AUTH.username,
        role: 'teacher',
        status: 'active',
        profile: {
          name: 'Dilip Singh',
          setupComplete: false
        }
      });
      return;
    }

    // Check Student Credentials
    const student = students.find(s => s.username === username && s.password === password);
    if (student) {
      if (student.status === 'disabled') {
        setError('Your account has been disabled by the administrator.');
        return;
      }
      onLogin(student);
      return;
    }

    setError('Invalid username or password.');
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center p-4 bg-slate-900 overflow-hidden relative">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-[400px] z-10"
      >
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200">
          <div className="p-10 flex flex-col items-center">
            <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-blue-200 rotate-3">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold font-display text-slate-800 tracking-tight">The Target Academy</h2>
            <p className="text-slate-500 text-sm mt-2 text-center">Secure Gateway. Please enter your credentials to access the platform.</p>

            <form onSubmit={handleSubmit} className="w-full mt-8 space-y-5">
              <div className="space-y-1">
                <label className="text-[11px] text-slate-500 font-bold uppercase ml-1">Username</label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white border-2 border-slate-100 rounded-xl focus:border-blue-500 outline-none transition-all text-sm font-medium"
                    placeholder="Your academy ID"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between ml-1">
                  <label className="text-[11px] text-slate-500 font-bold uppercase">Password</label>
                  <button type="button" className="text-[11px] text-blue-600 font-bold hover:underline">Forgot?</button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-white border-2 border-slate-100 rounded-xl focus:border-blue-500 outline-none transition-all text-sm font-medium"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              <AnimatePresence>
                {error && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-red-50 text-red-600 p-3 rounded-lg flex items-center gap-2 text-xs font-bold border border-red-100"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                type="submit"
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg shadow-blue-200 transition-all active:scale-[0.98] text-sm mt-2"
              >
                Authenticate Access
              </button>
            </form>

            <div className="mt-8 flex items-center gap-3 w-full opacity-50">
              <div className="h-px bg-slate-200 flex-1"></div>
              <span className="text-[10px] text-slate-400 font-bold uppercase">Secured by AI Studio</span>
              <div className="h-px bg-slate-200 flex-1"></div>
            </div>
          </div>
          
          <div className="bg-slate-50 p-4 border-t border-slate-100 text-center">
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold italic">Authorized Personnel Only</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
