import React, { useState } from 'react';
import { Layout, Type, Palette, Move, Plus, Trash2, Eye, Monitor, Smartphone, Code, MousePointer2 } from 'lucide-react';

const WebBuilder = () => {
    const [elements, setElements] = useState([
        { id: 1, type: 'hero', title: 'Welcome to Future', subtitle: 'Start building amazing things today.', bg: 'bg-slate-900', padding: 12, margin: 0 },
        { id: 2, type: 'features', title: 'Our Features', items: ['Fast', 'Secure', 'Reliable'], bg: 'bg-slate-800', padding: 8, margin: 4 }
    ]);
    const [selectedId, setSelectedId] = useState(1);
    const [showGuides, setShowGuides] = useState(true);
    const [showExport, setShowExport] = useState(false);

    const selectedElement = elements.find(el => el.id === selectedId) || elements[0];

    const updateElement = (key, value) => {
        setElements(elements.map(el => el.id === selectedId ? { ...el, [key]: value } : el));
    };

    const addElement = (type) => {
        const newId = Math.max(...elements.map(e => e.id)) + 1;
        setElements([...elements, {
            id: newId,
            type,
            title: 'New Section',
            subtitle: 'Edit this text',
            items: ['Feature 1', 'Feature 2'],
            bg: 'bg-slate-900',
            padding: 8,
            margin: 2
        }]);
        setSelectedId(newId);
    };

    // Helper to map Tailwind classes to inline styles for GHL (since GHL won't have Tailwind by default)
    const generateBlueprint = () => {
        let guide = `GHL BUILDING BLUEPRINT\nTarget: Native Blocks (No Custom HTML)\n\n`;

        elements.forEach((el, index) => {
            const bgHex = {
                'bg-slate-900': '#0f172a',
                'bg-slate-800': '#1e293b',
                'bg-blue-900': '#1e3a8a',
                'bg-indigo-900': '#312e81',
                'bg-black': '#000000'
            }[el.bg] || '#0f172a';

            guide += `STEP ${index + 1}: ${el.type.toUpperCase()} SECTION\n`;
            guide += `--------------------------------------------------------\n`;
            guide += `1. Create a [FULL WIDTH SECTION]\n`;
            guide += `   ▸ Background Color: ${bgHex}\n`;
            guide += `   ▸ Padding: Top/Bottom ${el.padding * 4}px\n`;
            guide += `   ▸ Margin: Top/Bottom ${el.margin * 4}px\n\n`;

            if (el.type === 'hero') {
                guide += `2. Add a [1-COLUMN ROW]\n`;
                guide += `3. Add element: [HEADLINE]\n`;
                guide += `   ▸ Text: "${el.title}"\n`;
                guide += `   ▸ Color: #FFFFFF\n`;
                guide += `   ▸ Align: Center\n`;
                guide += `4. Add element: [SUB-HEADLINE]\n`;
                guide += `   ▸ Text: "${el.subtitle}"\n`;
                guide += `   ▸ Color: #94A3B8 (Slate-400)\n`;
                guide += `   ▸ Align: Center\n`;
                guide += `5. Add element: [BUTTON]\n`;
                guide += `   ▸ Text: "Get Started"\n`;
                guide += `   ▸ Background: White, Text: Black\n`;
            }
            else if (el.type === 'features') {
                guide += `2. Add a [3-COLUMN ROW] (or loop for columns)\n`;
                guide += `3. In each column, add:\n`;
                guide += `   ▸ [ICON] (Color: Blue)\n`;
                guide += `   ▸ [SUB-HEADLINE] (Text: "${el.items[0]}...")\n`;
                guide += `   ▸ [PARAGRAPH] (Description text)\n`;
                guide += `   ▸ *Tip: Build one column, then clone it!*\n`;
            }
            else if (el.type === 'cta') {
                guide += `2. Add a [1-COLUMN ROW]\n`;
                guide += `   ▸ Row Background: Linear Gradient (Blue to Indigo)\n`;
                guide += `   ▸ Row Borders: Radius 16px\n`;
                guide += `3. Add element: [HEADLINE]\n`;
                guide += `   ▸ Text: "${el.title}"\n`;
                guide += `   ▸ Color: White\n`;
                guide += `4. Add element: [BUTTON]\n`;
                guide += `   ▸ Text: "Start Now"\n`;
                guide += `   ▸ Button Color: Black\n`;
            }

            guide += `\n\n`;
        });

        return guide;
    };

    return (
        <div className="flex h-[calc(100vh-64px)] bg-[#0f172a] overflow-hidden animate-fade-in relative">

            {/* EXPORT MODAL */}
            {showExport && (
                <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-8 animate-in fade-in zoom-in duration-200">
                    <div className="bg-slate-900 border border-slate-700 w-full max-w-3xl rounded-2xl shadow-2xl flex flex-col h-[80vh]">
                        <div className="p-6 border-b border-slate-800 flex justify-between items-center">
                            <div>
                                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                    <Monitor className="text-blue-500" /> GHL Blueprint Mode
                                </h3>
                                <p className="text-slate-400 text-sm mt-1">Follow these steps in GoHighLevel to match your design using <b>Native Blocks</b>.</p>
                            </div>
                            <button onClick={() => setShowExport(false)} className="text-slate-500 hover:text-white"><Layout size={20} /></button>
                        </div>

                        <div className="flex-1 overflow-hidden p-0 bg-[#0d1117] relative group">
                            <textarea
                                readOnly
                                className="w-full h-full bg-transparent text-blue-300 font-mono text-xs p-6 resize-none focus:outline-none leading-relaxed"
                                value={generateBlueprint()}
                            />
                            <button
                                onClick={() => { navigator.clipboard.writeText(generateBlueprint()); alert('Blueprint copied!'); }}
                                className="absolute top-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-lg font-bold text-xs hover:bg-blue-500 transition opacity-0 group-hover:opacity-100 shadow-lg"
                            >
                                Copy Blueprint
                            </button>
                        </div>

                        <div className="p-4 border-t border-slate-800 bg-slate-900/50 flex justify-end">
                            <button onClick={() => setShowExport(false)} className="px-6 py-2 rounded-lg text-slate-300 hover:bg-slate-800 font-bold transition">Close</button>
                        </div>
                    </div>
                </div>
            )}

            {/* LEFT SIDEBAR: CONTROLS */}
            <div className="w-80 bg-slate-900 border-r border-slate-800 flex flex-col overflow-y-auto">
                <div className="p-6 border-b border-slate-800">
                    <h2 className="text-xl font-bold text-white flex items-center gap-2">
                        <Layout className="text-blue-500" />
                        Page Builder
                    </h2>
                    <p className="text-slate-400 text-xs mt-1">Design & Learn Mode</p>
                </div>

                {/* COMPONENT SELECTOR */}
                <div className="p-4 border-b border-slate-800">
                    <h3 className="text-xs font-bold text-slate-500 uppercase mb-3">Add Section</h3>
                    <div className="grid grid-cols-2 gap-2">
                        <button onClick={() => addElement('hero')} className="flex flex-col items-center p-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition border border-slate-700 hover:border-slate-500">
                            <div className="w-full h-8 bg-slate-600 rounded mb-2"></div>
                            <span className="text-xs font-medium text-slate-300">Hero</span>
                        </button>
                        <button onClick={() => addElement('features')} className="flex flex-col items-center p-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition border border-slate-700 hover:border-slate-500">
                            <div className="flex gap-1 w-full mb-2">
                                <div className="w-1/3 h-8 bg-slate-600 rounded"></div>
                                <div className="w-1/3 h-8 bg-slate-600 rounded"></div>
                                <div className="w-1/3 h-8 bg-slate-600 rounded"></div>
                            </div>
                            <span className="text-xs font-medium text-slate-300">Features</span>
                        </button>
                        <button onClick={() => addElement('cta')} className="flex flex-col items-center p-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition border border-slate-700 hover:border-slate-500">
                            <div className="w-full h-8 bg-blue-600/50 rounded mb-2"></div>
                            <span className="text-xs font-medium text-slate-300">Call to Action</span>
                        </button>
                    </div>
                </div>

                {/* ACTIVE ELEMENT EDITOR */}
                {selectedElement && (
                    <div className="p-6 space-y-6">
                        <div>
                            <h3 className="text-xs font-bold text-slate-500 uppercase mb-4 flex items-center justify-between">
                                Selected: {selectedElement.type}
                                <button onClick={() => setElements(elements.filter(e => e.id !== selectedElement.id))} className="text-red-400 hover:text-red-300">
                                    <Trash2 size={14} />
                                </button>
                            </h3>

                            {/* PADDING CONTROL */}
                            <div className="mb-6 group">
                                <div className="flex justify-between mb-2">
                                    <label className="text-sm font-medium text-green-400 flex items-center gap-2">
                                        <Move size={14} /> Padding (Internal Space)
                                    </label>
                                    <span className="text-xs text-slate-400 font-mono">p-{selectedElement.padding}</span>
                                </div>
                                <input
                                    type="range" min="0" max="24"
                                    value={selectedElement.padding}
                                    onChange={(e) => updateElement('padding', parseInt(e.target.value))}
                                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-green-500"
                                />
                                <p className="text-xs text-slate-500 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    Padding creates space <b>inside</b> the border.
                                </p>
                            </div>

                            {/* MARGIN CONTROL */}
                            <div className="mb-6 group">
                                <div className="flex justify-between mb-2">
                                    <label className="text-sm font-medium text-orange-400 flex items-center gap-2">
                                        <Move size={14} /> Margin (External Space)
                                    </label>
                                    <span className="text-xs text-slate-400 font-mono">m-{selectedElement.margin}</span>
                                </div>
                                <input
                                    type="range" min="0" max="12"
                                    value={selectedElement.margin}
                                    onChange={(e) => updateElement('margin', parseInt(e.target.value))}
                                    className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-orange-500"
                                />
                                <p className="text-xs text-slate-500 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    Margin creates space <b>outside</b> the border.
                                </p>
                            </div>

                            {/* TEXT CONTENT */}
                            <div className="space-y-3">
                                <label className="text-sm font-medium text-blue-400 flex items-center gap-2">
                                    <Type size={14} /> Content
                                </label>
                                <input
                                    type="text"
                                    value={selectedElement.title}
                                    onChange={(e) => updateElement('title', e.target.value)}
                                    className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                                    placeholder="Title"
                                />
                                {selectedElement.subtitle !== undefined && (
                                    <input
                                        type="text"
                                        value={selectedElement.subtitle}
                                        onChange={(e) => updateElement('subtitle', e.target.value)}
                                        className="w-full bg-slate-800 border border-slate-700 rounded p-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                                        placeholder="Subtitle"
                                    />
                                )}
                            </div>

                            {/* BACKGROUND */}
                            <div className="mt-6">
                                <label className="text-sm font-medium text-purple-400 flex items-center gap-2 mb-3">
                                    <Palette size={14} /> Background Color
                                </label>
                                <div className="flex gap-2 flex-wrap">
                                    {['bg-slate-900', 'bg-slate-800', 'bg-blue-900', 'bg-indigo-900', 'bg-black'].map(color => (
                                        <button
                                            key={color}
                                            onClick={() => updateElement('bg', color)}
                                            className={`w-8 h-8 rounded-full border-2 ${color.replace('bg-', 'bg-')} ${selectedElement.bg === color ? 'border-white' : 'border-transparent hover:border-slate-500'}`}
                                        />
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>
                )}
            </div>

            {/* RIGHT: PREVIEW AREA */}
            <div className="flex-1 flex flex-col bg-[#050912]">

                {/* TOOLBAR */}
                <div className="h-14 border-b border-slate-800 flex items-center justify-between px-6 bg-slate-900/50">
                    <div className="flex items-center gap-4">
                        <span className="text-sm font-bold text-slate-400">Preview Mode</span>
                        <div className="flex bg-slate-800 rounded-lg p-1">
                            <button className="p-1.5 rounded bg-slate-700 text-white"><Monitor size={14} /></button>
                            <button className="p-1.5 rounded hover:bg-slate-700 text-slate-400"><Smartphone size={14} /></button>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <label className="flex items-center gap-2 text-xs font-bold text-slate-400 cursor-pointer">
                            <input type="checkbox" checked={showGuides} onChange={(e) => setShowGuides(e.target.checked)} className="accent-blue-500" />
                            Show Layout Guides (Learn)
                        </label>
                        <button
                            onClick={() => setShowExport(true)}
                            className="bg-green-600 hover:bg-green-500 text-white px-4 py-1.5 rounded-lg text-sm font-bold flex items-center gap-2"
                        >
                            <Code size={14} /> Export Code
                        </button>
                    </div>
                </div>

                {/* CANVAS */}
                <div className="flex-1 overflow-y-auto p-12 custom-scrollbar">
                    <div className="max-w-4xl mx-auto min-h-[500px] bg-black rounded-lg shadow-2xl border border-slate-800 overflow-hidden relative">

                        {/* HEADER MOCKUP */}
                        <div className="h-16 border-b border-slate-800 flex items-center justify-between px-8 bg-opacity-50 absolute top-0 left-0 right-0 z-10 backdrop-blur-sm">
                            <div className="text-xl font-bold font-mono tracking-tighter">MyBrand</div>
                            <div className="flex gap-4 text-sm font-medium text-slate-300">
                                <span>Home</span>
                                <span>About</span>
                                <span>Contact</span>
                            </div>
                        </div>

                        {/* RENDER ELEMENTS */}
                        <div className="pt-0">
                            {elements.map((el) => (
                                <div
                                    key={el.id}
                                    onClick={() => setSelectedId(el.id)}
                                    className={`
                         relative cursor-pointer transition-all border-2
                         ${el.bg}
                         ${selectedElement?.id === el.id ? 'border-blue-500 z-10' : 'border-transparent hover:border-slate-700'}
                      `}
                                    style={{
                                        padding: `${el.padding * 0.25}rem`,
                                        margin: `${showGuides ? el.margin * 0.25 : 0}rem`, // Only show actual margin if guides are OFF, otherwise we visualize it differently? Actually CSS margin works same way.
                                        marginBottom: `${el.margin * 0.25}rem`,
                                        marginTop: `${el.margin * 0.25}rem`
                                    }}
                                >
                                    {/* EDUCATIONAL OVERLAYS (PADDING/MARGIN VISUALIZERS) */}
                                    {showGuides && selectedElement?.id === el.id && (
                                        <>
                                            {/* Margin Visualizer (Orange Strips outside) - CSS handles standard margin, but visualizer helps see it */}
                                            <div className="absolute -top-1 left-0 w-full h-1 bg-orange-500/20 pointer-events-none content-['Margin'] text-[8px] text-orange-500 text-center uppercase"></div>

                                            {/* Padding Visualizer (Green Box inside) */}
                                            <div
                                                className="absolute border-2 border-green-500/30 bg-green-500/5 pointer-events-none"
                                                style={{
                                                    inset: 0,
                                                    margin: 0, // Inset 0 covers the padding-box
                                                    // We want to visualize the padding area specifically.
                                                    // A simple border overlay is usually enough to show "This is the box"
                                                }}
                                            >
                                                <span className="absolute top-0 right-1 text-[8px] font-bold text-green-500 uppercase">Padding: p-{el.padding}</span>
                                            </div>
                                        </>
                                    )}

                                    {/* Actual Content Renderers */}
                                    {el.type === 'hero' && (
                                        <div className="text-center py-10">
                                            <h1 className="text-5xl font-bold text-white mb-4 tracking-tight leading-tight">{el.title}</h1>
                                            <p className="text-xl text-slate-400 max-w-2xl mx-auto">{el.subtitle}</p>
                                            <button className="mt-8 bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-slate-200 transition">Get Started</button>
                                        </div>
                                    )}

                                    {el.type === 'features' && (
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                                            {el.items.map((item, i) => (
                                                <div key={i} className="bg-slate-700/50 p-6 rounded-xl border border-slate-600">
                                                    <div className="w-12 h-12 bg-blue-500/20 rounded-lg mb-4 flex items-center justify-center text-blue-400">
                                                        <Monitor size={20} />
                                                    </div>
                                                    <h4 className="text-xl font-bold text-white mb-2">{item}</h4>
                                                    <p className="text-sm text-slate-400">Detailed explanation of this amazing feature goes here.</p>
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {el.type === 'cta' && (
                                        <div className="text-center bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8">
                                            <h2 className="text-3xl font-bold text-white mb-4">{el.title}</h2>
                                            <button className="bg-black text-white px-8 py-3 rounded-xl font-bold hover:scale-105 transition">Start Now</button>
                                        </div>
                                    )}

                                </div>
                            ))}

                            {/* EMPTY STATE / ADD HINT */}
                            {elements.length === 0 && (
                                <div className="h-64 flex items-center justify-center text-slate-500 border-2 border-dashed border-slate-800 rounded-xl m-8">
                                    <p>Click "Add Section" on the left to start building</p>
                                </div>
                            )}
                        </div>

                    </div>
                </div>

            </div>
        </div >
    );
};

export default WebBuilder;
