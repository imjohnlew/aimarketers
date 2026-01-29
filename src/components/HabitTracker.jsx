import React, { useState, useEffect } from 'react';
import { CheckCircle2, Circle, Plus, Trash2, Calendar, Flame, Trophy, Target, ArrowRight, BarChart3, ChevronLeft, ChevronRight, Edit3, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';

const HabitTracker = () => {
    // --- STATE ---
    const [date, setDate] = useState(new Date());
    const [habits, setHabits] = useState(() => {
        const saved = localStorage.getItem('mastery_habits');
        return saved ? JSON.parse(saved) : [
            { id: 1, text: "Send 5 Proposals (Upwork/Email)", completed: false, category: 'business', streak: 12 },
            { id: 2, text: "Check new job posts (feed)", completed: false, category: 'business', streak: 5 },
            { id: 3, text: "Practice English (1 Lesson)", completed: false, category: 'learning', streak: 3 },
            { id: 4, text: "No social media before 12 PM", completed: true, category: 'health', streak: 20 }
        ];
    });
    const [mainGoal, setMainGoal] = useState(() => localStorage.getItem('mastery_goal') || "Land my first $1000 client");
    const [newHabit, setNewHabit] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [editText, setEditText] = useState('');
    const [viewMode, setViewMode] = useState('today'); // 'today' or 'stats'

    // --- EFFECTS ---
    useEffect(() => {
        localStorage.setItem('mastery_habits', JSON.stringify(habits));
    }, [habits]);

    useEffect(() => {
        localStorage.setItem('mastery_goal', mainGoal);
    }, [mainGoal]);

    // Check for day change (Auto-Reset logic mock)
    useEffect(() => {
        const lastLogin = localStorage.getItem('mastery_last_login');
        const today = new Date().toDateString();

        if (lastLogin !== today) {
            // It's a new day! In a real app, we'd archive yesterday's data.
            // For now, we just reset the 'completed' status but keep streaks if they were done?
            // tailored for demo: stick to current state to avoid confusion during testing.
            localStorage.setItem('mastery_last_login', today);
        }
    }, []);

    const progress = Math.round((habits.filter(h => h.completed).length / habits.length) * 100) || 0;

    useEffect(() => {
        if (progress === 100) {
            confetti({ particleCount: 150, spread: 60, origin: { y: 0.7 } });
        }
    }, [progress]);

    // --- ACTIONS ---
    const toggleHabit = (id) => {
        setHabits(habits.map(h =>
            h.id === id ? { ...h, completed: !h.completed, streak: h.completed ? h.streak : h.streak + 1 } : h
        ));
    };

    const addHabit = (e) => {
        e.preventDefault();
        if (!newHabit.trim()) return;
        const newItem = {
            id: Date.now(),
            text: newHabit,
            completed: false,
            category: 'custom',
            streak: 0
        };
        setHabits([...habits, newItem]);
        setNewHabit('');
    };

    const deleteHabit = (id) => {
        if (confirm('Delete this habit?')) {
            setHabits(habits.filter(h => h.id !== id));
        }
    };

    const startEdit = (habit) => {
        setEditingId(habit.id);
        setEditText(habit.text);
    };

    const saveEdit = () => {
        setHabits(habits.map(h => h.id === editingId ? { ...h, text: editText } : h));
        setEditingId(null);
    };

    // --- WEEKLY STATS MOCK ---
    // In a real app, this comes from a database of past logs.
    const weeklyData = [
        { day: 'M', val: 80 }, { day: 'T', val: 100 }, { day: 'W', val: 60 },
        { day: 'T', val: 90 }, { day: 'F', val: 40 }, { day: 'S', val: 100 }, { day: 'S', val: progress }
    ];

    return (
        <div className="max-w-5xl mx-auto p-6 md:p-8 pt-10 h-[calc(100vh-2rem)] flex flex-col xl:flex-row gap-8 animate-fade-in">

            {/* LEFT COLUMN: DASHBOARD & STATS */}
            <div className="w-full xl:w-80 flex flex-col gap-6 shrink-0">

                {/* DATE CARD */}
                <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 text-center shadow-lg">
                    <h2 className="text-4xl font-black text-white mb-1">{date.getDate()}</h2>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">
                        {date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                    </p>
                    <div className="mt-4 pt-4 border-t border-slate-800 flex justify-between items-center text-sm font-medium">
                        <span className="text-slate-500">{date.toLocaleDateString('en-US', { weekday: 'long' })}</span>
                        <span className="text-green-500 flex items-center gap-1"><Flame size={14} fill="currentColor" /> Day 12</span>
                    </div>
                </div>

                {/* PROGRESS RING */}
                <div className="bg-blue-600 rounded-2xl p-6 text-white relative overflow-hidden shadow-xl group">
                    <div className="relative z-10">
                        <div className="flex justify-between items-start mb-2">
                            <span className="font-bold text-blue-200">Daily Completion</span>
                            <Trophy size={20} className="text-yellow-300" />
                        </div>
                        <div className="text-5xl font-black tracking-tighter mb-1">
                            {progress}%
                        </div>
                        <p className="text-xs text-blue-200 font-medium opacity-80">
                            {progress === 100 ? "All Done! Amazing!" : `${habits.filter(h => !h.completed).length} tasks remaining`}
                        </p>
                    </div>
                    {/* Background decoration */}
                    <div className="absolute -right-4 -bottom-4 opacity-20 transform rotate-12 group-hover:scale-110 transition duration-500">
                        <CheckCircle2 size={120} />
                    </div>
                </div>

                {/* MINI STATS */}
                <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 flex-1">
                    <h3 className="text-xs font-bold text-slate-500 uppercase mb-4 flex items-center gap-2">
                        <BarChart3 size={14} /> Weekly Performance
                    </h3>
                    <div className="flex h-32 items-end justify-between gap-2">
                        {weeklyData.map((d, i) => (
                            <div key={i} className="flex flex-col items-center gap-2 w-full">
                                <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: `${d.val}%` }}
                                    className={`w-full rounded-t-sm transition-all ${d.val === 100 ? 'bg-green-500' : 'bg-slate-700'}`}
                                />
                                <span className="text-[10px] font-bold text-slate-500">{d.day}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* RIGHT COLUMN: TASK LIST */}
            <div className="flex-1 flex flex-col bg-slate-900/50 rounded-3xl border border-slate-800 overflow-hidden shadow-2xl relative">

                {/* TOOLBAR */}
                <div className="p-6 bg-slate-900 border-b border-slate-800 flex justify-between items-center z-20">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
                            <Target size={20} />
                        </div>
                        <div>
                            <input
                                value={mainGoal}
                                onChange={(e) => setMainGoal(e.target.value)}
                                className="bg-transparent text-white font-bold block w-full focus:outline-none placeholder-slate-600 focus:underline decoration-slate-600 underline-offset-4"
                                placeholder="Set your main goal..."
                            />
                            <span className="text-xs text-slate-500 font-medium">Your Daily Focus</span>
                        </div>
                    </div>
                    <button onClick={() => setViewMode(viewMode === 'today' ? 'stats' : 'today')} className="text-slate-500 hover:text-white transition">
                        {viewMode === 'today' ? <BarChart3 size={20} /> : <Calendar size={20} />}
                    </button>
                </div>

                {/* LIST CONTENT */}
                <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-3 relative z-10">

                    {/* CATEGORY HEADERS COULD GO HERE, BUT FLAT LIST IS OFTEN BETTER FOR DAILIES */}

                    <AnimatePresence>
                        {habits.map(habit => (
                            <motion.div
                                key={habit.id}
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, height: 0 }}
                                className={`
                                    group relative flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300
                                    ${habit.completed
                                        ? 'bg-slate-900/30 border-transparent opacity-50 grayscale-[0.5]'
                                        : 'bg-slate-800 border-slate-700 shadow-md hover:border-slate-600 hover:shadow-lg hover:-translate-y-0.5'
                                    }
                                `}
                            >
                                {/* CHECKBOX */}
                                <button
                                    onClick={() => toggleHabit(habit.id)}
                                    className={`
                                        w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 shrink-0
                                        ${habit.completed
                                            ? 'bg-green-500 text-slate-900 shadow-[0_0_15px_rgba(34,197,94,0.5)]'
                                            : 'bg-slate-950 border-2 border-slate-600 hover:border-green-500 text-transparent'}
                                    `}
                                >
                                    <CheckCircle2 size={18} />
                                </button>

                                {/* TEXT CONTENT */}
                                <div className="flex-1 min-w-0">
                                    {editingId === habit.id ? (
                                        <form onSubmit={(e) => { e.preventDefault(); saveEdit(); }} className="flex gap-2">
                                            <input
                                                autoFocus
                                                value={editText}
                                                onChange={(e) => setEditText(e.target.value)}
                                                className="bg-slate-950 text-white p-1 rounded w-full border border-blue-500 focus:outline-none"
                                            />
                                            <button type="submit" className="text-green-500 hover:text-green-400"><CheckCircle2 size={18} /></button>
                                            <button type="button" onClick={() => setEditingId(null)} className="text-red-500 hover:text-red-400"><X size={18} /></button>
                                        </form>
                                    ) : (
                                        <div onClick={() => startEdit(habit)}>
                                            <h4 className={`font-bold text-lg cursor-pointer ${habit.completed ? 'text-slate-400 line-through decoration-2 decoration-slate-600' : 'text-slate-100'}`}>
                                                {habit.text}
                                            </h4>
                                            <div className="flex items-center gap-3 mt-1">
                                                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${habit.category === 'business' ? 'bg-blue-500/10 text-blue-400' :
                                                        habit.category === 'learning' ? 'bg-purple-500/10 text-purple-400' :
                                                            habit.category === 'health' ? 'bg-green-500/10 text-green-400' :
                                                                'bg-slate-700/50 text-slate-400'
                                                    }`}>
                                                    {habit.category}
                                                </span>
                                                {habit.streak > 0 && (
                                                    <span className="text-[10px] font-bold text-orange-400 flex items-center gap-1">
                                                        <Flame size={10} fill="currentColor" /> {habit.streak} day streak
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* ACTIONS (Hover) */}
                                <div className="hidden group-hover:flex items-center gap-1">
                                    <button onClick={() => startEdit(habit)} className="p-2 text-slate-500 hover:text-blue-400 hover:bg-slate-700/50 rounded-lg transition">
                                        <Edit3 size={16} />
                                    </button>
                                    <button onClick={() => deleteHabit(habit.id)} className="p-2 text-slate-500 hover:text-red-400 hover:bg-slate-700/50 rounded-lg transition">
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {habits.length === 0 && (
                        <div className="text-center p-12 opacity-50 grayscale">
                            <Trophy size={48} className="mx-auto mb-4 text-slate-600" />
                            <p className="text-slate-400">No habits set. Start building your system!</p>
                        </div>
                    )}
                </div>

                {/* ADD BUTTON */}
                <form onSubmit={addHabit} className="p-4 bg-slate-900 border-t border-slate-800 flex gap-4">
                    <input
                        value={newHabit}
                        onChange={(e) => setNewHabit(e.target.value)}
                        placeholder="Add a new daily habit..."
                        className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-5 py-3 text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition shadow-inner"
                    />
                    <button
                        type="submit"
                        disabled={!newHabit.trim()}
                        className="bg-blue-600 hover:bg-blue-500 text-white rounded-xl px-6 font-bold transition shadow-lg shadow-blue-900/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                        <Plus size={20} /> <span className="hidden sm:inline">Add</span>
                    </button>
                </form>

            </div>

        </div>
    );
};

export default HabitTracker;
