import React, { useState } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const CertificateActions = ({ certificateRef, certNumber, shareableLink, onDownloadComplete }) => {
  const [success, setSuccess] = useState(null);
  const [isDownloading, setIsDownloading] = useState(false);




  const handleDownload = async () => {
    setIsDownloading(true);
    const input = certificateRef.current;
    
    try {
      const canvas = await html2canvas(input, {
        scale: 3,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
        width: 1056,
        height: 816
      });

      const imgData = canvas.toDataURL('image/jpeg', 1.0);
      
      // Standard certificate size: 11x8.5 inches landscape (279.4mm x 215.9mm)
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: [279.4, 215.9]
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight, '', 'FAST');
      pdf.save(`certificate_${certNumber}.pdf`);

      if (onDownloadComplete) {
        onDownloadComplete();
      }

      setSuccess('Certificate downloaded successfully!');
      setTimeout(() => setSuccess(null), 3000);
    } catch (error) {
      console.error('Error downloading certificate:', error);
    } finally {
      setIsDownloading(false);
    }
  };





  
  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareableLink).then(() => {
      setSuccess('Link copied to clipboard!');
      setTimeout(() => setSuccess(null), 3000);
    }).catch((err) => {
      console.error('Error copying link:', err);
    });
  };

  return (
    <div>
      {success && (
        <p className="text-green-500 text-center mb-4 font-medium">{success}</p>
      )}
      
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
          onClick={handleDownload}
          disabled={isDownloading}
          className="w-full bg-yellow-600 text-white py-3 px-6 rounded-lg hover:bg-yellow-700 transition duration-300 sm:w-auto font-semibold disabled:opacity-50"
        >
          {isDownloading ? 'Generating PDF...' : 'Download as PDF'}
        </button>
        {shareableLink && (
          <button
            onClick={handleCopyLink}
            className="w-full bg-yellow-600 text-white py-3 px-6 rounded-lg hover:bg-yellow-700 transition duration-300 sm:w-auto font-semibold"
          >
            Copy Shareable Link
          </button>
        )}
      </div>

      {shareableLink && (
        <p className="mt-6 text-center text-gray-600 text-sm">
          Shareable Link:{' '}
          <a href={shareableLink} className="text-yellow-600 hover:underline break-all">
            {shareableLink}
          </a>
        </p>
      )}
    </div>
  );
};

export default CertificateActions;