import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  ClipboardList, 
  BrainCircuit, 
  Settings, 
  LogOut, 
  BookOpen 
} from 'lucide-react';
import { cn } from '../../lib/utils';
import { TeacherView } from './TeacherDashboard';
import { StudentView } from '../student/StudentDashboard';

interface SidebarProps {
  activeView: string;
  onViewChange: (view: any) => void;
  onLogout: () => void;
  role: 'teacher' | 'student';
}

export default function Sidebar({ activeView, onViewChange, onLogout, role }: SidebarProps) {
  const teacherMenu = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'exams', label: 'Exams', icon: ClipboardList },
    { id: 'ai', label: 'AI Assistant', icon: BrainCircuit },
  ];

  const studentMenu = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tests', label: 'My Tests', icon: ClipboardList },
  ];

  const menu = role === 'teacher' ? teacherMenu : studentMenu;

  return (
    <aside className="w-56 h-full bg-indigo-950 text-indigo-300 flex flex-col shrink-0 border-r border-white/5">
      <div className="p-4 flex items-center gap-3">
        <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
          <BookOpen className="w-5 h-5 text-white" />
        </div>
        <div className="overflow-hidden">
          <h1 className="text-sm font-bold text-white truncate leading-tight tracking-tight font-display">Target Academy</h1>
          <p className="text-[9px] text-indigo-400 font-bold uppercase tracking-widest">OS v2.4</p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {menu.map((item) => (
          <button
            key={item.id}
            onClick={() => onViewChange(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 text-[11px] font-bold uppercase tracking-wider",
              activeView === item.id 
                ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" 
                : "hover:bg-white/5 hover:text-white"
            )}
          >
            <item.icon className={cn("w-3.5 h-3.5", activeView === item.id ? "text-white" : "text-indigo-400")} />
            {item.label}
          </button>
        ))}
      </nav>

      <div className="mt-auto p-4 border-t border-white/5 bg-black/10">
        <div className="space-y-1">
          <button
            onClick={() => onViewChange('settings')}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all text-[11px] font-bold uppercase tracking-wider",
              activeView === 'settings' ? "bg-white/10 text-white" : "hover:text-white text-indigo-400"
            )}
          >
            <Settings className="w-3.5 h-3.5" />
            Settings
          </button>
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all text-[11px] font-bold uppercase tracking-wider text-red-400 hover:bg-red-400/10"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </div>
    </aside>
  );
}
