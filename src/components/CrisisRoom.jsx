import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Siren, AlertTriangle, ShieldAlert, CheckCircle, XCircle, Terminal, RefreshCw } from 'lucide-react';

const CrisisRoom = () => {
    // STATE
    const [gameState, setGameState] = useState('intro'); // intro, playing, result
    const [panicLevel, setPanicLevel] = useState(50); // 0-100
    const [trustLevel, setTrustLevel] = useState(50); // 0-100
    const [step, setStep] = useState(0);
    const [log, setLog] = useState([]); // History of choices

    // SCENARIO: The Deleted Database
    const scenario = {
        title: "The Friday Deploy Disaster",
        brief: "It is Friday, 4:45 PM. You just deployed a small CSS fix to your biggest client's live store. Suddenly, their phone rings. The site is DOWN. It's a blank white screen. You are at a friend's birthday dinner.",
        steps: [
            {
                id: 0,
                question: "The client texts: 'THE SITE IS GONE! WHAT HAPPENED???'",
                options: [
                    {
                        text: "Ignore it for 20 mins. You need to think.",
                        panic: +20, trust: -30,
                        result: "Silence is deadly. The client is now calling your personal number in a rage."
                    },
                    {
                        text: "Reply immediately: 'I am checking right now. Give me 5 mins.'",
                        panic: -10, trust: +10,
                        result: "Good. You bought time. Now you need to act."
                    },
                    {
                        text: "Reply: 'It wasn't me! Maybe the server crashed?'",
                        panic: +10, trust: -40,
                        result: "Lying when you just deployed? They know it was you. Trust is plummeting."
                    }
                ]
            },
            {
                id: 1,
                question: "You check your laptop. You accidentally deleted the 'index.php' file instead of 'style.css'. It's gone. You don't have a backup.",
                options: [
                    {
                        text: "Tell the client: 'Server glitch. I am fixing it.'",
                        panic: 0, trust: -20,
                        result: "You are digging a deeper hole. Lying about the cause prevents them from helping."
                    },
                    {
                        text: "Panic and start Googling 'how to recover deleted files cpanel'.",
                        panic: +30, trust: 0,
                        result: "You are wasting time. You are spiraling."
                    },
                    {
                        text: "Contact the Hosting Support immediately. Ask for a rollback.",
                        panic: -20, trust: +10,
                        result: "Smart move. Hosting support says they have a backup from 1 hour ago."
                    }
                ]
            },
            {
                id: 2,
                question: "Support is restoring the backup. It will take 30 minutes. The client is asking for an update.",
                options: [
                    {
                        text: "Say nothing until it's fixed.",
                        panic: +10, trust: -10,
                        result: "The client is sitting in the dark, imagining the worst."
                    },
                    {
                        text: "Tell the truth: 'I made a mistake. Hosting is restoring it. Back in 30 mins.'",
                        panic: -10, trust: +30,
                        result: "Honesty is scary, but unmatched. They respect you owning it."
                    },
                    {
                        text: "Blame the hosting company.",
                        panic: 0, trust: -20,
                        result: "Passing the buck is weak. Leaders take responsibility."
                    }
                ]
            }
        ]
    };

    const handleChoice = (option) => {
        // Update stats
        const newPanic = Math.max(0, Math.min(100, panicLevel + option.panic));
        const newTrust = Math.max(0, Math.min(100, trustLevel + option.trust));
        setPanicLevel(newPanic);
        setTrustLevel(newTrust);

        // Log
        setLog([...log, {
            step: step + 1,
            choice: option.text,
            result: option.result,
            stats: { p: option.panic, t: option.trust }
        }]);

        // Next
        if (newTrust <= 0) {
            setGameState('fired');
        } else if (step >= scenario.steps.length - 1) {
            // End
            setGameState('result');
        } else {
            setStep(s => s + 1);
        }
    };

    const reset = () => {
        setGameState('intro');
        setPanicLevel(50);
        setTrustLevel(50);
        setStep(0);
        setLog([]);
    };

    // RENDER HELPERS
    const getGrade = () => {
        if (trustLevel >= 80) return { grade: 'S', title: 'Crisis Expert', color: 'text-green-500', msg: 'You turned a disaster into a trust-building moment.' };
        if (trustLevel >= 50) return { grade: 'B', title: 'Survivor', color: 'text-blue-500', msg: 'You survived, but the client is shaky.' };
        return { grade: 'F', title: 'Fired', color: 'text-red-500', msg: 'You lost the client trust completely.' };
    };

    return (
        <div className="max-w-4xl mx-auto p-4 md:p-8 pt-12 animate-fade-in h-[calc(100vh-2rem)] flex flex-col">

            {/* HEADER */}
            <header className="mb-8 flex items-center gap-4">
                <div className="bg-red-500/20 p-3 rounded-xl text-red-500">
                    <Siren size={32} />
                </div>
                <div>
                    <h2 className="text-3xl font-black text-white uppercase tracking-wider">Crisis Room</h2>
                    <p className="text-slate-400">Simulation Mode: <span className="text-red-400 font-bold">Live Incident</span></p>
                </div>
            </header>

            {/* GAME CONTAINER */}
            <div className="flex-1 bg-black border border-slate-800 rounded-2xl overflow-hidden relative shadow-2xl flex flex-col font-mono">

                {/* SCANLINES EFFECT */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-0 pointer-events-none bg-[length:100%_2px,3px_100%] opacity-20"></div>

                {/* GAME STATES */}
                {gameState === 'intro' && (
                    <div className="flex-1 flex flex-col items-center justify-center p-12 text-center z-10">
                        <AlertTriangle size={64} className="text-red-500 mb-6 animate-pulse" />
                        <h3 className="text-2xl font-bold text-white mb-4">{scenario.title}</h3>
                        <p className="text-slate-400 mb-8 leading-relaxed max-w-lg mx-auto">{scenario.brief}</p>
                        <button
                            onClick={() => setGameState('playing')}
                            className="bg-red-600 hover:bg-red-500 text-white px-8 py-3 rounded-lg font-bold uppercase tracking-widest transition shadow-[0_0_20px_rgba(220,38,38,0.4)]"
                        >
                            Start Simulation
                        </button>
                    </div>
                )}

                {gameState === 'playing' && (
                    <div className="flex-1 flex flex-col z-10">
                        {/* STATS BAR */}
                        <div className="h-16 border-b border-slate-800 flex items-center justify-between px-8 bg-slate-900/50">
                            <div className="flex items-center gap-4">
                                <span className="text-xs font-bold text-slate-500 uppercase">Trust Level</span>
                                <div className="w-32 h-2 bg-slate-800 rounded-full overflow-hidden">
                                    <motion.div
                                        animate={{ width: `${trustLevel}%` }}
                                        className={`h-full ${trustLevel > 50 ? 'bg-green-500' : 'bg-red-500'}`}
                                    />
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="text-xs font-bold text-slate-500 uppercase">Panic Level</span>
                                <div className="w-32 h-2 bg-slate-800 rounded-full overflow-hidden">
                                    <motion.div
                                        animate={{ width: `${panicLevel}%` }}
                                        className="h-full bg-orange-500"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* CONTENT */}
                        <div className="flex-1 p-8 overflow-y-auto">
                            {/* LOG */}
                            <div className="space-y-6 mb-8">
                                {log.map((entry, i) => (
                                    <div key={i} className="opacity-60 text-sm">
                                        <div className="text-green-500 mb-1">&gt; {entry.choice}</div>
                                        <div className="text-slate-400 italic pl-4 border-l-2 border-slate-800">{entry.result}</div>
                                    </div>
                                ))}
                            </div>

                            {/* CURRENT STEP */}
                            <motion.div
                                key={step}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-slate-900/80 border border-slate-700 p-6 rounded-xl"
                            >
                                <div className="flex items-start gap-4 mb-6">
                                    <Terminal className="text-red-500 shrink-0 mt-1" />
                                    <p className="text-lg text-white leading-relaxed">{scenario.steps[step].question}</p>
                                </div>

                                <div className="grid gap-3">
                                    {scenario.steps[step].options.map((opt, i) => (
                                        <button
                                            key={i}
                                            onClick={() => handleChoice(opt)}
                                            className="text-left p-4 bg-black border border-slate-800 hover:border-red-500 hover:bg-red-900/10 text-slate-300 hover:text-white rounded-lg transition font-mono text-sm group"
                                        >
                                            <span className="text-slate-600 group-hover:text-red-500 mr-3">[{i + 1}]</span>
                                            {opt.text}
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        </div>
                    </div>
                )}

                {(gameState === 'result' || gameState === 'fired') && (
                    <div className="flex-1 flex flex-col items-center justify-center p-12 text-center z-10 bg-slate-900/90 backdrop-blur-sm">
                        {gameState === 'fired' ? (
                            <div className="flex flex-col items-center">
                                <XCircle size={80} className="text-red-500 mb-4" />
                                <h1 className="text-5xl font-black text-white mb-2">FIRED</h1>
                                <p className="text-slate-400 mb-8">You lost the client's trust completely.</p>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center">
                                <div className={`text-8xl font-black mb-2 ${getGrade().color}`}>{getGrade().grade}</div>
                                <h2 className="text-2xl font-bold text-white mb-2">{getGrade().title}</h2>
                                <p className="text-slate-400 mb-8 max-w-md">{getGrade().msg}</p>
                            </div>
                        )}

                        <div className="flex gap-4">
                            <div className="bg-slate-800 p-4 rounded-xl text-center min-w-[100px]">
                                <div className="text-xs text-slate-500 uppercase font-bold">Final Trust</div>
                                <div className={`text-2xl font-bold ${trustLevel > 50 ? 'text-green-500' : 'text-red-500'}`}>{trustLevel}%</div>
                            </div>
                            <div className="bg-slate-800 p-4 rounded-xl text-center min-w-[100px]">
                                <div className="text-xs text-slate-500 uppercase font-bold">Panic</div>
                                <div className="text-2xl font-bold text-orange-500">{panicLevel}%</div>
                            </div>
                        </div>

                        <button onClick={reset} className="mt-8 text-slate-400 hover:text-white flex items-center gap-2">
                            <RefreshCw size={16} /> Try Again
                        </button>
                    </div>
                )}

            </div>
        </div>
    );
};

export default CrisisRoom;
