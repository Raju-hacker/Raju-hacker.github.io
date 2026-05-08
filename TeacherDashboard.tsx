import React, { useState, useEffect } from 'react';
import { User, Exam, Submission, UserRole } from './types';
import Login from './components/auth/Login';
import ProfileSetup from './components/auth/ProfileSetup';
import TeacherDashboard from './components/teacher/TeacherDashboard';
import StudentDashboard from './components/student/StudentDashboard';
import ExamEnvironment from './components/exam/ExamEnvironment';
import { Loader2 } from 'lucide-react';

// Initial Mock Data or Loading from LocalStorage
const INITIAL_STUDENTS: User[] = [
  {
    id: 's1',
    username: 'student1',
    password: 'password123',
    role: 'student',
    status: 'active',
    profile: { name: 'Aryan Rai', class: 'Class 10', setupComplete: true }
  }
];

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [students, setStudents] = useState<User[]>(INITIAL_STUDENTS);
  const [exams, setExams] = useState<Exam[]>([]);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeExamId, setActiveExamId] = useState<string | null>(null);

  useEffect(() => {
    // Load from local storage if available
    const savedStudents = localStorage.getItem('academy_students');
    const savedExams = localStorage.getItem('academy_exams');
    const savedSubmissions = localStorage.getItem('academy_submissions');

    if (savedStudents) setStudents(JSON.parse(savedStudents));
    if (savedExams) setExams(JSON.parse(savedExams));
    if (savedSubmissions) setSubmissions(JSON.parse(savedSubmissions));
    
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!loading) {
      localStorage.setItem('academy_students', JSON.stringify(students));
      localStorage.setItem('academy_exams', JSON.stringify(exams));
      localStorage.setItem('academy_submissions', JSON.stringify(submissions));
    }
  }, [students, exams, submissions, loading]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    // Persist login state briefly if needed
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveExamId(null);
  };

  const updateProfile = (updatedProfile: any) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, profile: { ...currentUser.profile, ...updatedProfile, setupComplete: true } };
    setCurrentUser(updatedUser);
    
    if (currentUser.role === 'student') {
      setStudents(prev => prev.map(s => s.id === currentUser.id ? updatedUser : s));
    }
  };

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (!currentUser) {
    return <Login onLogin={handleLogin} students={students} />;
  }

  if (!currentUser.profile.setupComplete) {
    return <ProfileSetup user={currentUser} onComplete={updateProfile} />;
  }

  if (activeExamId) {
    const exam = exams.find(e => e.id === activeExamId);
    if (exam) {
      return (
        <ExamEnvironment 
          exam={exam} 
          user={currentUser} 
          onComplete={(submission) => {
            setSubmissions(prev => [...prev, submission]);
            setActiveExamId(null);
          }}
          onCancel={() => setActiveExamId(null)}
        />
      );
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {currentUser.role === 'teacher' ? (
        <TeacherDashboard 
          user={currentUser} 
          onLogout={handleLogout}
          students={students}
          setStudents={setStudents}
          exams={exams}
          setExams={setExams}
          submissions={submissions}
        />
      ) : (
        <StudentDashboard 
          user={currentUser} 
          onLogout={handleLogout}
          exams={exams}
          submissions={submissions}
          onStartExam={(id) => setActiveExamId(id)}
        />
      )}
    </div>
  );
}
