import { useState, useEffect } from 'react';
import { supabase } from '../../supabaseClient';

export const useUserData = () => {
  const [userData, setUserData] = useState({
    id: null,
    full_name: '',
    email: '',
    role: '',
    others: '',
    completion: false,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const userEmail = localStorage.getItem('userEmail');

      if (!userEmail) {
        setError('No user email found in local storage. Please log in.');
        setLoading(false);
        return;
      }

      try {
        const { data: user, error: userError } = await supabase
          .from('users')
          .select('id, full_name, email, role, others, completion')
          .eq('email', userEmail)
          .single();

        if (userError) {
          console.error('Error fetching user:', userError);
          setError('User not found or invalid email.');
          setLoading(false);
          return;
        }

        if (!user) {
          setError('No user found for this email.');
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

    fetchUser();
  }, []);

  const updateUser = async (updateData) => {
    try {
      const { error } = await supabase
        .from('users')
        .update({
          ...updateData,
          updated_at: new Date().toISOString(),
        })
        .eq('id', userData.id);

      if (error) {
        console.error('Error updating user:', error);
        throw new Error('Failed to update profile.');
      }

      setUserData((prev) => ({ ...prev, ...updateData }));
      return { success: true };
    } catch (err) {
      console.error('Unexpected error:', err);
      throw err;
    }
  };

  return { userData, setUserData, loading, error, updateUser };
};