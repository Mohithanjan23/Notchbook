import { useRef } from 'react';
import { useResume } from '../../../context/ResumeContext';

const CoverLetterTemplate = () => {
    const { resumeData } = useResume();
    const { coverLetter, personalInfo } = resumeData;
    const componentRef = useRef();

    return (
        <div
            ref={componentRef}
            id="resume-preview"
            className="bg-white w-[210mm] min-h-[297mm] shadow-2xl p-[20mm] text-base text-gray-800 flex flex-col"
            style={{ fontFamily: 'Merriweather, serif' }}
        >
            {/* Header - Matching Resume Header Style (Simplified) */}
            <header className="border-b-2 border-gray-800 pb-6 mb-8">
                <h1 className="text-4xl font-bold uppercase tracking-wide text-gray-900 mb-2">
                    {personalInfo.fullName || 'Your Name'}
                </h1>
                <div className="flex flex-col text-sm text-gray-600">
                    {personalInfo.email && <span>{personalInfo.email}</span>}
                    {personalInfo.phone && <span>{personalInfo.phone}</span>}
                    {personalInfo.address && <span>{personalInfo.address}</span>}
                    {personalInfo.website && <span>{personalInfo.website}</span>}
                </div>
            </header>

            {/* Recipient Info */}
            <section className="mb-8">
                <div className="text-gray-900 font-bold">{coverLetter.recipient || 'Hiring Manager'}</div>
                <div className="text-gray-700">{coverLetter.company}</div>
                <div className="text-gray-700 whitespace-pre-line">{coverLetter.address}</div>
                <div className="mt-4 text-gray-600 font-medium">{coverLetter.date}</div>
            </section>

            {/* Content */}
            <section className="flex-1 space-y-6 leading-relaxed text-gray-800 text-justify">
                <p>{coverLetter.opening}</p>
                <p className="whitespace-pre-line">{coverLetter.body}</p>
                <div>
                    <p className="mb-4">{coverLetter.closing}</p>
                    <p className="font-bold">{personalInfo.fullName}</p>
                </div>
            </section>
        </div>
    );
};

export default CoverLetterTemplate;
