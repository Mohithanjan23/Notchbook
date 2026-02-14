import { useRef } from 'react';
import { useResume } from '../../context/ResumeContext';
import { Upload, X, Image as ImageIcon } from 'lucide-react';

const PhotoUpload = () => {
    const { resumeData, updatePersonalInfo } = useResume();
    const { photo } = resumeData.personalInfo;
    const fileInputRef = useRef(null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                updatePersonalInfo('photo', reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemove = () => {
        updatePersonalInfo('photo', null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    return (
        <div className="flex items-center gap-4">
            <div className="relative group">
                <div className={`w-20 h-20 rounded-xl overflow-hidden border-2 ${photo ? 'border-primary' : 'border-gray-200 border-dashed'} flex items-center justify-center bg-gray-50 transition-all`}>
                    {photo ? (
                        <img src={photo} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                        <ImageIcon className="text-gray-300" size={24} />
                    )}
                </div>
                {photo && (
                    <button
                        onClick={handleRemove}
                        className="absolute -top-2 -right-2 bg-white text-error shadow-md rounded-full p-1 border border-gray-100 hover:bg-gray-50 transition-colors"
                        title="Remove photo"
                    >
                        <X size={12} />
                    </button>
                )}
            </div>

            <div className="flex-1">
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*"
                    className="hidden"
                    id="photo-upload"
                />
                <label
                    htmlFor="photo-upload"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 text-gray-700 text-xs font-semibold rounded-lg hover:bg-gray-50 hover:border-gray-300 transition-all cursor-pointer shadow-sm"
                >
                    <Upload size={14} />
                    {photo ? 'Change Photo' : 'Upload Photo'}
                </label>
                <p className="text-xs text-text-muted mt-2">
                    Recommended: Square JPG or PNG, max 1MB.
                </p>
            </div>
        </div>
    );
};

export default PhotoUpload;
