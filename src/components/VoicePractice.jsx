
import React, { useState, useEffect, useRef } from 'react';
import { Mic, MicOff, Volume2, Play, RotateCcw } from 'lucide-react';

const VoicePractice = () => {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [aiSpeaking, setAiSpeaking] = useState(false);
    const [step, setStep] = useState(0); // 0: Intro, 1: Speaking, 2: Feedback

    // Simple Script for the drill
    const script = {
        prompt: "Let's practice your self-introduction. I will ask you who you are, and you should reply with your name and job.",
        question: "Hi there! Could you tell me a little bit about yourself?",
        expectedKeywords: ["name is", "i am a", "video editor", "freelancer"]
    };

    const recognitionRef = useRef(null);

    useEffect(() => {
        // Check browser support
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
            alert("Browser not supported. Please use Chrome or Edge.");
            return;
        }

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition(); // Create local instance
        recognitionRef.current = recognition;

        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'en-US';

        recognition.onstart = () => {
            console.log("Voice recognition started");
            setIsListening(true);
        };

        recognition.onresult = (event) => {
            let finalTranscript = '';
            let interimTranscript = '';

            for (let i = 0; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    finalTranscript += event.results[i][0].transcript + ' ';
                } else {
                    interimTranscript += event.results[i][0].transcript;
                }
            }
            setTranscript(finalTranscript + interimTranscript);
        };

        recognition.onerror = (event) => {
            console.error("Speech Error:", event.error);
            if (event.error === 'not-allowed') {
                alert("Microphone access denied. Please check your settings.");
            }
            if (event.error === 'no-speech') {
                // Ignore, just silence
                return;
            }
            setIsListening(false);
        };

        recognition.onend = () => {
            console.log("Voice recognition ended");
            setIsListening(false);
        };

        return () => {
            if (recognition) {
                recognition.stop();
            }
        };

    }, []);

    const speak = (text) => {
        if ('speechSynthesis' in window) {
            setAiSpeaking(true);
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'en-US';
            utterance.rate = 0.9;
            utterance.onend = () => setAiSpeaking(false);
            window.speechSynthesis.speak(utterance);
        }
    };

    const startPractice = () => {
        setStep(1);
        speak(script.question);
    };

    const startListening = () => {
        if (isListening) return;
        try {
            setTranscript('');
            recognitionRef.current.start();
        } catch (err) {
            console.error("Failed to start recognition:", err);
            // If it says "already started", we can probably ignore or restart
        }
    };

    const stopListening = () => {
        try {
            recognitionRef.current.stop();
            setIsListening(false);
            setStep(2); // Go to feedback
        } catch (err) {
            console.error(err);
        }
    };

    const reset = () => {
        setStep(0);
        setTranscript('');
        setIsListening(false);
    };

    return (
        <div className="max-w-2xl mx-auto p-8 animate-fade-in">
            <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700 shadow-2xl relative overflow-hidden">

                {/* Pulse Animation for Active Listening */}
                {isListening && (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-green-500/10 rounded-full blur-3xl animate-pulse pointer-events-none"></div>
                )}

                {/* STEP 0: INTRO */}
                {step === 0 && (
                    <div className="text-center">
                        <div className="w-20 h-20 bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
                            <Volume2 size={32} />
                        </div>
                        <h2 className="text-2xl font-bold text-white mb-4">Voice Roleplay: The Introduction</h2>
                        <p className="text-slate-400 mb-8">{script.prompt}</p>
                        <button
                            onClick={startPractice}
                            className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-xl flex items-center justify-center gap-2 mx-auto transition-transform hover:scale-105"
                        >
                            <Play size={20} /> Start Conversation
                        </button>
                    </div>
                )}

                {/* STEP 1: CONVERSATION */}
                {step === 1 && (
                    <div className="flex flex-col items-center">
                        {/* AI Avatar */}
                        <div className={`
                w-24 h-24 rounded-full border-4 flex items-center justify-center mb-6 transition-all duration-300
                ${aiSpeaking ? 'border-green-500 scale-110 shadow-[0_0_30px_rgba(34,197,94,0.3)]' : 'border-slate-600 grayscale'}
             `}>
                            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah`} alt="AI" className="w-20 h-20 rounded-full" />
                        </div>

                        <p className="text-xl text-white font-medium mb-2 text-center">" {script.question} "</p>
                        <p className="text-sm text-slate-500 mb-8 uppercase tracking-wide">AI Interviewer</p>

                        {/* Live Transcript Box */}
                        <div className="w-full bg-slate-900 rounded-xl p-6 border border-slate-700 min-h-[140px] mb-8 relative">
                            {transcript ? (
                                <p className="text-white text-lg leading-relaxed">{transcript}</p>
                            ) : (
                                <div className="flex flex-col items-center justify-center h-full text-slate-600">
                                    <p className="italic">Tap the mic to start speaking...</p>
                                </div>
                            )}
                        </div>

                        {/* Dynamic Button */}
                        {!isListening ? (
                            <button
                                onClick={startListening}
                                className="w-20 h-20 rounded-full bg-blue-600 hover:bg-blue-500 flex items-center justify-center shadow-xl transition-all hover:scale-110"
                            >
                                <Mic size={32} className="text-white" />
                            </button>
                        ) : (
                            <div className="flex flex-col items-center gap-2">
                                <button
                                    onClick={stopListening}
                                    className="w-20 h-20 rounded-full bg-red-500 hover:bg-red-400 flex items-center justify-center shadow-xl transition-all hover:scale-110 animate-pulse"
                                >
                                    <MicOff size={32} className="text-white" />
                                </button>
                                <span className="text-xs text-red-400 font-bold uppercase tracking-wider">Tap to Stop</span>
                            </div>
                        )}

                    </div>
                )}

                {/* STEP 2: FEEDBACK */}
                {step === 2 && (
                    <div className="text-center">
                        <h3 className="text-2xl font-bold text-white mb-6">Analysis</h3>

                        <div className="text-left bg-slate-900 p-6 rounded-xl border border-slate-700 mb-6">
                            <p className="text-slate-400 text-xs uppercase font-bold mb-2">You Said:</p>
                            <p className="text-white text-lg">"{transcript}"</p>
                        </div>

                        <div className="text-left bg-green-900/20 p-6 rounded-xl border border-green-800/50 mb-8">
                            <p className="text-green-400 text-xs uppercase font-bold mb-2">Coach Suggestion:</p>
                            <p className="text-green-100">
                                {transcript.length < 10
                                    ? "That was a bit short. Try to elaborate more about your role and value."
                                    : "Good length! Remember to speak with confidence and enunciate your words clearly."}
                            </p>
                        </div>

                        <button onClick={reset} className="text-slate-400 hover:text-white flex items-center gap-2 mx-auto">
                            <RotateCcw size={16} /> Try Again
                        </button>
                    </div>
                )}

            </div>
        </div>
    );
};

export default VoicePractice;
