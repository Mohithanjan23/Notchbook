import { useRef } from 'react';
import { useResume } from '../../../context/ResumeContext';

const ProfessionalTemplate = () => {
    const { resumeData } = useResume();
    const componentRef = useRef();

    const { personalInfo, experience, education, skills } = resumeData;

    return (
        <div
            ref={componentRef}
            id="resume-preview"
            className="bg-white w-[210mm] min-h-[297mm] shadow-2xl p-[20mm] text-sm text-gray-900"
            style={{ fontFamily: 'Georgia, serif' }}
        >
            {/* Header */}
            <header className="text-center border-b border-gray-300 pb-6 mb-6">
                {personalInfo.photo && (
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden border border-gray-200">
                        <img src={personalInfo.photo} alt={personalInfo.fullName} className="w-full h-full object-cover" />
                    </div>
                )}
                <h1 className="text-3xl font-bold uppercase tracking-widest text-gray-900 mb-3">
                    {personalInfo.fullName || 'Your Name'}
                </h1>
                <div className="flex justify-center flex-wrap gap-4 text-sm text-gray-600">
                    {personalInfo.email && <span className="flex items-center gap-1">{personalInfo.email}</span>}
                    {personalInfo.phone && <span className="flex items-center gap-1">| {personalInfo.phone}</span>}
                    {personalInfo.address && <span className="flex items-center gap-1">| {personalInfo.address}</span>}
                    {personalInfo.website && <span className="flex items-center gap-1">| {personalInfo.website}</span>}
                </div>
            </header>

            {/* Summary */}
            {personalInfo.summary && (
                <section className="mb-6">
                    <h2 className="text-sm font-bold uppercase tracking-wider border-b border-gray-900 mb-3 pb-1">
                        Professional Summary
                    </h2>
                    <p className="leading-relaxed text-gray-800 whitespace-pre-line text-justify">
                        {personalInfo.summary}
                    </p>
                </section>
            )}

            {/* Experience */}
            {experience.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-sm font-bold uppercase tracking-wider border-b border-gray-900 mb-3 pb-1">
                        Experience
                    </h2>
                    <div className="space-y-4">
                        {experience.map((exp) => (
                            <div key={exp.id}>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-bold text-gray-900 text-base">{exp.company}</h3>
                                    <span className="text-gray-600 italic text-sm">{exp.startDate} - {exp.endDate}</span>
                                </div>
                                <div className="text-gray-800 font-semibold mb-1 italic">{exp.role}</div>
                                <p className="text-gray-700 whitespace-pre-line leading-relaxed">{exp.description}</p>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Education */}
            {education.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-sm font-bold uppercase tracking-wider border-b border-gray-900 mb-3 pb-1">
                        Education
                    </h2>
                    <div className="space-y-2">
                        {education.map((edu) => (
                            <div key={edu.id} className="flex justify-between items-baseline">
                                <div>
                                    <div className="font-bold text-gray-900">{edu.school}</div>
                                    <div className="text-gray-800">{edu.degree}</div>
                                </div>
                                <div className="text-gray-600 italic text-sm">{edu.startDate} - {edu.endDate}</div>
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Skills */}
            {skills.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-sm font-bold uppercase tracking-wider border-b border-gray-900 mb-3 pb-1">
                        Skills
                    </h2>
                    <div className="text-gray-800 leading-relaxed">
                        {skills.map((skill, index) => (
                            <span key={skill.id}>
                                {skill.name}
                                {index < skills.length - 1 && <span className="mx-2 text-gray-400">•</span>}
                            </span>
                        ))}
                    </div>
                </section>
            )}
        </div>
    );
};

export default ProfessionalTemplate;
