
import React, { useState } from 'react';
import { BookOpen, Trophy, Settings, Zap, Play, CheckCircle2, Lock, ChevronRight, MessageSquare, ArrowRight, Star, Layout, ClipboardCheck, PenTool, TrendingUp, CalendarCheck, Sword, BrainCircuit, Siren, MapPin, Briefcase, Sparkles, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';
import { curriculum, scenarios } from './data/curriculum';
import ScenarioPlayer from './components/ScenarioPlayer';
import QuizPlayer from './components/QuizPlayer';
import VoicePractice from './components/VoicePractice';
import WebBuilder from './components/WebBuilder';
import ChecklistTool from './components/ChecklistTool';
import JobScanner from './components/JobScanner';
import ScriptGen from './components/ScriptGen';
import IncomePlanner from './components/IncomePlanner';
import HabitTracker from './components/HabitTracker';
import RedPen from './components/RedPen';
import ObjectionDojo from './components/ObjectionDojo';
import ClientDecoder from './components/ClientDecoder';
import CrisisRoom from './components/CrisisRoom';
import CareerMap from './components/CareerMap';
import PortfolioMaker from './components/PortfolioMaker';
import MockInterview from './components/MockInterview';
import PromptMaster from './components/PromptMaster';

function App() {
  const [activeTab, setActiveTab] = useState('learn'); // learn, talk, builder, leaderboard, settings
  const [activeView, setActiveView] = useState('dashboard'); // dashboard, lesson
  const [activeLesson, setActiveLesson] = useState(null);

  // Simulated progress
  const completedLessons = ['1-1'];

  const handleLessonStart = (lesson) => {
    setActiveLesson(lesson);
    setActiveView('lesson');
  };

  const handleLessonComplete = () => {
    // In a real app, save progress here
    setActiveView('dashboard');
    setActiveLesson(null);
  };

  const renderContent = () => {
    // 1. TALK TAB
    if (activeTab === 'talk') {
      return (
        <div className="max-w-4xl mx-auto p-4 md:p-8 pt-12">
          <header className="mb-8 text-center md:text-left">
            <h2 className="text-3xl font-bold text-white mb-2">Speak with AI</h2>
            <p className="text-slate-400">Practice your pronunciation and confidence in a safe environment.</p>
          </header>
          <VoicePractice />
        </div>
      );
    }

    // 2. LEARN TAB (Default)
    if (activeView === 'dashboard') {
      return (
        <div className="max-w-4xl mx-auto p-4 md:p-8 pt-12 animate-fade-in">
          {/* Header */}
          <div className="text-center md:text-left mb-10">
            <h2 className="text-3xl font-bold text-white mb-2">My Course Path</h2>
            <p className="text-slate-400">Master English step-by-step. Start your Streak today!</p>
          </div>

          {/* Modules List */}
          <div className="space-y-12 relative">
            <div className="hidden md:block absolute left-8 top-10 bottom-0 w-1 bg-slate-800/50 rounded-full -z-10"></div>

            {curriculum.map((module, i) => (
              <div key={module.id} className="relative">
                <div className="mb-6 flex items-center gap-4">
                  <h3 className="text-2xl font-bold text-white bg-slate-900/80 backdrop-blur px-4 py-2 rounded-lg border border-slate-800 inline-block">
                    {module.title}
                  </h3>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {module.lessons.map(lesson => {
                    const isCompleted = completedLessons.includes(lesson.id);
                    const isLocked = i > 0 && !completedLessons.includes(`module-${i}-last`);

                    return (
                      <button
                        key={lesson.id}
                        onClick={() => handleLessonStart(lesson)}
                        className={`
                             group relative flex flex-col p-6 rounded-2xl text-left border-b-4 transition-all duration-200 transform hover:-translate-y-1 active:translate-y-0 active:border-b-0
                             ${isLocked
                            ? 'bg-slate-800 border-slate-900 text-slate-500 opacity-70 grayscale'
                            : isCompleted
                              ? 'bg-amber-400 border-amber-600 text-amber-900'
                              : 'bg-slate-700 border-slate-900 hover:bg-slate-600 text-slate-100'
                          }
                           `}
                      >
                        <div className="flex justify-between items-start w-full mb-4">
                          <div className="bg-black/10 p-2 rounded-lg">
                            {lesson.type === 'chat' ? <MessageSquare size={24} /> : lesson.type === 'scanner' ? <Zap size={24} className="text-yellow-400" /> : <BookOpen size={24} />}
                          </div>
                          {isCompleted && <div className="bg-white/20 p-1 rounded-full"><CheckCircle2 size={20} /></div>}
                        </div>

                        <h5 className="font-bold text-lg leading-tight mb-2">
                          {typeof lesson.title === 'object' ? lesson.title.en : lesson.title}
                        </h5>
                        <span className={`text-xs font-bold uppercase tracking-wider opacity-80 ${isCompleted ? 'text-amber-900' : 'text-slate-400'}`}>
                          {lesson.type === 'quiz' ? 'Vocabulary Quiz' : lesson.type === 'scanner' ? 'Job Analysis' : 'Conversation Practice'}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    } else {
      // 3. LESSON VIEW
      return (
        <div className="max-w-4xl mx-auto p-4 md:p-8 pt-6 h-full flex flex-col">
          <div className="mb-6 flex items-center justify-between">
            <button
              onClick={() => setActiveView('dashboard')}
              className="text-slate-400 hover:text-white flex items-center gap-2 px-4 py-2 hover:bg-slate-800 rounded-lg transition font-bold uppercase text-sm tracking-wide"
            >
              <ChevronRight className="rotate-180" size={16} /> Quit Lesson
            </button>
            <div className="text-slate-500 text-xs font-mono uppercase">
              Playing: {activeLesson?.title && (typeof activeLesson.title === 'object' ? activeLesson.title.en : activeLesson.title)}
            </div>
          </div>

          <div className="flex-1">
            {activeLesson?.type === 'quiz' ? (
              <QuizPlayer
                lesson={activeLesson}
                onComplete={handleLessonComplete}
                onBack={() => setActiveView('dashboard')}
              />
            ) : activeLesson?.type === 'chat' && activeLesson.scenarioId ? (
              <ScenarioPlayer
                scenario={scenarios[activeLesson.scenarioId]}
                onBack={() => setActiveView('dashboard')}
                onComplete={handleLessonComplete}
              />
            ) : activeLesson?.type === 'scanner' ? (
              <JobScanner
                lesson={activeLesson}
                onComplete={handleLessonComplete}
                onBack={() => setActiveView('dashboard')}
              />
            ) : (
              <div className="text-center p-20 text-slate-500">
                Content loading...
              </div>
            )}
          </div>
        </div>
      );
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 font-sans overflow-hidden">

      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 flex flex-col z-20 hidden md:flex">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-xl font-bold flex items-center gap-2 tracking-tight">
            <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center text-white shadow-lg shadow-green-500/20">
              <Star size={18} fill="currentColor" />
            </div>
            AI<span className="text-green-500">Marketers</span>
          </h1>
        </div>

        <nav className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-1">
          <SidebarItem
            icon={<BookOpen size={20} />}
            label="Learn"
            active={activeTab === 'learn'}
            onClick={() => { setActiveTab('learn'); setActiveView('dashboard'); }}
          />
          <SidebarItem
            icon={<MessageSquare size={20} />}
            label="Talk"
            active={activeTab === 'talk'}
            onClick={() => setActiveTab('talk')}
          />
          <SidebarItem
            icon={<Layout size={20} />}
            label="Web Builder"
            active={activeTab === 'builder'}
            onClick={() => setActiveTab('builder')}
          />
          <SidebarItem
            icon={<ClipboardCheck size={20} />}
            label="Tools"
            active={activeTab === 'tools'}
            onClick={() => setActiveTab('tools')}
          />
          <SidebarItem
            icon={<Briefcase size={20} />}
            label="Portfolio"
            active={activeTab === 'portfolio'}
            onClick={() => setActiveTab('portfolio')}
          />
          <SidebarItem
            icon={<PenTool size={20} />}
            label="Scripts"
            active={activeTab === 'scripts'}
            onClick={() => setActiveTab('scripts')}
          />
          <SidebarItem
            icon={<TrendingUp size={20} />}
            label="Income"
            active={activeTab === 'income'}
            onClick={() => setActiveTab('income')}
          />
          <SidebarItem
            icon={<CalendarCheck size={20} />}
            label="Tracker"
            active={activeTab === 'tracker'}
            onClick={() => setActiveTab('tracker')}
          />
          <SidebarItem
            icon={<Zap size={20} />}
            label="Red Pen"
            active={activeTab === 'game'}
            onClick={() => setActiveTab('game')}
          />
          <SidebarItem
            icon={<Sword size={20} />}
            label="Dojo"
            active={activeTab === 'dojo'}
            onClick={() => setActiveTab('dojo')}
          />
          <SidebarItem
            icon={<BrainCircuit size={20} />}
            label="Decoder"
            active={activeTab === 'decoder'}
            onClick={() => setActiveTab('decoder')}
          />
          <SidebarItem
            icon={<Siren size={20} />}
            label="Crisis"
            active={activeTab === 'crisis'}
            onClick={() => setActiveTab('crisis')}
          />
          <SidebarItem
            icon={<MessageSquare size={20} />} // Use MessageSquare for Chat
            label="Mock Chat"
            active={activeTab === 'chat'}
            onClick={() => setActiveTab('chat')}
          />
          <SidebarItem
            icon={<Terminal size={20} />} // Changed icon to Terminal
            label="Prompt Terminal"
            active={activeTab === 'prompt'}
            onClick={() => setActiveTab('prompt')}
          />
          <SidebarItem
            icon={<MapPin size={20} />}
            label="Roadmap"
            active={activeTab === 'roadmap'}
            onClick={() => setActiveTab('roadmap')}
          />
          <SidebarItem
            icon={<Trophy size={20} />}
            label="Leaderboard"
            active={activeTab === 'leaderboard'}
            onClick={() => setActiveTab('leaderboard')}
          />
          <SidebarItem
            icon={<Settings size={20} />}
            label="Settings"
            active={activeTab === 'settings'}
            onClick={() => setActiveTab('settings')}
          />
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-semibold text-slate-400 uppercase">Daily Goal</span>
              <span className="text-xs font-bold text-green-400">1/3</span>
            </div>
            <div className="w-full bg-slate-700 h-2 rounded-full overflow-hidden">
              <div className="bg-green-500 h-full w-[30%]"></div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto relative scroll-smooth bg-[#0f172a]">
        {(() => {
          switch (activeTab) {
            case 'builder': return <WebBuilder />;
            case 'tools': return <ChecklistTool />;
            case 'scripts': return <ScriptGen />;
            case 'income': return <IncomePlanner />;
            case 'tracker': return <HabitTracker />;
            case 'game': return <RedPen />;
            case 'dojo': return <ObjectionDojo />;
            case 'decoder': return <ClientDecoder />;
            case 'crisis': return <CrisisRoom />;
            case 'chat': return <MockInterview />;
            case 'prompt': return <PromptMaster />;
            case 'roadmap': return <CareerMap />;
            case 'portfolio': return <PortfolioMaker />;
            default: return renderContent();
          }
        })()}
      </main>
    </div>
  );
}

const SidebarItem = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`
      w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-colors mb-2
      ${active
        ? 'bg-slate-800 text-green-400 border border-slate-700 shadow-sm'
        : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800'}
    `}
  >
    {icon}
    {label}
  </button>
);

export default App;
