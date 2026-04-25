import React, { useRef, useState } from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import logo from '../Sprints.png';
import signature from '../sign.png';

const Certificate = ({
  userName,
  course,
  date,
  duration,
  certNumber,
  shareableLink,
  organization = 'TheSprintSchool',
}) => {
  const certificateRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);

  // 🔹 DIRECT DOWNLOAD (STABLE CLIENT-ONLY)
  const handleDownload = async () => {
    setLoading(true);

    try {
      // ✅ Ensure fonts are loaded before capture
      if (document.fonts) {
        await document.fonts.ready;
      }

      const canvas = await html2canvas(certificateRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        windowWidth: 1056,
        windowHeight: 816,
      });

      const imgData = canvas.toDataURL('image/png');

      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [1056, 816],
        compress: true,
      });

      pdf.addImage(imgData, 'PNG', 0, 0, 1056, 816);
      pdf.save(`Certificate_${certNumber}.pdf`);

      setSuccess('Certificate downloaded successfully!');
    } catch (error) {
      console.error(error);
      setSuccess('Download failed');
    } finally {
      setLoading(false);
      setTimeout(() => setSuccess(null), 3000);
    }
  };

  return (
    <div className="flex flex-col items-center gap-8 py-10 bg-slate-100 min-h-screen">

      {/* CERTIFICATE */}
      <div
        ref={certificateRef}
        className="bg-white relative flex items-center justify-center overflow-hidden shadow-2xl"
        style={{ width: '1056px', height: '816px' }}
      >
        {/* FRAME */}
        <div className="absolute inset-0 m-8 border-[10px] border-double border-[#92400e]">
          <div className="absolute inset-0 m-2 border-2 border-[#d97706]/20" />
        </div>

        {/* CONTENT */}
        <div className="relative z-10 w-full h-full flex flex-col items-center py-16 px-24 text-center">

          {/* HEADER */}
          <div className="mb-10">
            <img src={logo} alt="Logo" className="w-24 h-24 mx-auto mb-4" />
            <h1 className="text-6xl font-serif font-bold text-[#78350f] tracking-widest">
              CERTIFICATE
            </h1>
            <p className="text-xl font-serif tracking-[0.4em] text-[#b45309] uppercase mt-2">
              of Completion
            </p>
          </div>

          {/* BODY */}
          <div className="flex flex-col items-center mb-14">
            <p className="italic text-gray-500 mb-6 text-lg">
              This is to certify that
            </p>

            {/* NAME (NO OVERLAP GUARANTEED) */}
            <div className="border-b-2 border-[#92400e] mb-8 w-[640px] min-h-[90px] flex items-end justify-center">
              <h2
                className="text-6xl font-bold text-gray-900 text-center"
                style={{
                  fontFamily: 'Brush Script MT, cursive',
                  lineHeight: '1.2',
                  whiteSpace: 'normal',
                }}
              >
                {userName}
              </h2>
            </div>

            <p className="text-gray-700 mb-4 text-lg">
              has successfully completed the professional course
            </p>

            <p className="text-3xl font-bold text-[#78350f] uppercase mb-6 text-center leading-snug max-w-[720px]">
              {course}
            </p>

            <p className="text-sm text-gray-400 uppercase tracking-widest">
              Duration:{' '}
              <span className="text-gray-800 font-bold">{duration}</span>
            </p>
          </div>

          {/* FOOTER */}
          <div className="w-full grid grid-cols-2 gap-32 px-10 mt-auto">
            {/* SIGNATURE */}
            <div className="text-center">
              <img src={signature} alt="Signature" className="h-16 mx-auto mb-2" />
              <p className="font-bold text-gray-800">Prince Zana</p>
              <p className="text-xs italic uppercase text-gray-500">
                Founder, {organization}
              </p>
            </div>

            {/* META */}
            <div className="text-right">
              <p className="text-xs text-gray-400 uppercase">Date</p>
              <p className="font-bold text-gray-800">{date}</p>

              <p className="text-xs text-gray-400 uppercase mt-4">
                Credential ID
              </p>
              <p className="font-mono text-[#b45309]">{certNumber}</p>
            </div>
          </div>
        </div>
      </div>

      {/* ACTION */}
      <button
        onClick={handleDownload}
        disabled={loading}
        className="bg-[#92400e] text-white px-6 py-3 rounded font-bold hover:bg-[#78350f] disabled:opacity-50"
      >
        {loading ? 'Generating…' : 'Download PDF'}
      </button>

      {success && (
        <p className="text-sm text-emerald-600 font-bold">{success}</p>
      )}
    </div>
  );
};

export default Certificate;
