import { useRef } from 'react';
import { useResume } from '../../../context/ResumeContext';

const CreativeTemplate = () => {
    const { resumeData } = useResume();
    const componentRef = useRef();

    const { personalInfo, experience, education, skills } = resumeData;

    return (
        <div
            ref={componentRef}
            id="resume-preview"
            className="bg-white w-[210mm] min-h-[297mm] shadow-2xl flex text-sm text-gray-800 overflow-hidden"
            style={{ fontFamily: 'Poppins, sans-serif' }}
        >
            {/* Sidebar */}
            <div className="w-1/3 bg-gray-900 text-white p-8 flex flex-col gap-8">
                <div className="text-center">
                    <div className="w-32 h-32 bg-gray-800 rounded-full mx-auto mb-6 border-4 border-gray-700 overflow-hidden flex items-center justify-center text-2xl font-bold text-gray-500 shadow-lg">
                        {personalInfo.photo ? (
                            <img src={personalInfo.photo} alt={personalInfo.fullName} className="w-full h-full object-cover" />
                        ) : (
                            <span>{personalInfo.fullName ? personalInfo.fullName.charAt(0) : 'N'}</span>
                        )}
                    </div>
                    <h1 className="text-2xl font-bold uppercase tracking-wide mb-2 leading-tight">
                        {personalInfo.fullName || 'Your Name'}
                    </h1>
                    <p className="text-gray-400 text-xs uppercase tracking-widest mt-2">{experience[0]?.role || 'Creative Role'}</p>
                </div>

                <div className="space-y-4 text-sm text-gray-300">
                    <div className="space-y-2">
                        <label className="text-xs uppercase tracking-widest text-gray-500 font-bold block">Contact</label>
                        {personalInfo.email && <div className="break-all">{personalInfo.email}</div>}
                        {personalInfo.phone && <div>{personalInfo.phone}</div>}
                        {personalInfo.address && <div>{personalInfo.address}</div>}
                        {personalInfo.website && <div className="text-blue-400">{personalInfo.website}</div>}
                    </div>

                    {education.length > 0 && (
                        <div className="space-y-3 pt-6 border-t border-gray-800">
                            <label className="text-xs uppercase tracking-widest text-gray-500 font-bold block">Education</label>
                            {education.map((edu) => (
                                <div key={edu.id}>
                                    <div className="font-bold text-white">{edu.school}</div>
                                    <div className="text-xs text-gray-400 mb-1">{edu.degree}</div>
                                    <div className="text-xs text-gray-500">{edu.startDate} - {edu.endDate}</div>
                                </div>
                            ))}
                        </div>
                    )}

                    {skills.length > 0 && (
                        <div className="space-y-3 pt-6 border-t border-gray-800">
                            <label className="text-xs uppercase tracking-widest text-gray-500 font-bold block">Skills</label>
                            <div className="flex flex-wrap gap-2">
                                {skills.map((skill) => (
                                    <span key={skill.id} className="bg-gray-800 px-2 py-1 rounded text-xs">
                                        {skill.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Main Content */}
            <div className="w-2/3 p-8 bg-white text-gray-800">
                {personalInfo.summary && (
                    <section className="mb-10">
                        <h2 className="text-2xl font-bold mb-4 text-gray-900 flex items-center gap-3">
                            <span className="w-8 h-1 bg-gray-900"></span>
                            Profile
                        </h2>
                        <p className="leading-relaxed text-gray-600">
                            {personalInfo.summary}
                        </p>
                    </section>
                )}

                {experience.length > 0 && (
                    <section>
                        <h2 className="text-2xl font-bold mb-6 text-gray-900 flex items-center gap-3">
                            <span className="w-8 h-1 bg-gray-900"></span>
                            Experience
                        </h2>
                        <div className="space-y-8 pl-2">
                            {experience.map((exp) => (
                                <div key={exp.id} className="relative pl-6 border-l-2 border-gray-200">
                                    <div className="absolute -left-[5px] top-2 w-2 h-2 bg-gray-900 rounded-full"></div>
                                    <div className="mb-2">
                                        <h3 className="font-bold text-xl text-gray-900">{exp.role}</h3>
                                        <div className="flex justify-between items-center mt-1">
                                            <span className="font-semibold text-gray-700 uppercase tracking-wider text-xs">{exp.company}</span>
                                            <span className="text-gray-400 text-xs font-mono">{exp.startDate} - {exp.endDate}</span>
                                        </div>
                                    </div>
                                    <p className="text-gray-600 text-sm leading-relaxed">{exp.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};

export default CreativeTemplate;
