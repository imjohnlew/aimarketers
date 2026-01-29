import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Terminal, CheckCircle2, AlertCircle, Play, Cpu, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

const PromptMaster = () => {
    const [level, setLevel] = useState(0);
    const [prompt, setPrompt] = useState('');
    const [feedback, setFeedback] = useState([]);
    const [isSimulating, setIsSimulating] = useState(false);
    const [simulationResult, setSimulationResult] = useState('');

    const challenges = [
        {
            id: 1,
            title: "The Content Calendar",
            brief: "A client needs a month of posts for their 'Vegan Bakery'. They need it organized in a table.",
            hints: "Don't just ask for ideas. Define the ROLE, the TOPIC, and the FORMAT.",
            checks: [
                { id: 'persona', label: "Define Persona (e.g. 'Act as...')", regex: /act as|you are a|role of|social media manager/i },
                { id: 'topic', label: "Mention Niche (Vegan Bakery)", regex: /vegan|bakery/i },
                { id: 'format', label: "Request Table/CSV Format", regex: /table|csv|columns/i },
                { id: 'scope', label: "Define Scope (30 days/posts)", regex: /30 days|30 posts|month/i }
            ],
            successMsg: "Here is your 30-day content calendar for the Vegan Bakery in CSV format...",
            failMsg: "Sure, here are some ideas: 1. Cupcakes. 2. Bread. (This is too generic. Be specialized!)"
        },
        {
            id: 2,
            title: "The Cold Email Script",
            brief: "You need to pitch 'Web Design' to 'Real Estate Agents'. The email must be short and end with a question.",
            hints: "Cold emails die if they are long. Force constraints!",
            checks: [
                { id: 'niche', label: "Target Audience (Real Estate)", regex: /real estate|realtor|agent/i },
                { id: 'offer', label: "Your Offer (Web Design)", regex: /web design|website|site/i },
                { id: 'constraint', label: "Length Constraint (Short/Words)", regex: /short|under \d+ words|concise/i },
                { id: 'cta', label: "Call to Action (Question)", regex: /end with a question|ask a question|cta/i }
            ],
            successMsg: "Subject: Quick question about your site?\nHi [Name], I noticed your listing pages are loading slow...",
            failMsg: "To Whom It May Concern, I am a web designer looking for work... (Too robotic. Add constraints!)"
        }
    ];

    const currentChallenge = challenges[level];

    // Live Analysis
    useEffect(() => {
        const newFeedback = currentChallenge.checks.map(check => ({
            ...check,
            passed: check.regex.test(prompt)
        }));
        setFeedback(newFeedback);
    }, [prompt, currentChallenge]);

    const isComplete = feedback.every(f => f.passed);

    const handleRun = () => {
        setIsSimulating(true);
        setTimeout(() => {
            setIsSimulating(false);
            if (isComplete) {
                setSimulationResult(currentChallenge.successMsg);
                confetti({ particleCount: 100, spread: 70 });
            } else {
                setSimulationResult(currentChallenge.failMsg);
            }
        }, 1500);
    };

    const nextLevel = () => {
        setPrompt('');
        setSimulationResult('');
        setLevel(prev => (prev + 1) % challenges.length); // Loop for demo
    };

    return (
        <div className="max-w-6xl mx-auto p-4 md:p-8 pt-12 flex flex-col h-[calc(100vh-2rem)] animate-fade-in">

            <header className="mb-8 flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-black text-white flex items-center gap-3">
                        <Terminal className="text-green-500" />
                        Prompt Terminal
                    </h2>
                    <p className="text-slate-400">Type the perfect command to pass the unit tests.</p>
                </div>
                <div className="bg-slate-900 border border-slate-700 px-4 py-2 rounded-lg text-xs font-mono text-slate-400">
                    Level {level + 1}/{challenges.length}
                </div>
            </header>

            <div className="flex flex-col lg:flex-row gap-8 flex-1 min-h-0">

                {/* LEFT: EDITOR */}
                <div className="flex-1 flex flex-col gap-4">

                    {/* BRIEF */}
                    <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl relative overflow-hidden shrink-0">
                        <div className="flex items-start gap-4 z-10 relative">
                            <div className="bg-blue-500/20 p-3 rounded-lg text-blue-400">
                                <Cpu size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-white mb-2">{currentChallenge.title}</h3>
                                <p className="text-slate-300 leading-relaxed">{currentChallenge.brief}</p>
                                <div className="mt-3 flex items-center gap-2 text-xs font-bold text-slate-500 bg-black/20 px-3 py-1 rounded-full w-fit">
                                    <AlertCircle size={12} /> HINT: {currentChallenge.hints}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* TERMINAL INPUT */}
                    <div className="flex-1 bg-black border border-slate-800 rounded-2xl p-6 font-mono text-lg text-slate-300 flex flex-col relative shadow-2xl">
                        <div className="flex items-center gap-2 mb-4 opacity-50 text-xs select-none">
                            <div className="w-3 h-3 rounded-full bg-red-500"></div>
                            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                            <div className="w-3 h-3 rounded-full bg-green-500"></div>
                            <span className="ml-2">prompt_v1.txt</span>
                        </div>
                        <textarea
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="Type your prompt here..."
                            className="flex-1 bg-transparent resize-none focus:outline-none placeholder-slate-700 selection:bg-green-500/30 text-green-500"
                            spellCheck="false"
                        />

                        {/* EXECUTE BAR */}
                        <div className="border-t border-slate-800 pt-4 flex justify-between items-center mt-4">
                            <div className="text-xs text-slate-500">
                                {prompt.length} chars
                            </div>
                            <button
                                onClick={handleRun}
                                disabled={isSimulating}
                                className={`
                                    px-6 py-2 rounded-lg font-bold text-sm transition-all flex items-center gap-2
                                    ${isSimulating
                                        ? 'bg-slate-800 text-slate-500'
                                        : 'bg-green-600 hover:bg-green-500 text-black shadow-[0_0_20px_rgba(34,197,94,0.3)] hover:shadow-[0_0_30px_rgba(34,197,94,0.5)]'}
                                `}
                            >
                                {isSimulating ? 'Processing...' : <><Play size={16} fill="currentColor" /> Execute Prompt</>}
                            </button>
                        </div>
                    </div>

                </div>

                {/* RIGHT: DIAGNOSTICS */}
                <div className="w-full lg:w-96 flex flex-col gap-4 shrink-0">

                    {/* CHECKLIST */}
                    <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6">
                        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Required Parameters</h4>
                        <div className="space-y-3">
                            {feedback.map((item) => (
                                <div key={item.id} className="flex items-center gap-3 transition-all duration-300">
                                    <div className={`
                                        w-6 h-6 rounded-full flex items-center justify-center border transition-all duration-300
                                        ${item.passed
                                            ? 'bg-green-500 border-green-500 text-black scale-110'
                                            : 'bg-transparent border-slate-700 text-transparent'}
                                    `}>
                                        <CheckCircle2 size={14} />
                                    </div>
                                    <span className={`text-sm font-medium transition-colors ${item.passed ? 'text-green-400 line-through decoration-green-500/50' : 'text-slate-400'}`}>
                                        {item.label}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* AI OUTPUT CONSOLE */}
                    <div className="flex-1 bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col">
                        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                            <Sparkles size={14} /> AI Output Console
                        </h4>

                        <div className="flex-1 font-mono text-sm leading-relaxed text-slate-300 bg-black/50 rounded-lg p-4 border border-slate-800/50 overflow-y-auto">
                            {isSimulating ? (
                                <div className="space-y-2 animate-pulse">
                                    <div className="h-2 bg-slate-800 rounded w-3/4"></div>
                                    <div className="h-2 bg-slate-800 rounded w-1/2"></div>
                                    <div className="h-2 bg-slate-800 rounded w-full"></div>
                                </div>
                            ) : simulationResult ? (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className={isComplete ? "text-green-300" : "text-red-300"}
                                >
                                    <span className="opacity-50 select-none mr-2">$</span>
                                    {simulationResult}
                                </motion.div>
                            ) : (
                                <span className="opacity-30 italic">// Waiting for command execution...</span>
                            )}
                        </div>

                        {simulationResult && isComplete && (
                            <motion.button
                                initial={{ scale: 0.9, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                onClick={nextLevel}
                                className="mt-4 w-full bg-white hover:bg-slate-200 text-black font-bold py-3 rounded-xl transition flex items-center justify-center gap-2"
                            >
                                Next Level <ArrowRight size={16} />
                            </motion.button>
                        )}
                    </div>

                </div>

            </div>
        </div>
    );
};

export default PromptMaster;
