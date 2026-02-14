import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const downloadPDF = async () => {
    const element = document.getElementById('resume-preview');
    if (!element) return;

    try {
        const canvas = await html2canvas(element, {
            scale: 2, // Higher scale for better quality
            useCORS: true,
            logging: false,
            backgroundColor: '#ffffff'
        });

        const imgData = canvas.toDataURL('image/jpeg', 1.0);
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();

        // Calculate image height based on width to maintain aspect ratio
        const imgProps = pdf.getImageProperties(imgData);
        const imgHeight = (imgProps.height * pdfWidth) / imgProps.width;

        // If content overlaps a page, we might need multi-page logic, 
        // but for now let's assume single page or scale to fit, or simple pagination
        // For MVP, single page A4 scaling or simple addPage

        let heightLeft = imgHeight;
        let position = 0;

        pdf.addImage(imgData, 'JPEG', 0, position, pdfWidth, imgHeight);
        heightLeft -= pdfHeight;

        while (heightLeft > 0) {
            position = heightLeft - imgHeight; // This logic might be slightly off for multi-page, but let's stick to single page primary support
            pdf.addPage();
            pdf.addImage(imgData, 'JPEG', 0, position, pdfWidth, imgHeight);
            heightLeft -= pdfHeight;
        }

        // Simplified: Just one page for now as standard resumes are 1 page usually.
        // If it's long, html2canvas captures the whole tall div. 
        // jsPDF will squeeze it or cut it.
        // Let's stick to standard single page addImage for now to avoid complexity.

        // Actually, let's just do:
        // pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, imgHeight);
        // If it's taller than A4, it will be cut or scaled. 
        // Ideally we want 1 page resume.

        pdf.save('notchbook-resume.pdf');
    } catch (error) {
        console.error('PDF Export failed', error);
    }
};
