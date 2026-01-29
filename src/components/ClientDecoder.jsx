import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Search, Lightbulb, BrainCircuit, ArrowRight, XCircle, CheckCircle } from 'lucide-react';

const ClientDecoder = () => {
    const [level, setLevel] = useState(0);
    const [score, setScore] = useState(0);
    const [showResult, setShowResult] = useState(null); // 'correct' | 'wrong'

    const puzzles = [
        {
            id: 1,
            client: "Real Estate Agent",
            message: "I want the website to feel more... premium. It feels too empty right now.",
            realMeaning: "They think 'White Space' = 'Wasted Space'. They want to see value for money.",
            options: [
                { text: "Add more photos and darker colors to make it look expensive.", isCorrect: true, feedback: "Correct! 'Premium' often means 'Rich' textures to non-designers." },
                { text: "Add more text to fill the empty space.", isCorrect: false, feedback: "No. Clutter looks cheap, not premium." },
                { text: "Explain that white space is modern luxury.", isCorrect: false, feedback: "Dangerous. You are arguing with their feeling. Show, don't argue." }
            ]
        },
        {
            id: 2,
            client: "Ecom Founder",
            message: "Can we make the logo bigger? Like, much bigger?",
            realMeaning: "They are insecure about their brand recognition. They want to be shouting who they are.",
            options: [
                { text: "Yes, I will make it take up half the screen.", isCorrect: false, feedback: "Malicious compliance. It will look bad and they will blame you." },
                { text: "I can increase it slightly, but let's also make the 'Buy' button brighter.", isCorrect: true, feedback: "Genius. You addressed the fear (not being seen) by focusing on the goal (Sales)." },
                { text: "No, that ruins the design hierarchy.", isCorrect: false, feedback: "Too rigid. You are acting like an artist, not a partner." }
            ]
        },
        {
            id: 3,
            client: "Tech Startup",
            message: "We need to launch this ASAP. Just get it done, don't worry about details.",
            realMeaning: "They are panicked. But if it breaks, they WILL blame you.",
            options: [
                { text: "Okay, shipping it now!", isCorrect: false, feedback: "Trap. 'Don't worry about details' is a lie. If it breaks, you die." },
                { text: "I will do a 'Fast Track' launch, but I need you to sign this waiver ignoring bugs.", isCorrect: false, feedback: "Too bureaucratic. Scared them off." },
                { text: "I'll cut the fancy animations to launch today, but the core features must be tested perfectly.", isCorrect: true, feedback: "Perfect. You cut 'Scope' (animations) not 'Quality' (testing)." }
            ]
        }
    ];

    const currentPuzzle = puzzles[level];
    const isFinished = level >= puzzles.length;

    const handleGuess = (isCorrect) => {
        if (showResult) return;
        setShowResult(isCorrect ? 'correct' : 'wrong');
        if (isCorrect) setScore(s => s + 1);
    };

    const nextLevel = () => {
        setShowResult(null);
        setLevel(l => l + 1);
    };

    return (
        <div className="max-w-4xl mx-auto p-4 md:p-8 pt-12 animate-fade-in h-[calc(100vh-2rem)] flex flex-col items-center">

            <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center p-3 bg-purple-500/10 text-purple-400 rounded-xl mb-4 shadow-[0_0_15px_rgba(168,85,247,0.2)]">
                    <BrainCircuit size={32} />
                </div>
                <h2 className="text-4xl font-black text-white mb-2">The Client Decoder</h2>
                <p className="text-slate-400">Clients speak in code. Can you translate what they <span className="text-purple-400 font-bold italic">really</span> mean?</p>
            </div>

            {!isFinished ? (
                <div className="w-full max-w-2xl">

                    {/* PROGRESS */}
                    <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 px-2">
                        <span>Case {level + 1} of {puzzles.length}</span>
                        <span>Score: {score}</span>
                    </div>

                    {/* MESSAGE CARD */}
                    <div className="bg-slate-900 border border-slate-700 rounded-2xl p-8 mb-6 relative overflow-hidden shadow-2xl">
                        <div className="flex items-start gap-4 mb-6">
                            <div className="w-12 h-12 rounded-full bg-slate-700 border-2 border-slate-600 flex items-center justify-center text-xl shrink-0">
                                👤
                            </div>
                            <div className="bg-[#0f172a] p-4 rounded-2xl rounded-tl-none border border-slate-700 text-lg leading-relaxed text-slate-200 shadow-inner">
                                "{currentPuzzle.message}"
                            </div>
                        </div>

                        <div className="flex justify-end items-center gap-2">
                            <span className="text-xs font-bold text-slate-500 uppercase">Incoming from:</span>
                            <span className="bg-blue-900/30 text-blue-300 text-xs font-bold px-2 py-1 rounded border border-blue-500/30">{currentPuzzle.client}</span>
                        </div>
                    </div>

                    {/* OPTIONS */}
                    <div className="space-y-3">
                        {currentPuzzle.options.map((option, i) => (
                            <button
                                key={i}
                                disabled={!!showResult}
                                onClick={() => handleGuess(option.isCorrect)}
                                className={`
                                    w-full text-left p-5 rounded-xl border-2 transition-all flex justify-between items-center group
                                    ${showResult
                                        ? option.isCorrect
                                            ? 'bg-green-500/10 border-green-500 text-green-100' // Show answer
                                            : showResult === 'wrong' && !option.isCorrect // If wrong, dim others
                                                ? 'opacity-50 border-transparent bg-slate-800'
                                                : 'bg-slate-800 border-slate-700 opacity-50'
                                        : 'bg-slate-800 border-slate-700 hover:border-purple-500 hover:bg-slate-700'
                                    }
                                `}
                            >
                                <span className="font-medium text-lg">{option.text}</span>
                                {showResult && option.isCorrect && <CheckCircle className="text-green-500 shrink-0" />}
                                {showResult === 'wrong' && !option.isCorrect && <div className="w-6" />}
                            </button>
                        ))}
                    </div>

                    {/* RESULT FEEDBACK */}
                    <AnimatePresence>
                        {showResult && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`mt-6 p-6 rounded-xl border ${showResult === 'correct' ? 'bg-green-900/20 border-green-500/50' : 'bg-red-900/20 border-red-500/50'}`}
                            >
                                <div className="flex items-start gap-4">
                                    <div className={`p-2 rounded-full ${showResult === 'correct' ? 'bg-green-500 text-slate-900' : 'bg-red-500 text-white'}`}>
                                        {showResult === 'correct' ? <Lightbulb size={24} /> : <XCircle size={24} />}
                                    </div>
                                    <div className="flex-1">
                                        <h4 className={`font-bold text-lg mb-1 ${showResult === 'correct' ? 'text-green-400' : 'text-red-400'}`}>
                                            {showResult === 'correct' ? 'Correct Analysis!' : 'Misunderstood!'}
                                        </h4>
                                        <p className="text-slate-300 mb-4">{currentPuzzle.options.find(o => o.isCorrect === (showResult === 'correct')).feedback}</p>

                                        <div className="bg-black/30 p-3 rounded-lg border border-slate-700/50">
                                            <span className="text-xs font-bold text-purple-400 uppercase block mb-1">True Meaning</span>
                                            <span className="text-sm italic text-slate-400">"{currentPuzzle.realMeaning}"</span>
                                        </div>
                                    </div>
                                </div>
                                <button onClick={nextLevel} className="w-full mt-4 bg-white text-slate-900 font-bold py-3 rounded-lg hover:bg-slate-200 transition">
                                    Next Case <ArrowRight size={16} className="inline ml-1" />
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>

                </div>
            ) : (
                <div className="text-center mt-10">
                    <div className="text-6xl mb-4">🔮</div>
                    <h3 className="text-3xl font-bold text-white mb-2">Decoder Training Complete</h3>
                    <p className="text-slate-400 mb-6">You scored {score}/{puzzles.length}. You are beginning to think like a Top 1% Freelancer.</p>
                    <button onClick={() => setLevel(0)} className="text-purple-400 hover:text-white underline">Replay</button>
                </div>
            )}

        </div>
    );
};

export default ClientDecoder;
