import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Layout, Image, Type, Eye, Download, Star, Briefcase, ArrowRight, Wand2 } from 'lucide-react';

const PortfolioMaker = () => {
    // STATE
    const [inputs, setInputs] = useState({
        title: 'E-Commerce Website Redesign',
        client: 'Glow Cosmetics',
        role: 'UI/UX Designer',
        challenge: 'The old site was confusing and had a high cart abandonment rate (70%). They needed a modern look that built trust.',
        solution: 'I simplified the navigation, added high-quality product photography, and streamlined the checkout process to 3 steps.',
        result: 'Conversion rate increased by 25% in the first month. The client made an extra $10k in sales.',
        tags: 'Figma, Shopify, CSS'
    });

    const [activeTheme, setActiveTheme] = useState('modern'); // modern, classic, bold

    // THEMES
    const themes = {
        modern: "bg-white text-slate-900 border-slate-200 font-sans",
        classic: "bg-[#f8f5f2] text-slate-900 border-stone-200 font-serif",
        bold: "bg-black text-white border-slate-800 font-mono"
    };

    const handleInput = (key, value) => {
        setInputs({ ...inputs, [key]: value });
    };

    return (
        <div className="max-w-6xl mx-auto p-4 md:p-8 pt-12 animate-fade-in flex flex-col lg:flex-row gap-8 h-[calc(100vh-2rem)]">

            {/* LEFT: EDITOR */}
            <div className="w-full lg:w-1/3 flex flex-col gap-6 overflow-y-auto pr-2 custom-scrollbar">
                <div>
                    <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                        <Briefcase className="text-pink-500" size={32} />
                        Case Study Builder
                    </h2>
                    <p className="text-slate-400 text-sm">Turn your experience into a story that sells.</p>
                </div>

                {/* THEME SELECTOR */}
                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                    <label className="text-xs font-bold text-slate-500 uppercase mb-3 block">Choose Style</label>
                    <div className="flex gap-2">
                        {['modern', 'classic', 'bold'].map(t => (
                            <button
                                key={t}
                                onClick={() => setActiveTheme(t)}
                                className={`
                                    flex-1 py-2 rounded-lg text-xs font-bold capitalize transition border-2
                                    ${activeTheme === t
                                        ? 'border-pink-500 bg-pink-500/10 text-pink-400'
                                        : 'border-slate-700 bg-slate-800 text-slate-400 hover:text-white'}
                                `}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                </div>

                {/* FORM Inputs */}
                <div className="space-y-4">
                    <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase">Project Title</label>
                        <input
                            value={inputs.title}
                            onChange={e => handleInput('title', e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-pink-500 outline-none"
                        />
                    </div>
                    <div className="flex gap-4">
                        <div className="flex-1 space-y-1">
                            <label className="text-xs font-bold text-slate-500 uppercase">Client Name</label>
                            <input
                                value={inputs.client}
                                onChange={e => handleInput('client', e.target.value)}
                                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-pink-500 outline-none"
                            />
                        </div>
                        <div className="flex-1 space-y-1">
                            <label className="text-xs font-bold text-slate-500 uppercase">My Role</label>
                            <input
                                value={inputs.role}
                                onChange={e => handleInput('role', e.target.value)}
                                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-pink-500 outline-none"
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-bold text-pink-400 uppercase flex items-center gap-2">
                            <AlertTriangle size={12} /> The Challenge (Problem)
                        </label>
                        <textarea
                            rows={3}
                            value={inputs.challenge}
                            onChange={e => handleInput('challenge', e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-pink-500 outline-none text-sm resize-none"
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-bold text-blue-400 uppercase flex items-center gap-2">
                            <Wand2 size={12} /> The Solution (What I did)
                        </label>
                        <textarea
                            rows={3}
                            value={inputs.solution}
                            onChange={e => handleInput('solution', e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-pink-500 outline-none text-sm resize-none"
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-bold text-green-400 uppercase flex items-center gap-2">
                            <Star size={12} /> The Result (ROI / Metric)
                        </label>
                        <textarea
                            rows={3}
                            value={inputs.result}
                            onChange={e => handleInput('result', e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-pink-500 outline-none text-sm resize-none"
                        />
                    </div>

                    <div className="space-y-1">
                        <label className="text-xs font-bold text-slate-500 uppercase">Tools Used (comma separated)</label>
                        <input
                            value={inputs.tags}
                            onChange={e => handleInput('tags', e.target.value)}
                            className="w-full bg-slate-900 border border-slate-700 rounded-lg p-3 text-white focus:border-pink-500 outline-none"
                        />
                    </div>
                </div>

            </div>

            {/* RIGHT: LIVE PREVIEW */}
            <div className="flex-1 bg-slate-950 rounded-2xl border border-slate-800 flex flex-col overflow-hidden relative shadow-2xl">

                <div className="bg-slate-900 p-4 border-b border-slate-800 flex justify-between items-center">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                        <Eye size={14} /> Live Preview
                    </span>
                    <button className="bg-pink-600 hover:bg-pink-500 text-white px-4 py-2 rounded-lg font-bold text-xs flex items-center gap-2 transition">
                        <Download size={14} /> Export Image
                    </button>
                </div>

                <div className="flex-1 p-8 md:p-12 overflow-y-auto bg-slate-900/50 flex items-center justify-center">

                    {/* THE CARD ITSELF */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className={`
                            w-full max-w-lg shadow-2xl rounded-none md:rounded-lg overflow-hidden relative
                            ${themes[activeTheme]}
                        `}
                    >
                        {/* DECORATIVE HEADER */}
                        <div className={`h-2 w-full ${activeTheme === 'modern' ? 'bg-pink-500' : activeTheme === 'classic' ? 'bg-slate-800' : 'bg-white'}`}></div>

                        <div className="p-8 md:p-10">
                            {/* HEADER */}
                            <div className="mb-8 border-b border-current pb-6 opacity-80">
                                <div className="flex justify-between items-start mb-2">
                                    <h2 className="text-3xl font-bold leading-tight">{inputs.title || "Project Title"}</h2>
                                </div>
                                <div className="flex gap-4 text-xs font-bold uppercase tracking-widest opacity-60">
                                    <span>{inputs.client}</span>
                                    <span>•</span>
                                    <span>{inputs.role}</span>
                                </div>
                            </div>

                            {/* BODY */}
                            <div className="space-y-6">
                                <div>
                                    <h4 className="font-bold text-sm uppercase opacity-40 mb-2">The Challenge</h4>
                                    <p className="leading-relaxed opacity-90">{inputs.challenge || "Describe the problem..."}</p>
                                </div>
                                <div>
                                    <h4 className="font-bold text-sm uppercase opacity-40 mb-2">The Solution</h4>
                                    <p className="leading-relaxed opacity-90">{inputs.solution || "Describe what you did..."}</p>
                                </div>
                                <div className={`p-4 rounded-lg ${activeTheme === 'bold' ? 'bg-slate-900 border border-slate-800' : 'bg-black/5'}`}>
                                    <h4 className="font-bold text-sm uppercase opacity-40 mb-2 flex items-center gap-2">
                                        The Result
                                    </h4>
                                    <p className="text-lg font-bold leading-relaxed">{inputs.result || "Describe the outcome..."}</p>
                                </div>
                            </div>

                            {/* FOOTER */}
                            <div className="mt-8 pt-6 border-t border-current opacity-80 flex flex-wrap gap-2">
                                {inputs.tags.split(',').map((tag, i) => tag.trim() && (
                                    <span key={i} className={`text-[10px] font-bold uppercase px-2 py-1 border border-current rounded-full opacity-60`}>
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                    </motion.div>

                </div>

            </div>
        </div>
    );
};

// Simple icon for the import
const AlertTriangle = ({ size }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
        <line x1="12" y1="9" x2="12" y2="13"></line>
        <line x1="12" y1="17" x2="12.01" y2="17"></line>
    </svg>
);

export default PortfolioMaker;
