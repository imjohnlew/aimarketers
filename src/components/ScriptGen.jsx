import React, { useState } from 'react';
import { Copy, RefreshCw, PenTool, MessageCircle, Send, Check } from 'lucide-react';

const ScriptGen = () => {
    const [activeCategory, setActiveCategory] = useState('outreach');
    const [inputs, setInputs] = useState({
        clientName: '',
        service: 'Video Editing',
        industry: 'Real Estate',
        painPoint: 'inconsistent posting',
        proof: 'getting 50k views for a local broker',
        cta: 'send a quick demo'
    });
    const [copiedIndex, setCopiedIndex] = useState(null);

    const categories = [
        { id: 'outreach', label: 'Cold Outreach', icon: <Send size={18} /> },
        { id: 'followup', label: 'Follow Up', icon: <RefreshCw size={18} /> },
        { id: 'objection', label: 'Handle "Too Expensive"', icon: <MessageCircle size={18} /> }
    ];

    const handleCopy = (text, index) => {
        navigator.clipboard.writeText(text);
        setCopiedIndex(index);
        setTimeout(() => setCopiedIndex(null), 2000);
    };

    const generateScripts = () => {
        const { clientName, service, industry, painPoint, proof, cta } = inputs;
        const name = clientName || 'there';

        if (activeCategory === 'outreach') {
            return [
                {
                    title: 'The "Direct-Value" Pitch (Straightforward)',
                    text: `Hi ${name}, I've been following your ${industry} content and noticed you're struggling with ${painPoint}.\n\nI specialize in ${service} and recently helped a client by ${proof}.\n\nWould you be open to letting me ${cta}?`
                },
                {
                    title: 'The "Pattern Interrupt" (Casual & Short)',
                    text: `Hey ${name} - huge fan of the ${industry} work you're doing. Quick question:\n\nIf I could fix your ${painPoint} (like I did by ${proof}), would that be worth a 5-min chat?`
                },
                {
                    title: 'The "Free Value" (High Conversion)',
                    text: `Hi ${name},\n\nI made a mock-up to solve your ${painPoint} problem. I used my experience ${proof} to design it specifically for your ${industry} brand.\n\nDo you want me to send it over? No strings attached.`
                }
            ];
        } else if (activeCategory === 'followup') {
            return [
                {
                    title: 'The "Gentle Nudge" (2 Days Later)',
                    text: `Hi ${name}, just floating this to the top of your inbox. Did you get a chance to review my ${service} proposal?`
                },
                {
                    title: 'The "New Idea" (Value Add)',
                    text: `Hey ${name}, I was thinking about your ${industry} project and had another idea about fixing ${painPoint}. Even if we don't work together, I think you should try [Strategy X]. Let me know if you want the details.`
                }
            ];
        } else if (activeCategory === 'objection') {
            return [
                {
                    title: 'The "Pivot" (Focus on ROI)',
                    text: `I completely understand that budget is tight. However, think about the cost of *not* fixing ${painPoint}.\n\nMy ${service} isn't an expense, it's an investment that recently generated ${proof} for others. Can we look at the numbers again?`
                },
                {
                    title: 'The "Scope Drop" (Maintain Rate)',
                    text: `I hear you, ${name}. My rates are based on the high quality (${proof}) I provide. I can't lower the rate, but I can reduce the scope. For example, we could remove [Feature Y] for now?`
                }
            ];
        }
        return [];
    };

    return (
        <div className="max-w-6xl mx-auto p-4 md:p-8 pt-12 animate-fade-in flex flex-col md:flex-row gap-8 h-[calc(100vh-2rem)]">

            {/* LEFT: INPUTS */}
            <div className="w-full md:w-1/3 flex flex-col gap-6">
                <div>
                    <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                        <PenTool className="text-purple-500" size={32} />
                        Script Vault
                    </h2>
                    <p className="text-slate-400 text-sm">Fill in the blanks. Get perfect scripts.</p>
                </div>

                {/* CATEGORY TABS */}
                <div className="flex bg-slate-900 p-1 rounded-xl">
                    {categories.map(cat => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-bold transition ${activeCategory === cat.id ? 'bg-purple-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
                        >
                            {cat.icon} {cat.label}
                        </button>
                    ))}
                </div>

                {/* FORM */}
                <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 space-y-4 shadow-xl">
                    <div>
                        <label className="text-xs font-bold text-slate-500 uppercase">Client Name</label>
                        <input type="text" value={inputs.clientName} onChange={e => setInputs({ ...inputs, clientName: e.target.value })} className="w-full bg-slate-800 border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-purple-500" placeholder="e.g. John" />
                    </div>
                    <div>
                        <label className="text-xs font-bold text-slate-500 uppercase">Their Industry / Niche</label>
                        <input type="text" value={inputs.industry} onChange={e => setInputs({ ...inputs, industry: e.target.value })} className="w-full bg-slate-800 border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-purple-500" />
                    </div>
                    <div>
                        <label className="text-xs font-bold text-slate-500 uppercase">Their Pain Point</label>
                        <input type="text" value={inputs.painPoint} onChange={e => setInputs({ ...inputs, painPoint: e.target.value })} className="w-full bg-slate-800 border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-purple-500" />
                    </div>
                    <div className="pt-4 border-t border-slate-800">
                        <label className="text-xs font-bold text-purple-400 uppercase">My Service</label>
                        <input type="text" value={inputs.service} onChange={e => setInputs({ ...inputs, service: e.target.value })} className="w-full bg-slate-800 border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-purple-500" />
                    </div>
                    <div>
                        <label className="text-xs font-bold text-purple-400 uppercase">My Proof / Result</label>
                        <input type="text" value={inputs.proof} onChange={e => setInputs({ ...inputs, proof: e.target.value })} className="w-full bg-slate-800 border-slate-700 rounded-lg p-3 text-white focus:outline-none focus:border-purple-500" />
                    </div>
                </div>
            </div>

            {/* RIGHT: OUTPUTS */}
            <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
                <div className="space-y-6">
                    {generateScripts().map((script, index) => (
                        <div key={index} className="bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-purple-500/50 rounded-2xl p-6 transition-all group">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="font-bold text-lg text-purple-200">{script.title}</h3>
                                <button
                                    onClick={() => handleCopy(script.text, index)}
                                    className={`p-2 rounded-lg transition ${copiedIndex === index ? 'bg-green-500 text-white' : 'bg-slate-700 text-slate-400 hover:bg-white hover:text-black'}`}
                                >
                                    {copiedIndex === index ? <Check size={18} /> : <Copy size={18} />}
                                </button>
                            </div>
                            <div className="bg-black/30 p-4 rounded-xl border border-slate-700/50">
                                <p className="font-mono text-sm text-slate-300 whitespace-pre-wrap leading-relaxed">
                                    {script.text}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-8 p-6 bg-purple-900/20 border border-purple-500/20 rounded-2xl flex items-start gap-4">
                    <div className="bg-purple-500/20 p-2 rounded-lg text-purple-400 shrink-0">
                        <PenTool size={24} />
                    </div>
                    <div>
                        <h4 className="font-bold text-purple-200">Pro Tip</h4>
                        <p className="text-sm text-purple-300/80 mt-1">Never just copy-paste. Read it out loud first. If it sounds like a robot, rewrite it to sound like YOU.</p>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default ScriptGen;
