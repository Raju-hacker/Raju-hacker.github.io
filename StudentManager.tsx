import React, { useState } from 'react';
import { User } from '../../types';
import { motion } from 'motion/react';
import { Camera, User as UserIcon, BookOpen, GraduationCap } from 'lucide-react';

interface ProfileSetupProps {
  user: User;
  onComplete: (profile: any) => void;
}

const CLASSES = [
  "Class 1", "Class 2", "Class 3", "Class 4", "Class 5", 
  "Class 6", "Class 7", "Class 8", "Class 9", "Class 10", 
  "Class 11", "Class 12"
];

export default function ProfileSetup({ user, onComplete }: ProfileSetupProps) {
  const [name, setName] = useState(user.profile.name || '');
  const [subject, setSubject] = useState('');
  const [targetClass, setTargetClass] = useState(CLASSES[9]); // Default Class 10
  const [photo, setPhoto] = useState<string | null>(null);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onComplete({
      name,
      photo,
      subject: user.role === 'teacher' ? subject : undefined,
      class: user.role === 'student' ? targetClass : undefined
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl w-full bg-white rounded-[2rem] shadow-xl overflow-hidden flex flex-col md:flex-row"
      >
        <div className="md:w-1/3 bg-indigo-600 p-8 text-white flex flex-col items-center justify-center text-center">
          <div className="relative group">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white/20 bg-white/10 flex items-center justify-center mb-4">
              {photo ? (
                <img src={photo} alt="Preview" className="w-full h-full object-cover" />
              ) : (
                <UserIcon className="w-16 h-16 opacity-50" />
              )}
            </div>
            <label className="absolute bottom-4 right-0 w-10 h-10 bg-white text-indigo-600 rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-transform">
              <Camera className="w-5 h-5" />
              <input type="file" className="hidden" accept="image/*" onChange={handlePhotoChange} />
            </label>
          </div>
          <h2 className="text-xl font-bold font-display mt-4">Welcome!</h2>
          <p className="text-white/70 text-sm mt-2">Let's set up your {user.role} profile for The Target Academy.</p>
        </div>

        <div className="md:w-2/3 p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none"
                placeholder="Enter your full name"
              />
            </div>

            {user.role === 'teacher' ? (
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Primary Subject</label>
                <div className="relative">
                  <BookOpen className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none"
                    placeholder="e.g. Mathematics"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Current Class</label>
                <div className="relative">
                  <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <select
                    value={targetClass}
                    onChange={(e) => setTargetClass(e.target.value)}
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-600 focus:border-transparent outline-none appearance-none"
                  >
                    {CLASSES.map(c => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-xl shadow-indigo-100 transition-all mt-4"
            >
              Complete Setup
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
