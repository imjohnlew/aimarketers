import React, { useState } from 'react';
import { Target, TrendingUp, Users, MessageCircle, DollarSign, ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';

const IncomePlanner = () => {
    // STATE: FUNNEL SIMULATOR
    const [inputs, setInputs] = useState({
        proposalsPerDay: 5,
        responseRate: 15, // %
        closeRate: 25, // %
        avgDealSize: 800,
    });

    const calculateFunnel = () => {
        const { proposalsPerDay, responseRate, closeRate, avgDealSize } = inputs;

        // Funnel Math
        const monthlyProposals = proposalsPerDay * 22; // 22 work days approx
        const replies = monthlyProposals * (responseRate / 100);
        const deals = replies * (closeRate / 100);
        const monthlyRevenue = deals * avgDealSize;

        return {
            leads: Math.round(monthlyProposals),
            replies: Math.round(replies),
            deals: Math.round(deals),
            revenue: Math.round(monthlyRevenue)
        };
    };

    const result = calculateFunnel();

    // Helper for bar width visualization (clamped for visibility)
    // We clamp between 45% and 100% to ensure text is always readable while still showing the "funnel" shape.
    const getWidth = (val, max) => {
        const percentage = (val / max) * 100;
        return Math.max(45, percentage) + '%';
    };

    return (
        <div className="max-w-4xl mx-auto p-4 md:p-8 pt-12 animate-fade-in h-full flex flex-col">

            <header className="mb-8 text-center">
                <div className="w-16 h-16 bg-amber-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 text-amber-500 shadow-lg shadow-amber-500/10">
                    <TrendingUp size={32} />
                </div>
                <h2 className="text-3xl font-bold text-white mb-2">Income Funnel Simulator</h2>
                <p className="text-slate-400">Visualize how your daily actions turn into monthly revenue.</p>
            </header>

            <div className="grid md:grid-cols-2 gap-8 items-start">

                {/* INPUTS PANEL */}
                <div className="bg-slate-900/80 backdrop-blur rounded-2xl border border-slate-800 p-6 shadow-xl space-y-6">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-4">
                        <Target size={18} className="text-blue-400" /> Simulation Inputs
                    </h3>

                    {/* Daily Outreach */}
                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <label className="text-sm font-bold text-slate-400">Daily Drop-in / Outreach</label>
                            <span className="text-sm font-bold text-white bg-blue-600 px-3 py-1 rounded-full shadow-lg shadow-blue-600/20">{inputs.proposalsPerDay} / day</span>
                        </div>
                        <input
                            type="range" min="1" max="50"
                            value={inputs.proposalsPerDay}
                            onChange={e => setInputs({ ...inputs, proposalsPerDay: parseInt(e.target.value) })}
                            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                        />
                        <p className="text-xs text-slate-500">How many people you contact daily (Mon-Fri).</p>
                    </div>

                    {/* Rates Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-400 uppercase">Reply Rate %</label>
                            <div className="relative group">
                                <MessageCircle size={14} className="absolute left-3 top-3.5 text-slate-500 group-focus-within:text-blue-400 transition" />
                                <input
                                    type="number"
                                    value={inputs.responseRate}
                                    onChange={e => setInputs({ ...inputs, responseRate: parseFloat(e.target.value) })}
                                    className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 pl-9 text-white focus:border-blue-500 focus:outline-none transition"
                                />
                                <span className="absolute right-3 top-3 text-slate-500 text-sm">%</span>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold text-slate-400 uppercase">Close Rate %</label>
                            <div className="relative group">
                                <DollarSign size={14} className="absolute left-3 top-3.5 text-slate-500 group-focus-within:text-green-400 transition" />
                                <input
                                    type="number"
                                    value={inputs.closeRate}
                                    onChange={e => setInputs({ ...inputs, closeRate: parseFloat(e.target.value) })}
                                    className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 pl-9 text-white focus:border-green-500 focus:outline-none transition"
                                />
                                <span className="absolute right-3 top-3 text-slate-500 text-sm">%</span>
                            </div>
                        </div>
                    </div>

                    {/* Deal Value */}
                    <div className="space-y-2 pt-4 border-t border-slate-800">
                        <label className="text-sm font-bold text-slate-400">Average Deal Value</label>
                        <div className="relative group">
                            <DollarSign size={16} className="absolute left-3 top-3.5 text-slate-500 group-focus-within:text-amber-500 transition" />
                            <input
                                type="number"
                                value={inputs.avgDealSize}
                                onChange={e => setInputs({ ...inputs, avgDealSize: parseFloat(e.target.value) })}
                                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 pl-9 text-white font-mono text-lg focus:border-amber-500 focus:outline-none transition"
                            />
                        </div>
                    </div>
                </div>


                {/* VISUALIZATION PANEL */}
                <div className="space-y-8">
                    {/* Revenue Card */}
                    <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl border border-slate-700 p-8 text-center shadow-2xl relative overflow-hidden group">
                        <div className="absolute inset-0 bg-amber-500/5 opacity-0 group-hover:opacity-100 transition duration-500"></div>
                        <div className="absolute top-0 right-0 p-3 opacity-20">
                            <Target size={60} />
                        </div>

                        <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2 relative z-10">Projected Monthly Revenue</p>
                        <h2 className="text-6xl font-black text-white tracking-tight mb-3 relative z-10 drop-shadow-xl">
                            <span className="text-amber-500">$</span>{result.revenue.toLocaleString()}
                        </h2>
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold border border-amber-500/20 relative z-10">
                            Based on 22 work days/mo
                        </div>
                    </div>

                    {/* Funnel Viz */}
                    <div className="space-y-2 relative flex flex-col items-center">
                        {/* Connecting Line */}
                        <div className="absolute left-1/2 top-4 bottom-4 w-0.5 bg-gradient-to-b from-slate-700 via-slate-800 to-transparent -z-10 transform -translate-x-1/2"></div>

                        {/* Stage 1: Leads */}
                        <div className="w-full min-w-[300px]">
                            <div className="w-full bg-slate-800 border border-slate-700 h-16 rounded-xl flex items-center justify-between px-6 relative hover:bg-slate-750 transition cursor-help shadow-lg z-10">
                                <div className="flex items-center gap-4">
                                    <div className="bg-slate-700 p-2.5 rounded-lg text-slate-300 shadow-inner"><Users size={20} /></div>
                                    <div className="flex flex-col text-left">
                                        <span className="font-bold text-white text-lg leading-none">Contacted</span>
                                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1">Total Outreach</span>
                                    </div>
                                </div>
                                <span className="font-mono text-2xl font-bold text-white">{result.leads}</span>
                            </div>
                            <div className="h-6 w-full flex justify-center items-center"><ArrowDown size={14} className="text-slate-600" /></div>
                        </div>

                        {/* Stage 2: Replies */}
                        <div
                            className="min-w-[300px] transition-all duration-500 ease-out"
                            style={{ width: getWidth(result.replies, result.leads) }}
                        >
                            <div className="bg-blue-900/60 backdrop-blur border border-blue-500/30 h-16 rounded-xl flex items-center justify-between px-6 shadow-lg shadow-blue-900/20 relative z-10">
                                <div className="flex items-center gap-4">
                                    <div className="bg-blue-600 p-2.5 rounded-lg text-white shadow-lg shadow-blue-500/40"><MessageCircle size={20} /></div>
                                    <div className="flex flex-col text-left">
                                        <span className="font-bold text-blue-50 text-lg leading-none">Replies</span>
                                        <span className="text-[10px] text-blue-300/60 font-bold uppercase tracking-wider mt-1">{inputs.responseRate}% Conv.</span>
                                    </div>
                                </div>
                                <span className="font-mono text-2xl font-bold text-blue-100">{result.replies}</span>
                            </div>
                            <div className="h-6 w-full flex justify-center items-center"><ArrowDown size={14} className="text-slate-600" /></div>
                        </div>

                        {/* Stage 3: Deals */}
                        <div
                            className="min-w-[300px] transition-all duration-500 ease-out"
                            style={{ width: getWidth(result.deals, result.leads) }}
                        >
                            <div className="bg-green-900/60 backdrop-blur border border-green-500/30 h-16 rounded-xl flex items-center justify-between px-6 shadow-lg shadow-green-900/20 relative z-10">
                                <div className="flex items-center gap-4">
                                    <div className="bg-green-600 p-2.5 rounded-lg text-white shadow-lg shadow-green-500/40"><DollarSign size={20} /></div>
                                    <div className="flex flex-col text-left">
                                        <span className="font-bold text-green-50 text-lg leading-none">Deals</span>
                                        <span className="text-[10px] text-green-300/60 font-bold uppercase tracking-wider mt-1">{inputs.closeRate}% Close</span>
                                    </div>
                                </div>
                                <span className="font-mono text-2xl font-bold text-green-100">{result.deals}</span>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
};

export default IncomePlanner;
