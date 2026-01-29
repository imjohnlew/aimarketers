import React, { useState } from 'react';
import { Check, AlertCircle, Copy, ClipboardCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ChecklistTool = () => {
    const [text, setText] = useState('');
    const [checklist, setChecklist] = useState([
        { id: 1, text: "Address client by name (if known)", help: "Hi John > Dear Sir", passed: false, regex: /(hi|dear|hello)\s+[A-Z][a-z]+/i },
        { id: 2, text: "Mention specific pain point", help: "Show you read their post", passed: false },
        { id: 3, text: "Link to relevant portfolio", help: "Don't just say 'I can do it'", passed: false, regex: /http/i },
        { id: 4, text: "Ask a question at the end", help: "Encourage a reply", passed: false, regex: /\?/ },
        { id: 5, text: "Keep it under 150 words", help: "Clients are busy", passed: false, check: (t) => t.split(/\s+/).length < 150 && t.length > 10 }
    ]);
    const [score, setScore] = useState(0);

    const handleCheck = (textInput) => {
        let newScore = 0;
        const updatedList = checklist.map(item => {
            let passed = false;
            // Auto-check if regex matches
            if (item.regex) {
                passed = item.regex.test(textInput);
            }
            // Auto-check if custom function exists
            else if (item.check) {
                passed = item.check(textInput);
            }
            // Manual check (always false by default for manual items unless user ticked it? logic here is auto-validator mainly)
            // For this interactive tool, let's make it a mix of auto and manual.

            if (passed) newScore++;
            return { ...item, passed };
        });

        // However, we want manual capability too. This current logic overwrites manual. 
        // Let's split: Auto-checks run on change, Manual checks are strictly manual?
        // Simpler approach: Checkbox is read-only for auto-items, clickable for manual items.
        // But for MVP, let's start with a 'Smart Checker'

        setChecklist(updatedList);
        setScore(newScore);
    };

    const handleTextChange = (e) => {
        const newText = e.target.value;
        setText(newText);

        setChecklist(prev => prev.map(item => {
            if (item.regex) return { ...item, passed: item.regex.test(newText) };
            if (item.check) return { ...item, passed: item.check(newText) };
            return item; // Keep manual items as they are
        }));
    };

    const toggleManual = (id) => {
        setChecklist(prev => prev.map(item => {
            if (item.id === id && !item.regex && !item.check) {
                return { ...item, passed: !item.passed };
            }
            return item;
        }));
    };

    // Calculate progress
    const passedCount = checklist.filter(i => i.passed).length;
    const totalCount = checklist.length;
    const progress = (passedCount / totalCount) * 100;

    return (
        <div className="max-w-6xl mx-auto p-8 pt-12 animate-fade-in flex gap-8 h-[calc(100vh-2rem)]">

            {/* LEFT: INPUT AREA */}
            <div className="flex-1 flex flex-col">
                <div className="mb-6">
                    <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                        <ClipboardCheck className="text-green-500" size={32} />
                        Proposal Auditor
                    </h2>
                    <p className="text-slate-400">Paste your Upwork/Email proposal here to check if it's ready to send.</p>
                </div>

                <div className="flex-1 bg-slate-900 rounded-2xl border border-slate-700 p-1 flex flex-col relative focus-within:ring-2 ring-blue-500/50 transition-all shadow-xl">
                    <textarea
                        className="flex-1 bg-transparent p-6 text-slate-100 placeholder-slate-600 resize-none focus:outline-none font-mono text-sm leading-relaxed"
                        placeholder="Hi [Client Name], I noticed you are looking for..."
                        value={text}
                        onChange={handleTextChange}
                    />
                    <div className="absolute bottom-4 right-4 text-xs text-slate-500 font-mono">
                        {text.split(/\s+/).filter(w => w.length > 0).length} words
                    </div>
                </div>
            </div>

            {/* RIGHT: CHECKLIST */}
            <div className="w-96 bg-slate-800 rounded-2xl border border-slate-700 p-6 flex flex-col shadow-2xl">
                <div className="mb-6">
                    <div className="flex justify-between items-end mb-2">
                        <span className="text-xs font-bold uppercase text-slate-400">Score</span>
                        <span className={`text-2xl font-bold ${progress === 100 ? 'text-green-400' : 'text-slate-100'}`}>
                            {passedCount}/{totalCount}
                        </span>
                    </div>
                    <div className="h-3 bg-slate-900 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-gradient-to-r from-blue-500 to-green-500"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                        />
                    </div>
                </div>

                <h3 className="text-sm font-bold text-slate-300 uppercase mb-4">Quality Checks</h3>

                <div className="space-y-3">
                    {checklist.map(item => (
                        <div
                            key={item.id}
                            onClick={() => toggleManual(item.id)}
                            className={`
                                p-4 rounded-xl border flex items-center gap-4 transition-all cursor-pointer
                                ${item.passed
                                    ? 'bg-green-900/20 border-green-500/30'
                                    : 'bg-slate-900/50 border-slate-700 hover:border-slate-600'}
                            `}
                        >
                            <div className={`
                                w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors
                                ${item.passed ? 'bg-green-500 text-slate-900' : 'bg-slate-800 border-2 border-slate-600'}
                            `}>
                                {item.passed && <Check size={14} />}
                            </div>

                            <div>
                                <h4 className={`text-sm font-bold ${item.passed ? 'text-green-100' : 'text-slate-300'}`}>
                                    {item.text}
                                </h4>
                                <p className="text-xs text-slate-500 mt-0.5">{item.help}</p>
                            </div>

                            {/* Auto Badge */}
                            {(item.regex || item.check) && (
                                <span className="ml-auto text-[10px] font-bold bg-slate-800 text-slate-500 px-1.5 py-0.5 rounded">AUTO</span>
                            )}
                        </div>
                    ))}
                </div>

                <div className="mt-auto pt-6 border-t border-slate-700">
                    <AnimatePresence>
                        {progress === 100 && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-green-500 text-slate-900 font-bold p-4 rounded-xl text-center flex flex-col items-center gap-2 shadow-lg shadow-green-900/20"
                            >
                                <span className="text-lg">Ready to Launch! 🚀</span>
                                <span className="text-xs opacity-75">Good luck with your proposal.</span>
                            </motion.div>
                        )}
                        {progress < 100 && progress > 0 && (
                            <div className="text-center text-slate-500 text-xs">
                                Complete all checks to get the green light.
                            </div>
                        )}
                    </AnimatePresence>
                </div>

            </div>
        </div>
    );
};

export default ChecklistTool;
