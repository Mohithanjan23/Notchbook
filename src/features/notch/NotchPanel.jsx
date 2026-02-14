
import { useMemo, useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import { analyzeResume, calculateATSScore } from './notchEngine';
import { Sparkles, AlertCircle, AlertTriangle, Info, CheckCircle2, ShieldCheck, Lightbulb } from 'lucide-react';

const NotchPanel = () => {
    const { resumeData } = useResume();
    const [activeTab, setActiveTab] = useState('suggestions'); // 'suggestions' | 'ats'

    const suggestions = useMemo(() => analyzeResume(resumeData), [resumeData]);
    const atsScore = useMemo(() => calculateATSScore(resumeData), [resumeData]);

    const score = Math.max(0, 100 - (suggestions.length * 10)); // Simple scoring metric

    const getIcon = (type) => {
        switch (type) {
            case 'critical': return <AlertCircle size={16} className="text-error" />;
            case 'warning': return <AlertTriangle size={16} className="text-warning" />;
            case 'expert': return <Lightbulb size={16} className="text-purple-500" />;
            default: return <Info size={16} className="text-info" />;
        }
    };

    const getColor = (type) => {
        switch (type) {
            case 'critical': return 'border-error/20 bg-error/5';
            case 'warning': return 'border-warning/20 bg-warning/5';
            case 'expert': return 'border-purple-500/20 bg-purple-50';
            default: return 'border-accent/20 bg-accent/5';
        }
    }

    return (
        <div className="w-80 border-l border-white/20 flex flex-col h-full bg-white/80 backdrop-blur-md z-20 shadow-2xl">
            <div className="p-6 border-b border-white/10 bg-gradient-to-br from-primary to-primary-light text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <Sparkles size={100} />
                </div>

                {/* Score Header */}
                <div className="relative z-10 mb-6">
                    <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="text-yellow-400" />
                        <h2 className="font-bold text-lg tracking-tight">AI Expert Score</h2>
                    </div>
                    <div className="flex items-end gap-2">
                        <span className="text-5xl font-bold tracking-tighter">{activeTab === 'suggestions' ? score : atsScore}</span>
                        <span className="text-sm opacity-80 mb-1 font-medium">/ 100</span>
                    </div>
                </div>

                {/* Tabs */}
                <div className="relative z-10 flex bg-black/20 p-1 rounded-lg">
                    <button
                        onClick={() => setActiveTab('suggestions')}
                        className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all ${activeTab === 'suggestions' ? 'bg-white text-primary shadow-sm' : 'text-white/70 hover:text-white'}`}
                    >
                        Suggestions
                    </button>
                    <button
                        onClick={() => setActiveTab('ats')}
                        className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-all ${activeTab === 'ats' ? 'bg-white text-primary shadow-sm' : 'text-white/70 hover:text-white'}`}
                    >
                        ATS Check
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50/50">
                {activeTab === 'ats' ? (
                    <div className="space-y-4">
                        <div className="p-4 bg-white/80 rounded-xl border border-green-100 shadow-sm">
                            <h3 className="flex items-center gap-2 font-bold text-gray-800 mb-3">
                                <ShieldCheck className="text-emerald-500" size={18} /> ATS Compatibility
                            </h3>
                            <div className="space-y-3 text-sm">
                                <div className="flex items-start gap-2">
                                    <CheckCircle2 size={14} className="text-emerald-500 mt-0.5" />
                                    <span className="text-gray-600">Standard fonts used (Inter/Serif)</span>
                                </div>
                                <div className="flex items-start gap-2">
                                    <CheckCircle2 size={14} className="text-emerald-500 mt-0.5" />
                                    <span className="text-gray-600">No complex graphics or tables</span>
                                </div>
                                <div className="flex items-start gap-2">
                                    <CheckCircle2 size={14} className="text-emerald-500 mt-0.5" />
                                    <span className="text-gray-600">Standard section headings</span>
                                </div>
                            </div>
                        </div>
                        <div className="text-xs text-gray-500 text-center leading-relaxed px-4">
                            Your resume is optimized for Applicant Tracking Systems. We use standard formatting to ensure your profile is parsed correctly.
                        </div>
                    </div>
                ) : (
                    suggestions.length === 0 ? (
                        <div className="text-center py-12 px-6 text-text-muted">
                            <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-emerald-50 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-500 shadow-sm">
                                <Sparkles size={32} />
                            </div>
                            <h3 className="text-gray-900 font-bold mb-2">All Systems Go!</h3>
                            <p className="text-sm text-gray-500">Your resume is looking fantastic. Great job!</p>
                        </div>
                    ) : (
                        suggestions.map(suggestion => (
                            <div key={suggestion.id} className={`p-4 rounded-xl border flex gap-3 ${getColor(suggestion.type)} transition-all hover:scale-[1.02] duration-300 cursor-default shadow-sm hover:shadow-md bg-white/50 backdrop-blur-sm`}>
                                <div className="mt-0.5 shrink-0">{getIcon(suggestion.type)}</div>
                                <div>
                                    <p className="text-sm text-text-main leading-relaxed font-medium">{suggestion.message}</p>
                                </div>
                            </div>
                        ))
                    )
                )}
                <div className="pb-8"></div>
            </div>
        </div>
    );
};

export default NotchPanel;
