
import { useResume } from '../../context/ResumeContext';
import ExperienceForm from './ExperienceForm';
import EducationForm from './EducationForm';
import SkillsForm from './SkillsForm';
import CoverLetterForm from './CoverLetterForm';

import TemplateSelector from './TemplateSelector';
import PhotoUpload from './PhotoUpload';
import { FileText, Mail } from 'lucide-react';

const Editor = () => {
    const { resumeData, updatePersonalInfo, activeDoc, setActiveDoc } = useResume();

    return (
        <div className="flex-1 overflow-y-auto bg-gray-50/80 backdrop-blur-sm p-8 scrollbar-thin scrollbar-thumb-gray-300">
            <div className="max-w-2xl mx-auto space-y-6 pb-20">
                {/* Tab Switcher */}
                <div className="flex bg-white/50 p-1 rounded-xl shadow-sm border border-white/20 mb-6">
                    <button
                        onClick={() => setActiveDoc('resume')}
                        className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${activeDoc === 'resume'
                            ? 'bg-white text-primary shadow-sm'
                            : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        <FileText size={16} /> Resume
                    </button>
                    <button
                        onClick={() => setActiveDoc('coverLetter')}
                        className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${activeDoc === 'coverLetter'
                            ? 'bg-white text-primary shadow-sm'
                            : 'text-gray-500 hover:text-gray-700'
                            }`}
                    >
                        <Mail size={16} /> Cover Letter
                    </button>
                </div>

                {activeDoc === 'resume' ? (
                    <>
                        <TemplateSelector />

                        <section className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl shadow-black/5 border border-white/50 transition-all hover:shadow-2xl hover:shadow-black/10">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-primary">
                                <span className="w-1 h-8 bg-accent rounded-full inline-block"></span>
                                Personal Information
                            </h2>
                            <div className="mb-8">
                                <PhotoUpload />
                            </div>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="col-span-2">
                                    <label className="block text-sm font-medium text-text-muted mb-1">Full Name</label>
                                    <input
                                        type="text"
                                        value={resumeData.personalInfo.fullName}
                                        onChange={(e) => updatePersonalInfo('fullName', e.target.value)}
                                        className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50/50 text-text-main focus:bg-white focus:ring-2 focus:ring-accent/10 focus:border-accent outline-none transition-all placeholder:text-gray-400 hover:border-gray-300"
                                        placeholder="John Doe"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-text-muted mb-1">Email</label>
                                    <input
                                        type="email"
                                        value={resumeData.personalInfo.email}
                                        onChange={(e) => updatePersonalInfo('email', e.target.value)}
                                        className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50/50 text-text-main focus:bg-white focus:ring-2 focus:ring-accent/10 focus:border-accent outline-none transition-all placeholder:text-gray-400 hover:border-gray-300"
                                        placeholder="john@example.com"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-text-muted mb-1">Phone</label>
                                    <input
                                        type="tel"
                                        value={resumeData.personalInfo.phone}
                                        onChange={(e) => updatePersonalInfo('phone', e.target.value)}
                                        className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50/50 text-text-main focus:bg-white focus:ring-2 focus:ring-accent/10 focus:border-accent outline-none transition-all placeholder:text-gray-400 hover:border-gray-300"
                                        placeholder="+1 (555) 000-0000"
                                    />
                                </div>

                                <div className="col-span-2">
                                    <label className="block text-sm font-medium text-text-muted mb-1">Address</label>
                                    <input
                                        type="text"
                                        value={resumeData.personalInfo.address}
                                        onChange={(e) => updatePersonalInfo('address', e.target.value)}
                                        className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50/50 text-text-main focus:bg-white focus:ring-2 focus:ring-accent/10 focus:border-accent outline-none transition-all placeholder:text-gray-400 hover:border-gray-300"
                                        placeholder="City, Country"
                                    />
                                </div>

                                <div className="col-span-2">
                                    <label className="block text-sm font-medium text-text-muted mb-1">Website / LinkedIn</label>
                                    <input
                                        type="text"
                                        value={resumeData.personalInfo.website}
                                        onChange={(e) => updatePersonalInfo('website', e.target.value)}
                                        className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50/50 text-text-main focus:bg-white focus:ring-2 focus:ring-accent/10 focus:border-accent outline-none transition-all placeholder:text-gray-400 hover:border-gray-300"
                                        placeholder="linkedin.com/in/johndoe"
                                    />
                                </div>

                                <div className="col-span-2">
                                    <label className="block text-sm font-medium text-text-muted mb-1">Professional Summary</label>
                                    <textarea
                                        value={resumeData.personalInfo.summary}
                                        onChange={(e) => updatePersonalInfo('summary', e.target.value)}
                                        className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50/50 text-text-main focus:bg-white focus:ring-2 focus:ring-accent/10 focus:border-accent outline-none transition-all placeholder:text-gray-400 hover:border-gray-300 min-h-[120px]"
                                        placeholder="Briefly describe your professional background..."
                                    />
                                </div>
                            </div>
                        </section>

                        <ExperienceForm />
                        <EducationForm />
                        <SkillsForm />
                    </>
                ) : (
                    <CoverLetterForm />
                )}
            </div>
        </div>
    );
};

export default Editor;
