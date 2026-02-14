import { useResume } from '../../context/ResumeContext';
import { Layout, Check } from 'lucide-react';

const templates = [
    { id: 'modern', name: 'Modern', color: 'bg-blue-500' },
    { id: 'professional', name: 'Professional', color: 'bg-slate-700' },
    { id: 'creative', name: 'Creative', color: 'bg-purple-600' }
];

const TemplateSelector = () => {
    const { resumeData, updateMeta } = useResume();
    const activeTemplate = resumeData.meta.template || 'modern';

    return (
        <div className=" bg-white/50 backdrop-blur-sm p-4 rounded-xl border border-white/20 shadow-sm mb-6">
            <div className="flex items-center gap-2 mb-3 text-gray-700 font-semibold uppercase text-xs tracking-wider">
                <Layout size={14} />
                <span>Select Template</span>
            </div>
            <div className="grid grid-cols-3 gap-3">
                {templates.map((t) => (
                    <button
                        key={t.id}
                        onClick={() => updateMeta('template', t.id)}
                        className={`relative group overflow-hidden rounded-lg border-2 transition-all duration-300 ${activeTemplate === t.id
                                ? 'border-primary ring-2 ring-primary/20 scale-[1.02]'
                                : 'border-transparent hover:border-gray-300 hover:scale-[1.02]'
                            }`}
                    >
                        <div className={`h-16 ${t.color} opacity-80 group-hover:opacity-100 transition-opacity`}></div>
                        <div className="bg-white p-2 text-center text-xs font-medium text-gray-700 border-t border-gray-100">
                            {t.name}
                        </div>
                        {activeTemplate === t.id && (
                            <div className="absolute top-1 right-1 bg-white rounded-full p-0.5 shadow-sm text-primary">
                                <Check size={12} strokeWidth={3} />
                            </div>
                        )}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default TemplateSelector;
