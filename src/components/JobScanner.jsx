import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, DollarSign, MapPin, Shield, ShieldAlert, Star, Clock } from 'lucide-react';

const JobScanner = ({ lesson, onComplete, onBack }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [feedback, setFeedback] = useState(null); // { correct: boolean, reason: string }
    const [score, setScore] = useState(0);

    const jobs = lesson.jobs || [];
    const currentJob = jobs[currentIndex];
    const isFinished = currentIndex >= jobs.length;

    const handleDecision = (decision) => {
        // decision is 'apply' or 'skip'
        const isCorrect = (decision === 'apply' && currentJob.isGood) || (decision === 'skip' && !currentJob.isGood);

        setFeedback({
            correct: isCorrect,
            reason: isCorrect ? "Correct! " + currentJob.reason : "Incorrect. " + currentJob.reason
        });

        if (isCorrect) setScore(s => s + 1);
    };

    const nextJob = () => {
        setFeedback(null);
        if (currentIndex < jobs.length - 1) {
            setCurrentIndex(prev => prev + 1);
        } else {
            onComplete(score + (feedback?.correct ? 1 : 0));
        }
    };

    if (jobs.length === 0) return <div className="p-10 text-center">No jobs loaded.</div>;

    return (
        <div className="max-w-2xl mx-auto h-[80vh] flex flex-col justify-center relative">

            <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-white">Job Scanner (工作筛选)</h2>
                <p className="text-slate-400 text-sm">Review the job. Decide to <span className="text-green-400 font-bold">APPLY</span> or <span className="text-red-400 font-bold">SKIP</span>.</p>
                <div className="mt-2 flex justify-center gap-1">
                    {jobs.map((_, i) => (
                        <div key={i} className={`h-1 w-8 rounded-full ${i < currentIndex ? (score > i ? 'bg-green-500' : 'bg-red-500') : i === currentIndex ? 'bg-blue-500' : 'bg-slate-700'}`} />
                    ))}
                </div>
            </div>

            <div className="relative">
                {/* FEEDBACK OVERLAY */}
                <AnimatePresence>
                    {feedback && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="absolute inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-sm rounded-2xl"
                        >
                            <div className={`p-8 rounded-2xl text-center border-2 max-w-sm ${feedback.correct ? 'border-green-500/50 bg-green-900/20' : 'border-red-500/50 bg-red-900/20'}`}>
                                <div className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-bold ${feedback.correct ? 'bg-green-500 text-slate-900' : 'bg-red-500 text-white'}`}>
                                    {feedback.correct ? <Check size={32} /> : <X size={32} />}
                                </div>
                                <h3 className={`text-xl font-bold mb-2 ${feedback.correct ? 'text-green-400' : 'text-red-400'}`}>
                                    {feedback.correct ? 'Good Eye!' : 'Oops!'}
                                </h3>
                                <p className="text-slate-200 mb-6">{feedback.reason}</p>
                                <button onClick={nextJob} className="bg-white text-slate-900 px-8 py-3 rounded-xl font-bold hover:scale-105 transition">
                                    Next Job
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* JOB CARD */}
                <motion.div
                    key={currentJob.id}
                    initial={{ x: 100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -100, opacity: 0 }}
                    className="bg-white text-slate-900 rounded-2xl shadow-2xl overflow-hidden min-h-[450px] flex flex-col"
                >
                    <div className="p-6 border-b border-slate-200">
                        <h3 className="text-xl font-bold text-slate-800 leading-snug mb-2">{currentJob.title}</h3>
                        <div className="flex flex-wrap gap-3 text-sm font-medium text-slate-500 mt-2">
                            <span className="flex items-center gap-1"><Clock size={14} /> Posted {currentJob.time}</span>
                            <span className="flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded text-slate-700">
                                <MapPin size={14} /> {currentJob.clientLocation}
                            </span>
                            <span className="flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded text-slate-700">
                                <DollarSign size={14} /> {currentJob.budget}
                            </span>
                        </div>
                    </div>

                    <div className="p-6 flex-1 bg-slate-50 relative">
                        <p className="text-slate-700 leading-relaxed whitespace-pre-wrap font-serif text-lg">{currentJob.description}</p>

                        {/* CLIENT STATS SIDEBAR (MOCKED INSIDE) */}
                        <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                {currentJob.verified ? (
                                    <div className="flex items-center gap-1 text-blue-600 font-bold text-xs uppercase tracking-wider">
                                        <Shield size={16} fill="currentColor" /> Payment Verified
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-1 text-slate-400 font-bold text-xs uppercase tracking-wider">
                                        <ShieldAlert size={16} /> Payment Unverified
                                    </div>
                                )}
                                <div className="flex items-center gap-1 text-amber-500 font-bold text-sm">
                                    <Star size={16} fill="currentColor" /> {currentJob.rating}
                                </div>
                            </div>
                            <div className="text-xs font-bold text-slate-400 uppercase">
                                Spent: {currentJob.spent}
                            </div>
                        </div>
                    </div>

                    <div className="p-4 bg-white border-t border-slate-200 flex gap-4">
                        <button
                            disabled={!!feedback}
                            onClick={() => handleDecision('skip')}
                            className="flex-1 py-4 rounded-xl border-2 border-slate-200 text-slate-500 font-bold hover:bg-slate-50 hover:text-slate-700 text-lg transition flex items-center justify-center gap-2"
                        >
                            <X size={20} /> SKIP (不申请)
                        </button>
                        <button
                            disabled={!!feedback}
                            onClick={() => handleDecision('apply')}
                            className="flex-1 py-4 rounded-xl bg-green-600 text-white font-bold hover:bg-green-500 text-lg transition shadow-lg shadow-green-900/20 flex items-center justify-center gap-2"
                        >
                            <Check size={20} /> APPLY (申请)
                        </button>
                    </div>

                </motion.div>
            </div>

        </div>
    );
};

export default JobScanner;
