
import { useResume } from '../../context/ResumeContext';
import { Calendar, MapPin, Building, User } from 'lucide-react';

const CoverLetterForm = () => {
    const { resumeData, updateCoverLetter } = useResume();
    const { coverLetter } = resumeData;

    return (
        <div className="space-y-6">
            <section className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl shadow-black/5 border border-white/50">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-primary">
                    <span className="w-1 h-8 bg-accent rounded-full inline-block"></span>
                    Recipient Details
                </h2>
                <div className="grid grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-text-muted mb-1 flex items-center gap-2">
                            <User size={14} /> Recipient Name
                        </label>
                        <input
                            type="text"
                            value={coverLetter.recipient}
                            onChange={(e) => updateCoverLetter('recipient', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50/50 outline-none focus:ring-2 focus:ring-accent/10 focus:border-accent transition-all"
                            placeholder="Hiring Manager"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-text-muted mb-1 flex items-center gap-2">
                            <Building size={14} /> Company
                        </label>
                        <input
                            type="text"
                            value={coverLetter.company}
                            onChange={(e) => updateCoverLetter('company', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50/50 outline-none focus:ring-2 focus:ring-accent/10 focus:border-accent transition-all"
                            placeholder="Company Name"
                        />
                    </div>
                    <div className="col-span-2">
                        <label className="block text-sm font-medium text-text-muted mb-1 flex items-center gap-2">
                            <MapPin size={14} /> Company Address
                        </label>
                        <input
                            type="text"
                            value={coverLetter.address}
                            onChange={(e) => updateCoverLetter('address', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50/50 outline-none focus:ring-2 focus:ring-accent/10 focus:border-accent transition-all"
                            placeholder="123 Business Rd, City, Country"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-text-muted mb-1 flex items-center gap-2">
                            <Calendar size={14} /> Date
                        </label>
                        <input
                            type="date"
                            value={coverLetter.date}
                            onChange={(e) => updateCoverLetter('date', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50/50 outline-none focus:ring-2 focus:ring-accent/10 focus:border-accent transition-all"
                        />
                    </div>
                </div>
            </section>

            <section className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl shadow-black/5 border border-white/50">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-primary">
                    <span className="w-1 h-8 bg-accent rounded-full inline-block"></span>
                    Content
                </h2>
                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-text-muted mb-1">Opening</label>
                        <input
                            type="text"
                            value={coverLetter.opening}
                            onChange={(e) => updateCoverLetter('opening', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50/50 outline-none focus:ring-2 focus:ring-accent/10 focus:border-accent transition-all"
                            placeholder="Dear Hiring Manager,"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-text-muted mb-1">Body Paragraphs</label>
                        <textarea
                            value={coverLetter.body}
                            onChange={(e) => updateCoverLetter('body', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50/50 outline-none focus:ring-2 focus:ring-accent/10 focus:border-accent transition-all min-h-[300px]"
                            placeholder="I am writing to express my interest in..."
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-text-muted mb-1">Closing</label>
                        <input
                            type="text"
                            value={coverLetter.closing}
                            onChange={(e) => updateCoverLetter('closing', e.target.value)}
                            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-gray-50/50 outline-none focus:ring-2 focus:ring-accent/10 focus:border-accent transition-all"
                            placeholder="Sincerely,"
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CoverLetterForm;
