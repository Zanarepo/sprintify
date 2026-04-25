import React, { useRef } from 'react';
import { useParams } from 'react-router-dom';
import { useCertificateById } from './useCertificates';
import Certificate from './Certificate';
import CertificateActions from './CertificateActions';

const CertificateViewer = () => {
  const { id } = useParams();
  const { certificate, userData, loading, error } = useCertificateById(id);
  const certificateRef = useRef(null);

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-yellow-100 to-white flex items-center justify-center p-4">
        <p className="text-red-500 text-center">{error}</p>
      </div>
    );
  }

  if (loading || !certificate || !userData) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-yellow-100 to-white flex items-center justify-center p-4">
        <p className="text-center">Loading certificate...</p>
      </div>
    );
  }

  const shareableLink = `${window.location.origin}/certificate/${id}`;

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-100 to-white flex items-center justify-center p-4">
      <div className="w-full max-w-4xl p-6 bg-white shadow-2xl rounded-xl border border-yellow-600 sm:p-8">
        <h1 className="text-2xl font-bold text-yellow-600 mb-6 text-center sm:text-3xl">
          Certificate of Completion
        </h1>

        <div className="flex justify-center overflow-x-auto mb-6 bg-gray-100 p-4 rounded-lg">
          <div style={{ transform: 'scale(0.75)', transformOrigin: 'top center' }}>
            <Certificate
              ref={certificateRef}
              userName={userData.full_name}
              course={certificate.course}
              date={certificate.date}
              duration={certificate.duration}
              certNumber={certificate.cert_number}
            />
          </div>
        </div>

        <CertificateActions
          certificateRef={certificateRef}
          certNumber={certificate.cert_number}
          shareableLink={shareableLink}
        />
      </div>
    </div>
  );
};

export default CertificateViewer;