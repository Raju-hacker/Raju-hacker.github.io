import React, { useState } from 'react';
import { User, Exam, Submission } from '../../types';
import Sidebar from './Sidebar';
import Header from '../ui/Header';
import TeacherOverview from './TeacherOverview';
import StudentManager from './StudentManager';
import ExamScheduler from './ExamScheduler';
import AIAssistant from './AIAssistant';
import ProfileSettings from '../ui/ProfileSettings';

interface TeacherDashboardProps {
  user: User;
  onLogout: () => void;
  students: User[];
  setStudents: React.Dispatch<React.SetStateAction<User[]>>;
  exams: Exam[];
  setExams: React.Dispatch<React.SetStateAction<Exam[]>>;
  submissions: Submission[];
}

export type TeacherView = 'overview' | 'students' | 'exams' | 'ai' | 'settings';

export default function TeacherDashboard({ 
  user, 
  onLogout, 
  students, 
  setStudents, 
  exams, 
  setExams,
  submissions 
}: TeacherDashboardProps) {
  const [activeView, setActiveView] = useState<TeacherView>('overview');

  const renderView = () => {
    switch (activeView) {
      case 'overview':
        return <TeacherOverview exams={exams} students={students} submissions={submissions} />;
      case 'students':
        return <StudentManager students={students} setStudents={setStudents} />;
      case 'exams':
        return <ExamScheduler exams={exams} setExams={setExams} submissions={submissions} />;
      case 'ai':
        return <AIAssistant setExams={setExams} onNavigateExams={() => setActiveView('exams')} />;
      case 'settings':
        return <ProfileSettings user={user} onLogout={onLogout} />;
      default:
        return <TeacherOverview exams={exams} students={students} submissions={submissions} />;
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Sidebar 
        activeView={activeView} 
        onViewChange={setActiveView} 
        onLogout={onLogout} 
        role="teacher" 
      />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          user={user} 
          title={activeView.charAt(0).toUpperCase() + activeView.slice(1)} 
          onLogout={onLogout}
        />
        
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-7xl mx-auto">
            {renderView()}
          </div>
        </main>
      </div>
    </div>
  );
}
