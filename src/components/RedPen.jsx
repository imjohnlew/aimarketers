import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PenTool, Check, X, RefreshCw, AlertCircle, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

const RedPen = () => {
    // SCENARIOS DATA
    const levels = [
        {
            id: 1,
            title: "Cold Email (Beginner)",
            description: "Fix the needy and robotic language.",
            content: [
                { text: "Dear Sir/Madam, ", type: 'error', fix: "Hi [Name],", reason: "Too formal. Shows you didn't research them." },
                { text: "I saw your job post and ", type: 'neutral' },
                { text: "I really need this job. ", type: 'error', fix: "I think I'm a great fit. ", reason: "Desperate. Focus on value, not your needs." },
                { text: "I have 5 years experience. ", type: 'neutral' },
                { text: "Please give me a chance.", type: 'error', fix: "Do you have time for a quick chat?", reason: "Begging. Use a Call to Action (CTA) instead." }
            ]
        },
        {
            id: 2,
            title: "The Late Delivery (Intermediate)",
            description: "Turn excuses into professionalism.",
            content: [
                { text: "Hey, ", type: 'neutral' },
                { text: "I can't send the files today. ", type: 'error', fix: "I've hit a small delay. ", reason: "Negative. Soften the blow first." },
                { text: "My internet is broken. ", type: 'error', fix: "I'm finalizing the quality checks. ", reason: "Nobody cares about your internet. Focus on quality." },
                { text: "I will send it ", type: 'neutral' },
                { text: "when it comes back.", type: 'error', fix: "by tomorrow morning. Thanks for your patience.", reason: "Vague. Give a specific new deadline." }
            ]
        },
        {
            id: 3,
            title: "Price Negotiation (Advanced)",
            description: "Stop lowering your value.",
            content: [
                { text: "I understand $1000 is too high. ", type: 'neutral' },
                { text: "I can do it for $500. ", type: 'error', fix: "I can remove the animation scope to fit your budget. ", reason: "Never discount without removing work (Scope)." },
                { text: "Is that okay? ", type: 'error', fix: "Would that work for you?", reason: "Weak. Lead the conversation." },
                { text: "If not, I can go lower.", type: 'error', fix: "[DELETE]", reason: "Suicide. Never negotiate against yourself." }
            ]
        }
    ];

    const [currentLevel, setCurrentLevel] = useState(0);
    const [fixedIndices, setFixedIndices] = useState([]); // Array of indexes that have been fixed
    const [selectedError, setSelectedError] = useState(null); // { index, fix, reason }

    // Helper to check if level is complete
    const errorsInLevel = levels[currentLevel].content.map((c, i) => c.type === 'error' ? i : -1).filter(i => i !== -1);
    const isLevelComplete = errorsInLevel.every(i => fixedIndices.includes(i));

    const handleSegmentClick = (segment, index) => {
        if (segment.type === 'neutral' || fixedIndices.includes(index)) return;

        setSelectedError({ index, ...segment });
    };

    const applyFix = () => {
        if (!selectedError) return;

        const newFixed = [...fixedIndices, selectedError.index];
        setFixedIndices(newFixed);
        setSelectedError(null);

        // Check completion
        const allFixed = errorsInLevel.every(i => newFixed.includes(i));
        if (allFixed) {
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                colors: ['#ef4444', '#ffffff'] // Red and white for "Red Pen"
            });
        }
    };

    const nextLevel = () => {
        setCurrentLevel(prev => (prev + 1) % levels.length);
        setFixedIndices([]);
        setSelectedError(null);
    };

    return (
        <div className="max-w-5xl mx-auto p-4 md:p-8 pt-12 animate-fade-in h-[calc(100vh-2rem)] flex flex-col items-center">

            <div className="text-center mb-10 max-w-2xl">
                <div className="inline-flex items-center justify-center p-3 bg-red-500/10 text-red-500 rounded-xl mb-4 shadow-[0_0_15px_rgba(239,68,68,0.2)]">
                    <PenTool size={32} />
                </div>
                <h2 className="text-4xl font-black text-white mb-2 tracking-tight">The Red Pen Editor</h2>
                <p className="text-slate-400 text-lg">Click the <span className="text-red-400 font-bold underline decoration-wavy">bad habits</span> to fix them.</p>
            </div>

            {/* GAME AREA */}
            <div className="w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden relative flex flex-col min-h-[400px]">

                {/* TOOLBAR */}
                <div className="bg-slate-950 p-6 border-b border-slate-800 flex justify-between items-center">
                    <div>
                        <span className="text-xs font-bold text-red-500 uppercase tracking-widest">Level {currentLevel + 1}</span>
                        <h3 className="text-xl font-bold text-white">{levels[currentLevel].title}</h3>
                    </div>
                    <div className="flex gap-1">
                        {levels.map((_, i) => (
                            <div key={i} className={`h-2 w-8 rounded-full transition-all ${i === currentLevel ? 'bg-red-500' : i < currentLevel ? 'bg-slate-700' : 'bg-slate-800'}`} />
                        ))}
                    </div>
                </div>

                {/* EMAIL CANVAS */}
                <div className="p-8 md:p-12 font-serif text-2xl leading-relaxed text-slate-300 flex-1 relative bg-[#0f1115]">
                    {levels[currentLevel].content.map((segment, index) => {
                        const isFixed = fixedIndices.includes(index);
                        const isError = segment.type === 'error';

                        return (
                            <span
                                key={index}
                                onClick={() => handleSegmentClick(segment, index)}
                                className={`
                                    transition-all duration-300 inline-block px-1 rounded cursor-pointer relative
                                    ${isFixed
                                        ? 'text-green-400 font-bold bg-green-500/10'
                                        : isError
                                            ? 'hover:bg-red-500/20 hover:text-red-200 decoration-red-500/50 underline decoration-2 decoration-wavy'
                                            : ''}
                                `}
                            >
                                {isFixed ? segment.fix : segment.text}

                                {/* CLICK HINT FOR ERROR */}
                                {!isFixed && isError && (
                                    <span className="absolute -top-1 -right-1 flex h-2 w-2">
                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                                    </span>
                                )}
                            </span>
                        );
                    })}
                </div>

                {/* OVERLAY: FIX MENU */}
                <AnimatePresence>
                    {selectedError && (
                        <motion.div
                            initial={{ y: 100, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 100, opacity: 0 }}
                            className="absolute bottom-0 left-0 right-0 bg-slate-800 border-t border-slate-700 p-6 shadow-2xl z-20"
                        >
                            <div className="flex gap-6 items-start">
                                <div className="bg-red-500/20 p-3 rounded-full text-red-500 shrink-0">
                                    <AlertCircle size={24} />
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-red-400 font-bold uppercase text-xs mb-1">Problem: {selectedError.reason}</h4>
                                    <div className="text-slate-400 line-through text-sm mb-2 opacity-60">"{selectedError.text}"</div>
                                    <div className="text-green-400 font-bold text-xl flex items-center gap-2">
                                        <ArrowRight size={18} /> "{selectedError.fix}"
                                    </div>
                                </div>
                                <button
                                    onClick={applyFix}
                                    className="bg-green-500 hover:bg-green-400 text-slate-900 px-6 py-3 rounded-xl font-bold transition shadow-lg shadow-green-900/20 flex items-center gap-2"
                                >
                                    <Check size={18} /> Fix It
                                </button>
                                <button
                                    onClick={() => setSelectedError(null)}
                                    className="p-3 text-slate-500 hover:text-white"
                                >
                                    <X size={24} />
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* LEVEL COMPLETE OVERLAY */}
                {isLevelComplete && (
                    <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-sm z-30 flex items-center justify-center p-8 animate-in fade-in duration-500">
                        <div className="text-center">
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center text-slate-900 mx-auto mb-6 shadow-[0_0_50px_rgba(34,197,94,0.4)]"
                            >
                                <Check size={48} strokeWidth={4} />
                            </motion.div>
                            <h2 className="text-4xl font-black text-white mb-2">Excellent!</h2>
                            <p className="text-slate-400 mb-8 max-w-sm mx-auto">You've cleaned up the text. It's now professional, confident, and ready to send.</p>
                            <button
                                onClick={nextLevel}
                                className="bg-white text-slate-900 px-10 py-4 rounded-full font-bold text-lg hover:scale-105 transition shadow-xl flex items-center gap-2 mx-auto"
                            >
                                Next Challenge <ArrowRight size={20} />
                            </button>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
};

export default RedPen;
