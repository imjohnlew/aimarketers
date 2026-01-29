import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Check, MapPin, Gift, Crown } from 'lucide-react';
import confetti from 'canvas-confetti';

const CareerMap = () => {
    // MOCK STATE
    const [userLevel, setUserLevel] = useState(2); // 0-indexed (2 means reached stage 3)
    const [claimedBonuses, setClaimedBonuses] = useState([0]); // IDs of bonuses claimed

    const milestones = [
        {
            id: 0,
            title: "Newbie",
            requirement: "Complete Module 1",
            description: "Master the basics of Upwork and Profile setup.",
            status: 'completed',
            bonus: { name: "Profile Checklist", icon: "📄", color: "bg-blue-500" }
        },
        {
            id: 1,
            title: "Apprentice",
            requirement: "Send 10 Proposals",
            description: "Get in the trenches and start pitching.",
            status: 'completed',
            bonus: { name: "Script Vault Tool", icon: "🛠️", color: "bg-purple-500" }
        },
        {
            id: 2,
            title: "Freelancer",
            requirement: "Land First Client",
            description: "The hardest step. Earn your first $1.",
            status: 'active',
            bonus: { name: "Contract Pack", icon: "⚖️", color: "bg-green-500" }
        },
        {
            id: 3,
            title: "Professional",
            requirement: "Earn $1,000 Total",
            description: "Consistency is key. Replace your part-time job.",
            status: 'locked',
            bonus: { name: "Private Community", icon: "💬", color: "bg-indigo-500" }
        },
        {
            id: 4,
            title: "Top Rated",
            requirement: "5-Star Review",
            description: "Build reputation. Clients come to YOU.",
            status: 'locked',
            bonus: { name: "Retention System", icon: "👑", color: "bg-yellow-500" }
        }
    ];

    const handleClaim = (id) => {
        if (claimedBonuses.includes(id)) return;
        confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
        setClaimedBonuses([...claimedBonuses, id]);
    };

    return (
        <div className="max-w-4xl mx-auto p-4 md:p-8 pt-12 pb-20">

            <div className="text-center mb-12">
                <div className="inline-block p-2 rounded-full bg-yellow-500/20 text-yellow-400 mb-4 border border-yellow-500/50">
                    <Crown size={32} />
                </div>
                <h2 className="text-4xl font-black text-white mb-2 tracking-tight">Career Roadmap</h2>
                <p className="text-slate-400 text-lg">Unlock bonuses as you level up your career.</p>
            </div>

            <div className="relative max-w-2xl mx-auto">
                {/* VERTICAL LINE */}
                <div className="absolute left-8 top-0 bottom-0 w-1 bg-slate-800 rounded-full" />

                {/* PROGRESS LINE */}
                <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(userLevel / (milestones.length - 1)) * 100}%` }}
                    className="absolute left-8 top-0 w-1 bg-gradient-to-b from-green-500 to-blue-500 rounded-full shadow-[0_0_15px_rgba(34,197,94,0.5)]"
                />

                <div className="space-y-12">
                    {milestones.map((step, index) => {
                        const isLocked = index > userLevel;
                        const isCompleted = index < userLevel;
                        const isActive = index === userLevel;
                        const isClaimed = claimedBonuses.includes(step.id);

                        return (
                            <motion.div
                                key={step.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0, transition: { delay: index * 0.1 } }}
                                className={`relative pl-24 transition-opacity ${isLocked ? 'opacity-40 grayscale' : 'opacity-100'}`}
                            >
                                {/* CONNECTION DOT */}
                                <div className={`
                                    absolute left-[22px] top-6 w-5 h-5 rounded-full border-4 z-10 transition-colors
                                    ${isCompleted ? 'bg-green-500 border-green-900 shadow-[0_0_10px_rgba(34,197,94,1)]' :
                                        isActive ? 'bg-blue-500 border-blue-900 animate-pulse' : 'bg-slate-900 border-slate-700'}
                                `} />

                                {/* MAIN CARD */}
                                <div className={`
                                    rounded-2xl border p-6 relative overflow-hidden group transition-all duration-300
                                    ${isActive
                                        ? 'bg-slate-800/80 border-blue-500 shadow-2xl scale-105 ring-1 ring-blue-500/50'
                                        : 'bg-slate-900 border-slate-800'}
                                `}>

                                    {/* STATUS BADGE */}
                                    <div className="absolute top-4 right-4">
                                        {isCompleted ? (
                                            <div className="bg-green-500/20 text-green-500 p-1.5 rounded-full"><Check size={16} strokeWidth={3} /></div>
                                        ) : isActive ? (
                                            <div className="bg-blue-500/20 text-blue-500 px-3 py-1 rounded-full text-xs font-bold uppercase animate-pulse">Current Level</div>
                                        ) : (
                                            <div className="text-slate-600"><Lock size={20} /></div>
                                        )}
                                    </div>

                                    <h3 className={`text-xl font-bold mb-1 ${isActive ? 'text-white' : 'text-slate-300'}`}>
                                        Level {index + 1}: {step.title}
                                    </h3>
                                    <p className="text-sm font-bold text-slate-500 uppercase mb-3 flex items-center gap-2">
                                        <MapPin size={14} /> Requirement: {step.requirement}
                                    </p>
                                    <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                                        {step.description}
                                    </p>

                                    {/* BONUS SECTION */}
                                    <div className={`mt-4 rounded-xl p-4 flex items-center gap-4 border transition-colors ${isLocked ? 'bg-slate-950 border-slate-800' : 'bg-black/30 border-slate-700 group-hover:border-slate-600'}`}>
                                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-2xl shadow-lg shrink-0 ${step.bonus.color}`}>
                                            {step.bonus.icon}
                                        </div>
                                        <div className="flex-1">
                                            <div className="text-[10px] font-bold text-slate-500 uppercase">Unlock Bonus</div>
                                            <div className="font-bold text-slate-200 text-sm">{step.bonus.name}</div>
                                        </div>

                                        {!isLocked && (
                                            <button
                                                onClick={() => handleClaim(step.id)}
                                                disabled={isClaimed}
                                                className={`
                                                    px-4 py-2 rounded-lg font-bold text-xs transition-all flex items-center gap-2
                                                    ${isClaimed
                                                        ? 'bg-slate-800 text-slate-500 cursor-default'
                                                        : 'bg-white text-black hover:scale-105 shadow-lg shadow-white/10'}
                                                `}
                                            >
                                                {isClaimed ? (
                                                    <>Received <Check size={14} /></>
                                                ) : (
                                                    <>Claim <Gift size={14} /></>
                                                )}
                                            </button>
                                        )}
                                    </div>

                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default CareerMap;
