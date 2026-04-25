import React, { useState, useRef, useEffect } from 'react';
import { useUserData } from './useUserData';
import { useCertificates } from './useCertificates';
import ProfileForm from './ProfileForm';
import CertificateSettings from './CertificateSettings';
import Certificate from './Certificate';
import CertificateActions from './CertificateActions';

const Profile = () => {
  const { userData, setUserData, loading: userLoading, error: userError, updateUser } = useUserData();
  const { certificates, generateCertNumber, createCertificate } = useCertificates(userData.id);
  
  const [date, setDate] = useState('');
  const [duration, setDuration] = useState('6 weeks');
  const [certNumber, setCertNumber] = useState('');
  const [shareableLink, setShareableLink] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showCertificate, setShowCertificate] = useState(false);
  const [hasDownloaded, setHasDownloaded] = useState(false);
  
  const certificateRef = useRef(null);

  useEffect(() => {
    const downloaded = localStorage.getItem('hasDownloaded') === 'true';
    setHasDownloaded(downloaded);

    if (certificates.length > 0) {
      const cert = certificates[0];
      setShowCertificate(true);
      setCertNumber(cert.cert_number);
      setDate(cert.date);
      setDuration(cert.duration);
      setShareableLink(`${window.location.origin}/certificate/${cert.id}`);
    }
  }, [certificates]);

  useEffect(() => {
    if (userError) {
      setError(userError);
    }
  }, [userError]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    
    try {
      const updateData = {
        full_name: userData.full_name,
        email: userData.email,
        others: userData.others,
      };
      
      if (!hasDownloaded) {
        updateData.role = userData.role;
      }

      await updateUser(updateData);
      setSuccess('Profile updated successfully!');
      setError(null);
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError('Failed to update profile.');
    }
  };

  const handleGetCertificate = async () => {
    if (!userData.completion) {
      setError('You have not completed any courses yet.');
      setShowCertificate(false);
      return;
    }

    if (!userData.id) {
      setError('User data not loaded. Please try again.');
      return;
    }

    if (certificates.length > 0) {
      setShowCertificate(true);
      setError(null);
      return;
    }

    const newCertNumber = generateCertNumber(userData.role);
    setCertNumber(newCertNumber);
    setShowCertificate(true);

    try {
      const result = await createCertificate({
        user_id: userData.id,
        course: userData.role,
        date,
        duration,
        cert_number: newCertNumber,
        completion: true,
      });

      const link = `${window.location.origin}/certificate/${result.data.id}`;
      setShareableLink(link);
      setSuccess(`Certificate generated! Shareable link: ${link}`);
      setError(null);
    } catch (error) {
      setError('Failed to generate certificate.');
    }
  };

  const handleDownloadComplete = () => {
    if (!hasDownloaded) {
      setHasDownloaded(true);
      localStorage.setItem('hasDownloaded', 'true');
    }
  };

  if (error && !showCertificate) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-yellow-100 to-white flex items-center justify-center p-4">
        <p className="text-red-500 text-center">{error}</p>
      </div>
    );
  }

  if (userLoading || !userData.id) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-yellow-100 to-white flex items-center justify-center p-4">
        <p className="text-center">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-100 to-white flex items-center justify-center p-4">
      <div className="w-full max-w-4xl p-6 bg-white shadow-2xl rounded-xl border border-yellow-600 sm:p-8">
        <h1 className="text-2xl font-bold text-yellow-600 mb-6 text-center sm:text-3xl">
          User Profile
        </h1>

        <button
          onClick={handleGetCertificate}
          disabled={!userData.completion}
          className={`w-full bg-yellow-600 text-white py-3 rounded-lg mb-6 transition duration-300 sm:w-auto sm:px-6 font-semibold ${
            userData.completion ? 'hover:bg-yellow-700' : 'opacity-50 cursor-not-allowed'
          }`}
        >
          {certificates.length > 0 ? 'View Certificate' : 'Get Certificate'}
        </button>

        {success && <p className="text-green-500 text-center mb-4 font-medium">{success}</p>}
        {error && <p className="text-red-500 text-center mb-4">{error}</p>}

        <ProfileForm
          userData={userData}
          onInputChange={handleInputChange}
          onSubmit={handleUpdate}
          hasDownloaded={hasDownloaded}
        />

        <div className="border-t border-gray-200 pt-6 mt-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Certificate Settings</h2>
          <CertificateSettings
            date={date}
            duration={duration}
            onDateChange={setDate}
            onDurationChange={setDuration}
          />
        </div>

        {showCertificate && (
          <div className="mt-8">
            <div className="flex justify-center overflow-x-auto mb-6 bg-gray-100 p-4 rounded-lg">
              <div style={{ transform: 'scale(0.75)', transformOrigin: 'top center' }}>
                <Certificate
                  ref={certificateRef}
                  userName={userData.full_name}
                  course={userData.role}
                  date={date}
                  duration={duration}
                  certNumber={certNumber}
                />
              </div>
            </div>

            <CertificateActions
              certificateRef={certificateRef}
              certNumber={certNumber}
              shareableLink={shareableLink}
              onDownloadComplete={handleDownloadComplete}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;