import { useRef } from 'react';
import { useResume } from '../../../context/ResumeContext';

const ModernTemplate = () => {
    const { resumeData } = useResume();
    const componentRef = useRef();

    const { personalInfo, experience, education, skills } = resumeData;

    return (
        <div
            ref={componentRef}
            id="resume-preview"
            className="bg-white w-[210mm] min-h-[297mm] shadow-2xl p-[20mm] text-sm text-gray-800"
            style={{ fontFamily: 'Inter, sans-serif' }}
        >
            {/* Header */}
            <header className="border-b-2 border-gray-800 pb-4 mb-6 flex justify-between items-start gap-6">
                <div className="flex-1">
                    <h1 className="text-4xl font-bold uppercase tracking-wide text-gray-900 mb-2">
                        {personalInfo.fullName || 'Your Name'}
                    </h1>
                    <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                        {personalInfo.email && <span>{personalInfo.email}</span>}
                        {personalInfo.phone && <span>• {personalInfo.phone}</span>}
                        {personalInfo.address && <span>• {personalInfo.address}</span>}
                        {personalInfo.website && <span>• {personalInfo.website}</span>}
                    </div>
                </div>
                {personalInfo.photo && (
                    <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-200 shrink-0">
                        <img src={personalInfo.photo} alt={personalInfo.fullName} className="w-full h-full object-cover" />
                    </div>
                )}
            </header>

            {/* Summary */}
            {personalInfo.summary && (
                <section className="mb-8">
                    <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-text-muted mb-4 flex items-center gap-2">
                        <span className="w-2 h-2 bg-accent rounded-full"></span>
                        Summary
                    </h2>
                    <p className="leading-relaxed text-gray-700 whitespace-pre-line text-justify">
                        {personalInfo.summary}
                    </p>
                </section>
            )}

            <div className="grid grid-cols-3 gap-8">
                {/* Main Column */}
                <div className="col-span-2 space-y-8">
                    {/* Experience */}
                    {experience.length > 0 && (
                        <section>
                            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-text-muted mb-4 flex items-center gap-2">
                                <span className="w-2 h-2 bg-accent rounded-full"></span>
                                Experience
                            </h2>
                            <div className="space-y-6">
                                {experience.map((exp) => (
                                    <div key={exp.id} className="relative pl-4 border-l-2 border-gray-100">
                                        <div className="absolute -left-[5px] top-1.5 w-2 h-2 bg-gray-300 rounded-full"></div>
                                        <div className="flex justify-between items-baseline mb-1">
                                            <h3 className="font-bold text-gray-900 text-lg">{exp.role}</h3>
                                        </div>
                                        <div className="flex justify-between text-sm mb-2">
                                            <span className="font-semibold text-primary">{exp.company}</span>
                                            <span className="text-gray-500 font-mono text-xs">{exp.startDate} - {exp.endDate}</span>
                                        </div>
                                        <p className="text-gray-700 whitespace-pre-line text-sm leading-relaxed">{exp.description}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

                {/* Sidebar Column */}
                <div className="space-y-8">
                    {/* Education */}
                    {education.length > 0 && (
                        <section>
                            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-text-muted mb-4 flex items-center gap-2">
                                <span className="w-2 h-2 bg-accent rounded-full"></span>
                                Education
                            </h2>
                            <div className="space-y-4">
                                {education.map((edu) => (
                                    <div key={edu.id} className="bg-gray-50 p-4 rounded-lg">
                                        <h3 className="font-bold text-gray-900">{edu.school}</h3>
                                        <div className="text-primary text-sm font-medium mb-1">{edu.degree}</div>
                                        <span className="text-gray-500 text-xs block">{edu.startDate} - {edu.endDate}</span>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Skills */}
                    {skills.length > 0 && (
                        <section>
                            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-text-muted mb-4 flex items-center gap-2">
                                <span className="w-2 h-2 bg-accent rounded-full"></span>
                                Skills
                            </h2>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((skill) => (
                                    <span key={skill.id} className="bg-primary/5 text-primary text-xs font-medium px-2.5 py-1 rounded">
                                        {skill.name}
                                    </span>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ModernTemplate;
