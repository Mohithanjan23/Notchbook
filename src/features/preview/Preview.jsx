import { useResume } from '../../context/ResumeContext';
import ModernTemplate from './templates/ModernTemplate';
import ProfessionalTemplate from './templates/ProfessionalTemplate';
import CreativeTemplate from './templates/CreativeTemplate';
import CoverLetterTemplate from './templates/CoverLetterTemplate';

const Preview = () => {
    const { resumeData, activeDoc } = useResume();
    const { meta } = resumeData;

    if (activeDoc === 'coverLetter') {
        return (
            <div className="flex-1 bg-gray-100 p-8 overflow-y-auto flex justify-center scrollbar-thin scrollbar-thumb-gray-300">
                <CoverLetterTemplate />
            </div>
        );
    }

    const getTemplate = () => {
        switch (meta.template) {
            case 'professional':
                return <ProfessionalTemplate />;
            case 'creative':
                return <CreativeTemplate />;
            case 'modern':
            default:
                return <ModernTemplate />;
        }
    };

    return (
        <div className="flex-1 bg-gray-100 p-8 overflow-y-auto flex justify-center scrollbar-thin scrollbar-thumb-gray-300">
            {getTemplate()}
        </div>
    );
};

export default Preview;
