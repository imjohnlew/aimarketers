
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, ArrowRight, RefreshCcw, Flame } from 'lucide-react';
import confetti from 'canvas-confetti'; // We'll need to install this or simulate it, let's just simulate visually for now or use simple css.

const QuizPlayer = ({ lesson, onComplete, onBack }) => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState(null);
    const [showFeedback, setShowFeedback] = useState(false);
    const [score, setScore] = useState(0);

    // If data is missing
    if (!lesson.questions || lesson.questions.length === 0) {
        return <div className="p-8 text-center">No questions found! <button onClick={onBack} className="text-blue-500 underline">Go Back</button></div>
    }

    const currentQuestion = lesson.questions[currentQuestionIndex];
    const isLastQuestion = currentQuestionIndex === lesson.questions.length - 1;

    const [streak, setStreak] = useState(0);

    const playSound = (type) => {
        // Simple synth simulation or create Audio objects if assets existed.
        // For now, we just rely on visual, or we could add a simple beep.
    };

    const handleCheck = () => {
        if (!selectedOption) return;
        setShowFeedback(true);
        if (selectedOption.correct) {
            setScore(s => s + 1);
            setStreak(s => s + 1);
            confetti({
                particleCount: 100 + (streak * 20),
                spread: 70,
                origin: { y: 0.6 }
            });
            playSound('correct');
        } else {
            setStreak(0);
            playSound('wrong');
        }
    };

    const handleNext = () => {
        if (isLastQuestion) {
            onComplete(score + (selectedOption.correct ? 1 : 0));
        } else {
            setCurrentQuestionIndex(prev => prev + 1);
            setSelectedOption(null);
            setShowFeedback(false);
        }
    };

    return (
        <div className="max-w-2xl mx-auto min-h-[60vh] flex flex-col justify-center">
            {/* Progress Bar */}
            <div className="w-full h-3 bg-slate-800 rounded-full mb-8 overflow-hidden">
                <motion.div
                    className="h-full bg-green-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentQuestionIndex) / lesson.questions.length) * 100}%` }}
                />
            </div>

            {streak > 1 && (
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, rotate: [0, 5, -5, 0] }}
                    className="mx-auto mb-4 bg-orange-600 text-white px-4 py-1 rounded-full font-bold flex items-center gap-2 shadow-lg shadow-orange-500/50"
                >
                    <Flame size={16} className="fill-white" /> {streak} Streak!
                </motion.div>
            )}

            <AnimatePresence mode='wait'>
                <motion.div
                    key={currentQuestion.id}
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -20, opacity: 0 }}
                    className="bg-slate-800 p-8 rounded-2xl shadow-xl border border-slate-700 relative overflow-hidden"
                >
                    {/* Background sheen or effect could go here */}
                    <h2 className="text-2xl font-bold text-white mb-6 leading-relaxed relative z-10">
                        {currentQuestion.question}
                    </h2>

                    <div className="space-y-3">
                        {currentQuestion.options.map((option, idx) => (
                            <button
                                key={idx}
                                disabled={showFeedback}
                                onClick={() => setSelectedOption(option)}
                                className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-200 flex justify-between items-center group
                  ${showFeedback && option.correct
                                        ? 'border-green-500 bg-green-500/10 text-green-100' // Show correct answer state
                                        : showFeedback && selectedOption === option && !option.correct
                                            ? 'border-red-500 bg-red-500/10 text-red-100' // Show wrong selection
                                            : selectedOption === option
                                                ? 'border-blue-500 bg-blue-500/20 text-blue-100' // Selected state
                                                : 'border-slate-700 bg-slate-700/50 hover:bg-slate-700 hover:border-slate-500 text-slate-300' // Default
                                    }
                `}
                            >
                                <span className="font-medium text-lg">{option.text}</span>
                                {showFeedback && option.correct && <CheckCircle className="text-green-500" />}
                                {showFeedback && selectedOption === option && !option.correct && <XCircle className="text-red-500" />}
                            </button>
                        ))}
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Footer Area with Feedback */}
            <div className="mt-8 h-32">
                {showFeedback ? (
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        className={`p-4 rounded-xl border ${selectedOption.correct ? 'bg-green-900/40 border-green-800' : 'bg-red-900/40 border-red-800'}`}
                    >
                        <div className="flex justify-between items-center mb-2">
                            <span className={`font-bold text-lg ${selectedOption.correct ? 'text-green-400' : 'text-red-400'}`}>
                                {selectedOption.correct ? 'Excellent!' : 'Incorrect'}
                            </span>
                        </div>
                        {selectedOption.feedback && (
                            <p className="text-slate-300 mb-4">{selectedOption.feedback}</p>
                        )}
                        <button
                            onClick={handleNext}
                            className={`w-full py-3 rounded-lg font-bold text-slate-900 transition flex justify-center items-center gap-2
                 ${selectedOption.correct ? 'bg-green-500 hover:bg-green-400' : 'bg-red-500 hover:bg-red-400'}
              `}
                        >
                            {isLastQuestion ? 'Finish Lesson' : 'Continue'} <ArrowRight size={18} />
                        </button>
                    </motion.div>
                ) : (
                    <button
                        disabled={!selectedOption}
                        onClick={handleCheck}
                        className={`w-full py-4 rounded-xl font-bold text-lg transition shadow-lg
              ${selectedOption
                                ? 'bg-blue-600 text-white hover:bg-blue-500 shadow-blue-900/20'
                                : 'bg-slate-800 text-slate-500 cursor-not-allowed'}
            `}
                    >
                        Check Answer
                    </button>
                )}
            </div>
        </div>
    );
};

export default QuizPlayer;
