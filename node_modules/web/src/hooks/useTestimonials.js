import { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient';

export const useTestimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getTestimonials = async () => {
    try {
      setLoading(true);
      setError(null);
      const records = await pb.collection('testimonials').getFullList({
        sort: '-created',
        $autoCancel: false
      });
      setTestimonials(records);
      return records;
    } catch (err) {
      setError(err.message);
      console.error('Error fetching testimonials:', err);
      return [];
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getTestimonials();
  }, []);

  return {
    testimonials,
    loading,
    error,
    getTestimonials
  };
};