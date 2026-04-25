import { useState, useEffect } from 'react';
import { supabase } from '../../supabaseClient';

export const useCertificates = (userId) => {
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    const fetchCertificates = async () => {
      try {
        const { data: certs, error: certError } = await supabase
          .from('certificates')
          .select('id, course, date, duration, cert_number, completion')
          .eq('user_id', userId);

        if (certError) {
          console.error('Error fetching certificates:', certError);
          setError('Failed to fetch certificates.');
          setLoading(false);
          return;
        }

        setCertificates(certs || []);
        setLoading(false);
      } catch (err) {
        console.error('Unexpected error:', err);
        setError('An unexpected error occurred.');
        setLoading(false);
      }
    };

    fetchCertificates();
  }, [userId]);

  const generateCertNumber = (course) => {
    const prefixMap = {
      'Technical Product Management': 'TPM',
      'Growth Product Management': 'GPM',
      'Introduction to Product Management PM': 'IPM',
      'Intermediate Product Management PM': 'IMP',
    };
    const prefix = prefixMap[course] || 'CERT';
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let random = '';
    for (let i = 0; i < 4; i++) {
      random += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return `${prefix}-${random}`;
  };

  const createCertificate = async (certificateData) => {
    try {
      const { data, error } = await supabase
        .from('certificates')
        .insert([certificateData])
        .select()
        .single();

      if (error) throw error;

      setCertificates((prev) => [...prev, data]);
      return { success: true, data };
    } catch (error) {
      console.error('Error creating certificate:', error);
      throw new Error('Failed to generate certificate.');
    }
  };

  return { certificates, loading, error, generateCertNumber, createCertificate };
};

export const useCertificateById = (certificateId) => {
  const [certificate, setCertificate] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCertificateAndUser = async () => {
      try {
        const { data: cert, error: certError } = await supabase
          .from('certificates')
          .select('id, user_id, course, date, duration, cert_number')
          .eq('id', certificateId)
          .single();

        if (certError || !cert) {
          setError('Certificate not found.');
          setLoading(false);
          return;
        }

        setCertificate(cert);

        const { data: user, error: userError } = await supabase
          .from('users')
          .select('full_name')
          .eq('id', cert.user_id)
          .single();

        if (userError) {
          setError('User not found.');
          setLoading(false);
          return;
        }

        setUserData(user);
        setLoading(false);
      } catch (err) {
        console.error('Unexpected error:', err);
        setError('An unexpected error occurred.');
        setLoading(false);
      }
    };

    fetchCertificateAndUser();
  }, [certificateId]);

  return { certificate, userData, loading, error };
};