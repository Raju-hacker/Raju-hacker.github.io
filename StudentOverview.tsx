import React, { useState, useEffect, useRef } from 'react';
import { User as UserType } from '../../types';
import { Bell, Search, User as UserIcon, LogOut, Settings, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

interface HeaderProps {
  user: UserType;
  title: string;
  onLogout?: () => void;
}

export default function Header({ user, title, onLogout }: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const notificationRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(e.target as Node)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setShowProfileMenu(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const notifications = [
    { id: 1, title: 'New Exam Draft', time: '5m ago', type: 'info' },
    { id: 2, title: 'Student A submitted test', time: '12m ago', type: 'success' },
    { id: 3, title: 'System Maintenance', time: '1h ago', type: 'warning' },
  ];

  return (
    <header className="h-14 bg-white border-b border-slate-200 px-6 flex items-center justify-between shrink-0 z-50 shadow-sm shadow-slate-100/50">
      <div className="flex items-center gap-4">
        <h1 className="text-xs font-black font-display text-slate-900 uppercase tracking-widest">{title}</h1>
      </div>

      <div className="flex items-center gap-4">
        <div 
          onClick={() => searchInputRef.current?.focus()}
          className="hidden lg:flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg w-72 transition-all cursor-text focus-within:border-indigo-400 focus-within:bg-white focus-within:ring-2 focus-within:ring-indigo-100"
        >
          <Search className="w-3.5 h-3.5 text-slate-400" />
          <input 
            ref={searchInputRef}
            type="text" 
            placeholder="System Search [Ctrl+K]..." 
            className="bg-transparent border-none outline-none text-[11px] w-full font-medium"
          />
        </div>

        <div className="flex items-center gap-3">
          <div className="relative" ref={notificationRef}>
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className={cn(
                "relative w-8 h-8 flex items-center justify-center rounded-lg transition-all",
                showNotifications ? "bg-indigo-50 text-indigo-600" : "text-slate-400 hover:bg-slate-100"
              )}
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-indigo-500 rounded-full border border-white" />
            </button>

            <AnimatePresence>
              {showNotifications && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-2xl shadow-2xl shadow-slate-200/50 overflow-hidden z-50"
                >
                  <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">Incoming Alerts</h3>
                    <span className="text-[9px] bg-indigo-100 text-indigo-600 px-1.5 py-0.5 rounded font-bold">3 NEW</span>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {notifications.map((n) => (
                      <div key={n.id} className="p-4 border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors cursor-pointer group">
                        <div className="flex gap-3">
                          <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center shrink-0">
                            <CheckCircle2 className="w-4 h-4 text-indigo-500" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">{n.title}</p>
                            <p className="text-[10px] text-slate-400 font-medium">{n.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="p-3 bg-slate-50 text-center">
                    <button className="text-[10px] font-black uppercase tracking-widest text-indigo-600 hover:text-indigo-700">View All Command Center Logs</button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <div className="relative" ref={profileRef}>
            <button 
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2.5 pl-3 border-l border-slate-200 hover:opacity-80 transition-opacity"
            >
              <div className="text-right hidden sm:block">
                <p className="text-[11px] font-bold text-slate-900 leading-tight">{user.profile.name}</p>
                <p className="text-[9px] uppercase tracking-widest text-slate-400 font-bold italic">{user.role}</p>
              </div>
              <div className={cn(
                "w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center border shadow-sm transition-all",
                showProfileMenu ? "border-indigo-400 ring-2 ring-indigo-50" : "bg-slate-100 border-slate-200"
              )}>
                {user.profile.photo ? (
                  <img src={user.profile.photo} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <UserIcon className="w-4 h-4 text-slate-400" />
                )}
              </div>
            </button>

            <AnimatePresence>
              {showProfileMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-2xl shadow-slate-200/50 overflow-hidden z-50 p-1"
                >
                  <button className="w-full flex items-center gap-3 px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 hover:text-indigo-600 rounded-lg transition-all">
                    <UserIcon className="w-4 h-4" />
                    Security Profile
                  </button>
                  <button className="w-full flex items-center gap-3 px-3 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 hover:text-indigo-600 rounded-lg transition-all">
                    <Settings className="w-4 h-4" />
                    preferences
                  </button>
                  <div className="h-px bg-slate-100 my-1 mx-2" />
                  <button 
                    onClick={() => {
                      setShowProfileMenu(false);
                      onLogout?.();
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 text-xs font-bold text-red-500 hover:bg-red-50 rounded-lg transition-all"
                  >
                    <LogOut className="w-4 h-4" />
                    Terminate Session
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
}
