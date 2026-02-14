
import { useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import { X, Sparkles } from 'lucide-react';

const SkillsForm = () => {
    const { resumeData, removeSectionItem, addItemWithData } = useResume();
    const { skills } = resumeData;
    const [newSkill, setNewSkill] = useState('');

    const handleAddSkill = (e) => {
        e.preventDefault();
        if (!newSkill.trim()) return;

        addItemWithData('skills', { name: newSkill.trim(), level: 'Expert' });
        setNewSkill('');
    };

    return (
        <section className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl shadow-black/5 border border-white/50 transition-all hover:shadow-2xl hover:shadow-black/10">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-primary">
                <span className="w-1 h-8 bg-accent rounded-full inline-block"></span>
                Skills & Expertise
            </h2>

            <form onSubmit={handleAddSkill} className="flex gap-3 mb-6">
                <div className="relative flex-1">
                    <input
                        type="text"
                        value={newSkill}
                        onChange={(e) => setNewSkill(e.target.value)}
                        placeholder="Add a skill (e.g. React, Python)"
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-white shadow-sm text-text-main focus:ring-2 focus:ring-accent/10 focus:border-accent outline-none transition-all placeholder:text-gray-400 hover:border-gray-300"
                    />
                    <Sparkles size={18} className="absolute left-3 top-3.5 text-gray-400" />
                </div>
                <button
                    type="submit"
                    disabled={!newSkill.trim()}
                    className="px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary-light transition-all shadow-lg shadow-primary/20 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Add
                </button>
            </form>

            {skills.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                        <div key={skill.id} className="group bg-accent/5 hover:bg-accent/10 text-accent-hover px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium border border-accent/10 transition-all cursor-default animate-fadeIn">
                            <span>{skill.name}</span>
                            <button
                                onClick={() => removeSectionItem('skills', skill.id)}
                                className="text-accent/40 hover:text-error transition-colors p-0.5 rounded-full hover:bg-white"
                            >
                                <X size={14} />
                            </button>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-8 text-text-muted bg-gray-50/50 rounded-xl border border-dashed border-gray-200">
                    <p>No skills added yet. Add skills to highlight your expertise.</p>
                </div>
            )}
        </section>
    );
};

export default SkillsForm;
