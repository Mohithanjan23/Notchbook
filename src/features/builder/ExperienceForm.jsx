import { useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import { Plus, Trash2, GripVertical, Briefcase, Sparkles } from 'lucide-react';
import MagicWrite from '../ai/MagicWrite';

const ExperienceForm = () => {
    const { resumeData, addSectionItem, updateSectionItem, removeSectionItem } = useResume();
    const { experience } = resumeData;
    const [activeMagicWrite, setActiveMagicWrite] = useState(null);

    return (
        <section className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl shadow-black/5 border border-white/50 transition-all hover:shadow-2xl hover:shadow-black/10">
            <h2 className="text-2xl font-bold mb-6 flex items-center justify-between text-primary">
                <div className="flex items-center gap-3">
                    <span className="w-1 h-8 bg-accent rounded-full inline-block"></span>
                    <span>Experience</span>
                </div>
                <button
                    onClick={() => addSectionItem('experience')}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-primary-light transition-all shadow-lg shadow-primary/20 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
                >
                    <Plus size={16} />
                    <span>Add Role</span>
                </button>
            </h2>

            <div className="space-y-6">
                {experience.map((item) => (
                    <div key={item.id} className="p-6 border border-gray-100/50 rounded-xl bg-gradient-to-br from-white to-gray-50 shadow-sm group hover:shadow-md transition-all">
                        <div className="flex justify-between items-start mb-4 border-b border-gray-100 pb-4">
                            <div className="flex items-center gap-3 text-text-main">
                                <span className="p-2 bg-blue-50 rounded-lg text-accent cursor-move hover:bg-blue-100 transition-colors">
                                    <GripVertical size={16} />
                                </span>
                                <span className="font-semibold text-sm uppercase tracking-wide text-text-muted">Role Details</span>
                            </div>
                            <button
                                onClick={() => removeSectionItem('experience', item.id)}
                                className="text-gray-400 hover:text-error transition-colors p-2 hover:bg-red-50 rounded-lg"
                                title="Remove Role"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">Company</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Acme Corp"
                                    value={item.company || ''}
                                    onChange={(e) => updateSectionItem('experience', item.id, 'company', e.target.value)}
                                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-text-main focus:ring-2 focus:ring-accent/10 focus:border-accent outline-none transition-all placeholder:text-gray-300 hover:border-gray-300 font-medium"
                                />
                            </div>
                            <div className="col-span-2">
                                <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">Role</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Senior Developer"
                                    value={item.role || ''}
                                    onChange={(e) => updateSectionItem('experience', item.id, 'role', e.target.value)}
                                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-text-main focus:ring-2 focus:ring-accent/10 focus:border-accent outline-none transition-all placeholder:text-gray-300 hover:border-gray-300"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">Start Date</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Jan 2020"
                                    value={item.startDate || ''}
                                    onChange={(e) => updateSectionItem('experience', item.id, 'startDate', e.target.value)}
                                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-text-main focus:ring-2 focus:ring-accent/10 focus:border-accent outline-none transition-all placeholder:text-gray-300 hover:border-gray-300"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">End Date</label>
                                <input
                                    type="text"
                                    placeholder="e.g. Present"
                                    value={item.endDate || ''}
                                    onChange={(e) => updateSectionItem('experience', item.id, 'endDate', e.target.value)}
                                    className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-text-main focus:ring-2 focus:ring-accent/10 focus:border-accent outline-none transition-all placeholder:text-gray-300 hover:border-gray-300"
                                />
                            </div>
                            <div className="col-span-2">
                                <div className="flex justify-between items-center mb-2">
                                    <label className="block text-xs font-semibold text-text-muted uppercase tracking-wider">Description</label>
                                    <button
                                        onClick={() => setActiveMagicWrite(activeMagicWrite === item.id ? null : item.id)}
                                        className="text-xs flex items-center gap-1.5 text-indigo-600 font-medium hover:bg-indigo-50 px-2 py-1 rounded-md transition-colors"
                                    >
                                        <Sparkles size={12} />
                                        Magic Write
                                    </button>
                                </div>
                                <div className="relative">
                                    <textarea
                                        placeholder="• Led a team of..."
                                        value={item.description || ''}
                                        onChange={(e) => updateSectionItem('experience', item.id, 'description', e.target.value)}
                                        className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-text-main focus:ring-2 focus:ring-accent/10 focus:border-accent outline-none transition-all placeholder:text-gray-300 hover:border-gray-300 min-h-[100px]"
                                    />
                                    {activeMagicWrite === item.id && (
                                        <MagicWrite
                                            onClose={() => setActiveMagicWrite(null)}
                                            onSelect={(phrase) => {
                                                const currentText = item.description || '';
                                                const newText = currentText ? `${currentText}\n• ${phrase}` : `• ${phrase}`;
                                                updateSectionItem('experience', item.id, 'description', newText);
                                                setActiveMagicWrite(null);
                                            }}
                                        />
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                {experience.length === 0 && (
                    <div className="text-center py-10 px-4 text-text-muted border-2 border-dashed border-gray-200 rounded-xl bg-gray-50/50 hover:bg-gray-50 transition-colors">
                        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3 text-gray-400">
                            <Briefcase size={20} />
                        </div>
                        <p className="font-medium">No experience added yet.</p>
                        <p className="text-sm opacity-70 mb-4">Add your work history to show your career growth.</p>
                        <button
                            onClick={() => addSectionItem('experience')}
                            className="text-accent hover:text-accent-hover font-medium text-sm hover:underline"
                        >
                            Add your first role
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default ExperienceForm;
