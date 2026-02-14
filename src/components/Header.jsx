import { useState } from 'react';
import { Download, Github, LogIn, LogOut, User } from 'lucide-react';
import { useResume } from '../context/ResumeContext';
import { useAuth } from '../context/AuthContext';
import AuthModal from '../features/auth/AuthModal';

import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const Header = () => {
    const { resumeData } = useResume();
    const { user, signOut } = useAuth();
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

    const handleDownload = async () => {
        const input = document.getElementById('resume-preview');
        if (!input) {
            console.error('Resume preview element not found!');
            return;
        }

        const canvas = await html2canvas(input, {
            scale: 2, // Increase scale for better resolution
            useCORS: true, // Enable CORS for images if any
        });

        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const imgWidth = 210; // A4 width in mm
        const pageHeight = 297; // A4 height in mm
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        let heightLeft = imgHeight;
        let position = 0;

        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;

        while (heightLeft >= 0) {
            position = heightLeft - imgHeight;
            pdf.addPage();
            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;
        }

        pdf.save(`${resumeData.personalInfo?.fullName || 'resume'}.pdf`);
    };

    return (
        <header className="h-16 border-b border-border bg-surface px-6 flex items-center justify-between sticky top-0 z-50">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
                    N
                </div>
                <h1 className="text-xl font-bold text-primary">Notchbook</h1>
            </div>

            <div className="flex items-center gap-3">
                {user ? (
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-full text-xs font-medium text-gray-700">
                            <User size={14} />
                            <span className="max-w-[100px] truncate">{user.email}</span>
                        </div>
                        <button
                            onClick={() => signOut()}
                            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-all"
                            title="Sign Out"
                        >
                            <LogOut size={18} />
                        </button>
                    </div>
                ) : (
                    <button
                        onClick={() => setIsAuthModalOpen(true)}
                        className="flex items-center gap-2 px-4 py-2 text-gray-700 font-medium hover:bg-gray-100 rounded-lg transition-all text-sm"
                    >
                        <LogIn size={18} />
                        <span>Sign In</span>
                    </button>
                )}

                <div className="h-6 w-px bg-gray-200 mx-1"></div>

                <a
                    href="https://github.com/Mohith-H/Notchbook"
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 text-gray-500 hover:text-gray-900 transition-colors"
                >
                    <Github size={20} />
                </a>

                <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-lg font-medium shadow-lg shadow-primary/25 hover:bg-primary-light hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 transition-all"
                >
                    <Download size={18} />
                    <span>Download PDF</span>
                </button>
            </div>

            <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
        </header>
    );
};

export default Header;
