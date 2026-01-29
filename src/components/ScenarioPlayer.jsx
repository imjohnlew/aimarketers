import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, User, CheckCircle, AlertCircle, ArrowRight, X, Info, Volume2, Globe } from 'lucide-react';

const ScenarioPlayer = ({ scenario, onComplete, onBack }) => {
    const [currentStepId, setCurrentStepId] = useState('start');
    const [history, setHistory] = useState([]);
    const [selectedOption, setSelectedOption] = useState(null);
    const [lang, setLang] = useState('vn'); // Default language 'vn', 'ms' or 'cn'
    const scrollRef = useRef(null);

    const currentStep = scenario.steps.find(s => s.id === currentStepId);

    // Helper to get translation based on current language
    const getTrans = (obj) => {
        if (!obj) return '';
        if (typeof obj === 'string') return obj; // Fallback for old data
        return obj[lang] || obj['ms'] || obj['cn'] || obj['en']; // Priority: Current Lang > MS > CN > EN
    };

    const handleOptionClick = (option) => {
        setSelectedOption(option);
    };

    const handleConfirm = () => {
        if (!selectedOption) return;

        // Add user interaction to history
        setHistory(prev => [...prev, {
            type: 'user',
            text: selectedOption.text,
            translation: selectedOption.translation, // Now matches structure (could be string or object)
            feedback: selectedOption.feedback,
            score: selectedOption.score
        }]);

        if (selectedOption.next) {
            // Simulate delay for "client typing"
            setTimeout(() => {
                const nextStep = scenario.steps.find(s => s.id === selectedOption.next);
                if (nextStep) {
                    setCurrentStepId(selectedOption.next);
                    if (nextStep.message) {
                        setHistory(prev => [...prev, {
                            type: 'client',
                            text: nextStep.message.en,
                            translation: nextStep.message // Store the whole object
                        }]);
                    }
                }
                setSelectedOption(null);
            }, 800);
        }
    };

    // Auto-scroll
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [history]);

    // Initialize with initial message if empty
    useEffect(() => {
        if (history.length === 0 && scenario.initialMessage) {
            setHistory([{
                type: 'client',
                text: scenario.initialMessage.en,
                translation: scenario.initialMessage // Store object
            }]);
        }
    }, [scenario]);

    return (
        <div className="max-w-3xl mx-auto h-[88vh] flex flex-col bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden relative">
            {/* Header */}
            <div className="p-4 bg-slate-800 border-b border-slate-700 flex justify-between items-center shadow-md z-10 relative">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
                        {scenario.clientName[0]}
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-white leading-tight">
                            {getTrans(scenario.title)}
                        </h2>
                        <div className="flex gap-2 text-xs text-slate-400">
                            <span className="bg-slate-700 px-1.5 py-0.5 rounded text-slate-200">{getTrans(scenario.clientRole)}</span>
                            <span>{getTrans(scenario.location)}</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    {/* Language Toggle */}
                    <div className="flex bg-slate-900 rounded-lg p-1 border border-slate-700">
                        <button
                            onClick={() => setLang('vn')}
                            className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${lang === 'vn' ? 'bg-slate-700 text-white shadow' : 'text-slate-500 hover:text-slate-300'}`}
                        >
                            VN
                        </button>
                        <button
                            onClick={() => setLang('ms')}
                            className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${lang === 'ms' ? 'bg-slate-700 text-white shadow' : 'text-slate-500 hover:text-slate-300'}`}
                        >
                            MS
                        </button>
                        <button
                            onClick={() => setLang('cn')}
                            className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${lang === 'cn' ? 'bg-slate-700 text-white shadow' : 'text-slate-500 hover:text-slate-300'}`}
                        >
                            CN
                        </button>
                    </div>

                    <button onClick={onBack} className="p-2 hover:bg-slate-700 rounded-full transition text-slate-400 hover:text-white">
                        <X size={20} />
                    </button>
                </div>
            </div>

            {/* Context Banner */}
            <div className="bg-slate-800/50 p-2 border-b border-slate-700 flex justify-center">
                <div className="text-xs text-center text-slate-400 flex items-center gap-2">
                    <Info size={12} className="text-blue-400" />
                    <span className="text-slate-300">Context:</span> {getTrans(scenario.context)}
                </div>
            </div>

            {/* Chat Area */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 bg-slate-900">

                {/* Vocabulary Hints Overlay */}
                {scenario.vocab && (
                    <div className="mb-8 p-4 rounded-xl bg-slate-800 border border-slate-700/50">
                        <h4 className="text-xs font-bold text-slate-500 uppercase mb-2">
                            Key Vocabulary ({lang === 'vn' ? 'Từ vựng' : lang === 'ms' ? 'Kosa Kata' : '生词'})
                        </h4>
                        <div className="flex flex-wrap gap-2">
                            {scenario.vocab.map((v, i) => (
                                <span key={i} className="text-sm bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-700 text-slate-200">
                                    <span className="text-blue-400 font-semibold">{v.en}</span> = {getTrans(v)}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                {history.map((msg, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`flex flex-col ${msg.type === 'user' ? 'items-end' : 'items-start'}`}
                    >
                        <div className={`max-w-[85%] shadow-md relative group ${msg.type === 'user'
                            ? 'bg-blue-600 text-white rounded-2xl rounded-tr-sm'
                            : 'bg-slate-700 text-slate-100 rounded-2xl rounded-tl-sm'
                            }`}>
                            <div className="p-4 relative">
                                {/* Main Text */}
                                <p className="leading-relaxed font-medium text-lg">{msg.text}</p>

                                {/* Translation (Always visible for lower learning curve) */}
                                <div className={`mt-2 pt-2 border-t text-sm ${msg.type === 'user' ? 'border-blue-500 text-blue-100' : 'border-slate-600 text-slate-400'}`}>
                                    {getTrans(msg.translation)}
                                </div>

                                {/* Audio Icon (Mock) */}
                                <button className={`absolute top-2 right-2 p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity ${msg.type === 'user' ? 'hover:bg-blue-500' : 'hover:bg-slate-600'}`}>
                                    <Volume2 size={14} />
                                </button>
                            </div>
                        </div>

                        {/* Coach Feedback Bubble */}
                        {msg.feedback && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                className={`
                   mt-2 max-w-[85%] p-3 text-sm rounded-xl border
                   ${msg.score >= 7
                                        ? 'bg-green-900/20 border-green-800 text-green-200'
                                        : 'bg-amber-900/20 border-amber-800 text-amber-200'}
                `}>
                                <div className="flex gap-2 font-bold mb-1 items-center">
                                    {msg.score >= 7 ? <CheckCircle size={14} className="text-green-500" /> : <AlertCircle size={14} className="text-amber-500" />}
                                    <span>
                                        {msg.score >= 7
                                            ? ({ vn: 'Lựa chọn tốt', ms: 'Pilihan Baik', cn: '好选择' }[lang] || 'Good Choice')
                                            : ({ vn: 'Mẹo', ms: 'Tip', cn: '提示' }[lang] || 'Tips')
                                        }
                                    </span>
                                </div>
                                <span className="opacity-90">{getTrans(msg.feedback)}</span>
                            </motion.div>
                        )}
                    </motion.div>
                ))}

                {/* End State */}
                {currentStep?.isEnd && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={`my-8 mx-auto max-w-sm p-6 rounded-xl border text-center shadow-xl ${currentStep.isFailure
                            ? 'bg-red-900/20 border-red-800'
                            : 'bg-slate-800 border-slate-600'
                            }`}
                    >
                        <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-white ${currentStep.isFailure ? 'bg-red-600' : 'bg-blue-600'
                            }`}>
                            {currentStep.isFailure ? <X size={32} /> : <CheckCircle size={32} />}
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">
                            {
                                currentStep.isFailure
                                    ? ({
                                        en: "You Lost a Potential Client",
                                        cn: "失去机会 (Lost Client)",
                                        vn: "Bạn đã mất khách hàng",
                                        ms: "Anda Kehilangan Klien"
                                    }[lang] || "You Lost a Potential Client")
                                    : ({
                                        en: "Lesson Complete",
                                        cn: "课程完成 (Complete)",
                                        vn: "Bài học hoàn thành",
                                        ms: "Pelajaran Selesai"
                                    }[lang] || "Lesson Complete")
                            }
                        </h3>
                        <p className="text-slate-300 mb-6">{getTrans(currentStep.conclusion)}</p>
                        <button
                            onClick={onComplete}
                            className="bg-white text-slate-900 hover:bg-slate-100 w-full py-3 rounded-lg font-bold flex justify-center items-center gap-2 transition"
                        >
                            {{
                                en: "Back to Path",
                                cn: "返回路径",
                                vn: "Quay lại lộ trình",
                                ms: "Kembali ke Laluan"
                            }[lang] || "Back to Path"} <ArrowRight size={18} />
                        </button>
                    </motion.div>
                )}
            </div>

            {/* Input Area (Options) */}
            {!currentStep?.isEnd && (
                <div className="p-4 bg-slate-800/90 backdrop-blur border-t border-slate-700 shadow-[0_-5px_15px_rgba(0,0,0,0.3)] z-20">
                    <h4 className="text-xs text-slate-400 mb-3 uppercase tracking-wider font-bold flex items-center gap-2">
                        <Send size={12} /> Choose your response ({lang === 'vn' ? 'Chọn câu trả lời' : lang === 'ms' ? 'Pilih respon anda' : '选择回复'}):
                    </h4>
                    <div className="grid gap-3">
                        {currentStep?.options?.map((opt, i) => (
                            <button
                                key={i}
                                onClick={() => handleOptionClick(opt)}
                                className={`w-full text-left p-3 rounded-xl border transition-all duration-200 group relative overflow-hidden ${selectedOption === opt
                                    ? 'border-blue-500 bg-blue-600/20 text-white ring-1 ring-blue-500/50'
                                    : 'border-slate-600 bg-slate-700/50 text-slate-300 hover:bg-slate-700 hover:border-slate-500'
                                    }`}
                            >
                                <div className="flex items-start gap-3 relative z-10">
                                    <div className={`
                     w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold shrink-0 mt-0.5
                     ${selectedOption === opt ? 'border-blue-500 bg-blue-500 text-white' : 'border-slate-500 text-slate-500 group-hover:border-slate-400'}
                   `}>
                                        {String.fromCharCode(65 + i)}
                                    </div>
                                    <div className="flex flex-col">
                                        <span className="font-semibold text-base">{opt.text}</span>
                                        <span className={`text-sm mt-0.5 ${selectedOption === opt ? 'text-blue-200' : 'text-slate-500 group-hover:text-slate-400'}`}>
                                            {getTrans(opt.translation)}
                                        </span>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>

                    <div className="mt-4 flex justify-end">
                        <button
                            disabled={!selectedOption}
                            onClick={handleConfirm}
                            className={`
                 btn-primary px-8 py-3 rounded-xl font-bold flex items-center gap-2 transition-all
                 ${!selectedOption ? 'opacity-50 cursor-not-allowed bg-slate-700 text-slate-500 shadow-none' : 'bg-green-500 hover:bg-green-400 text-slate-900 shadow-lg shadow-green-900/20'}
               `}
                        >
                            Send <Send size={16} />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ScenarioPlayer;
