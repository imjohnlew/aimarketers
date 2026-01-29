import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, Clock, User, Mic, PlayCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

const MockInterview = () => {
    // CHAT DATA
    const scenarios = [
        {
            id: 'intro',
            clientName: "David (CEO)",
            avatar: "bg-blue-600",
            title: "The Initial Screening",
            brief: "You applied for a Virtual Assistant job. David is asking for a quick chat to see if you are a real human.",
            messages: [
                { id: 1, sender: 'client', text: "Hi! Thanks for applying. Do you have a minute to chat?", delay: 500 },
                { id: 2, sender: 'client', text: "I saw your profile, but I'm looking for someone who can start IMMEDIATELY. Are you available?", delay: 1500 }
            ],
            correctKeywords: ['yes', 'available', 'start now', 'immediate'],
            bestReply: "Hi David! Yes, I am available to start immediately. I have time to discuss the details right now if you are free."
        },
        {
            id: 'portfolio',
            clientName: "Sarah (Agency Owner)",
            avatar: "bg-pink-600",
            title: " The 'No Portfolio' Trap",
            brief: "Sarah loves your proposal but asks for samples. You don't have exact samples for her niche.",
            messages: [
                { id: 1, sender: 'client', text: "Your proposal looks good. Do you have any examples of work you've done for legitimate Dental Clinics?", delay: 800 }
            ],
            correctKeywords: ['similar', 'strategy', 'mockup', 'case study'],
            bestReply: "I haven't worked with a Dentist specifically, but I have used the exact same strategy for a Chiropractor to get 10 leads/month. I can send you a quick mockup for your clinic today to prove I can do it."
        },
        {
            id: 'price',
            clientName: "Mike (Ecom)",
            avatar: "bg-orange-600",
            title: "The Lowballer",
            brief: "Mike wants to hire you, but his budget is tiny.",
            messages: [
                { id: 1, sender: 'client', text: "We really like you. But $500 is way above our budget. We can do $200 max.", delay: 1000 }
            ],
            correctKeywords: ['value', 'roi', 'package', 'investment'],
            bestReply: "I understand the budget constraint. However, for $200 I wouldn't be able to include the SEO optimization. I can do a smaller package for $250, or we stick to $500 to ensure you get the full sales results."
        }
    ];

    // STATE
    const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
    const [chatHistory, setChatHistory] = useState([]);
    const [userInput, setUserInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [gameState, setGameState] = useState('start'); // start, chat, feedback
    const [timer, setTimer] = useState(60);
    const [score, setScore] = useState(0);

    const scrollRef = useRef(null);

    const scenario = scenarios[currentScenarioIndex];

    // Auto-scroll
    useEffect(() => {
        if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }, [chatHistory]);

    // Timer
    useEffect(() => {
        let interval;
        if (gameState === 'chat' && timer > 0) {
            interval = setInterval(() => setTimer(t => t - 1), 1000);
        } else if (timer === 0) {
            handleSubmit(); // Force submit on timeout
        }
        return () => clearInterval(interval);
    }, [gameState, timer]);

    const startGame = () => {
        setGameState('chat');
        setChatHistory([]);
        setTimer(60);

        // Load initial messages with delay
        scenario.messages.forEach((msg, index) => {
            setTimeout(() => {
                setChatHistory(prev => [...prev, msg]);
            }, msg.delay);
        });
    };

    const handleSubmit = (e) => {
        if (e) e.preventDefault();
        if (!userInput.trim() && timer > 0) return;

        // Add user message
        const userMsg = { id: Date.now(), sender: 'me', text: userInput };
        setChatHistory(prev => [...prev, userMsg]);
        setGameState('feedback');

        // Calculate score
        const hasKeywords = scenario.correctKeywords.some(k => userInput.toLowerCase().includes(k));
        const lengthScore = userInput.length > 30 ? 1 : 0;
        const finalScore = hasKeywords ? 100 : lengthScore ? 50 : 0;

        if (finalScore === 100) confetti({ particleCount: 100, spread: 60 });
        setScore(finalScore);
    };

    const nextLevel = () => {
        if (currentScenarioIndex < scenarios.length - 1) {
            setCurrentScenarioIndex(prev => prev + 1);
            setGameState('start');
            setUserInput('');
        } else {
            setGameState('complete');
        }
    };

    return (
        <div className="max-w-4xl mx-auto p-4 md:p-8 pt-12 animate-fade-in h-[calc(100vh-2rem)] flex flex-col items-center justify-center">

            {/* START SCREEN */}
            {gameState === 'start' && (
                <div className="text-center max-w-lg">
                    <div className="w-20 h-20 bg-green-500 rounded-full mx-auto mb-6 flex items-center justify-center text-white shadow-xl">
                        <MessageSquare size={40} />
                    </div>
                    <div className="text-xs font-bold text-green-500 uppercase tracking-widest mb-2">Scenario {currentScenarioIndex + 1}/{scenarios.length}</div>
                    <h2 className="text-4xl font-black text-white mb-4">{scenario.title}</h2>
                    <p className="text-slate-400 mb-8 text-lg">{scenario.brief}</p>
                    <button
                        onClick={startGame}
                        className="bg-white text-black px-10 py-4 rounded-full font-bold text-lg hover:scale-105 transition shadow-lg flex items-center gap-2 mx-auto"
                    >
                        <PlayCircle size={20} /> Start Chat
                    </button>
                </div>
            )}

            {/* CHAT INTERFACE */}
            {(gameState === 'chat' || gameState === 'feedback') && (
                <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[600px] relative">

                    {/* CHAT HEADER */}
                    <div className="bg-slate-800 p-4 flex items-center gap-4 border-b border-slate-700">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${scenario.avatar}`}>
                            {scenario.clientName[0]}
                        </div>
                        <div className="flex-1">
                            <h3 className="font-bold text-white">{scenario.clientName}</h3>
                            <div className="text-xs text-green-400 flex items-center gap-1">
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div> Online
                            </div>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-bold font-mono ${timer < 10 ? 'bg-red-500 text-white animate-pulse' : 'bg-slate-700 text-slate-300'}`}>
                            00:{timer < 10 ? `0${timer}` : timer}
                        </div>
                    </div>

                    {/* MESSAGES AREA */}
                    <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-4 bg-black/20">
                        {chatHistory.map((msg) => (
                            <motion.div
                                key={msg.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div className={`
                                    max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed
                                    ${msg.sender === 'me'
                                        ? 'bg-blue-600 text-white rounded-br-none'
                                        : 'bg-slate-800 text-slate-200 rounded-bl-none'}
                                `}>
                                    {msg.text}
                                </div>
                            </motion.div>
                        ))}
                        {isTyping && (
                            <div className="flex items-center gap-1 p-2 bg-slate-800 rounded-xl w-12 justify-center">
                                <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce"></div>
                                <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                                <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                            </div>
                        )}
                    </div>

                    {/* INPUT AREA */}
                    {gameState === 'chat' && (
                        <form onSubmit={handleSubmit} className="p-3 bg-slate-800 border-t border-slate-700 flex gap-2">
                            <input
                                autoFocus
                                value={userInput}
                                onChange={e => setUserInput(e.target.value)}
                                placeholder="Type your reply..."
                                className="flex-1 bg-slate-900 border border-slate-700 rounded-full px-4 py-2 text-white focus:border-blue-500 outline-none text-sm transition"
                            />
                            <button
                                type="submit"
                                disabled={!userInput.trim()}
                                className="bg-blue-600 hover:bg-blue-500 text-white p-3 rounded-full transition disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <Send size={18} />
                            </button>
                        </form>
                    )}

                    {/* FEEDBACK OVERLAY */}
                    {gameState === 'feedback' && (
                        <motion.div
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            className="absolute bottom-0 left-0 right-0 bg-slate-900 border-t-2 border-slate-700 p-6 rounded-t-3xl shadow-2xl z-20"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <div className="text-xs font-bold text-slate-500 uppercase mb-1">Your Score</div>
                                    <div className={`text-4xl font-black ${score > 80 ? 'text-green-500' : score > 50 ? 'text-yellow-500' : 'text-red-500'}`}>
                                        {score}%
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-xs font-bold text-slate-500 uppercase mb-1">Status</div>
                                    <div className={`font-bold ${score > 50 ? 'text-blue-400' : 'text-red-400'}`}>
                                        {score > 50 ? "Reply Sent" : "Message Failed"}
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white/5 p-4 rounded-xl mb-6 border border-white/10">
                                <div className="text-xs font-bold text-green-400 uppercase mb-2">Better Response</div>
                                <p className="text-sm text-slate-300 italic">"{scenario.bestReply}"</p>
                            </div>

                            <button
                                onClick={nextLevel}
                                className="w-full bg-white text-black font-bold py-3 rounded-xl hover:bg-slate-200 transition"
                            >
                                Next Scenario
                            </button>
                        </motion.div>
                    )}

                </div>
            )}

            {/* COMPLETE SCREEN */}
            {gameState === 'complete' && (
                <div className="text-center">
                    <User size={64} className="text-blue-500 mx-auto mb-6" />
                    <h2 className="text-4xl font-black text-white mb-2">Sim Complete</h2>
                    <p className="text-slate-400 mb-8">You have practiced handling the toughest client questions.</p>
                    <button
                        onClick={() => { setCurrentScenarioIndex(0); setGameState('start'); }}
                        className="text-white hover:underline"
                    >
                        Restart Training
                    </button>
                </div>
            )}

        </div>
    );
};

export default MockInterview;
