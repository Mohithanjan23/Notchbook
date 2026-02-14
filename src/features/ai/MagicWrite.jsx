import { useState } from 'react';
import { Sparkles, Wand2, X } from 'lucide-react';

const POWER_PHRASES = {
    'Software Engineer': [
        "Architected scalable solutions using...",
        "Developed robust APIs handling...",
        "Optimized database performance by...",
        "Led a team of developers to deliver...",
    ],
    'Product Manager': [
        "Defined product roadmap and strategy...",
        "Increased user engagement by...",
        "Collaborated with cross-functional teams...",
        "Launched feature X resulting in...",
    ],
    'Designer': [
        "Designed user-centric interfaces...",
        "Created high-fidelity prototypes...",
        "Conducted user research to inform...",
        "Established design system for...",
    ],
    'General': [
        "Spearheaded initiative to...",
        "Streamlined processes resulting in...",
        "Managed budget of $...",
        "Awarded Employee of the Month for...",
    ]
};

const MagicWrite = ({ onSelect, onClose }) => {
    const [category, setCategory] = useState('General');

    return (
        <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-100 z-50 overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-3 flex justify-between items-center text-white">
                <div className="flex items-center gap-2 font-bold text-sm">
                    <Wand2 size={16} /> Magic Write
                </div>
                <button onClick={onClose} className="hover:bg-white/20 rounded-full p-1 transition-colors">
                    <X size={14} />
                </button>
            </div>

            <div className="p-2 bg-gray-50 border-b flex gap-2 overflow-x-auto scrollbar-none">
                {Object.keys(POWER_PHRASES).map(cat => (
                    <button
                        key={cat}
                        onClick={() => setCategory(cat)}
                        className={`text-xs px-3 py-1 rounded-full whitespace-nowrap transition-colors ${category === cat ? 'bg-indigo-100 text-indigo-700 font-medium' : 'text-gray-600 hover:bg-gray-200'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            <div className="p-2 max-h-60 overflow-y-auto">
                {POWER_PHRASES[category].map((phrase, idx) => (
                    <button
                        key={idx}
                        onClick={() => onSelect(phrase)}
                        className="w-full text-left text-sm p-2 hover:bg-indigo-50 rounded-lg text-gray-700 hover:text-indigo-700 transition-colors mb-1 group flex items-center justify-between"
                    >
                        <span>{phrase}</span>
                        <Sparkles size={12} className="opacity-0 group-hover:opacity-100 text-indigo-500" />
                    </button>
                ))}
            </div>
        </div>
    );
};

export default MagicWrite;
