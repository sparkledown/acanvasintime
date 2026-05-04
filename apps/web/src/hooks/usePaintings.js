import { useState, useEffect } from 'react';
import pb from '@/lib/pocketbaseClient';

export const usePaintings = () => {
  const [paintings, setPaintings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getPaintings = async () => {
    try {
      setLoading(true);
      setError(null);
      const records = await pb.collection('paintings').getFullList({
        filter: 'status = "available"',
        sort: '-created',
        $autoCancel: false
      });
      setPaintings(records);
      return records;
    } catch (err) {
      setError(err.message);
      console.error('Error fetching paintings:', err);
      return [];
    } finally {
      setLoading(false);
    }
  };

  const getSoldPaintings = async () => {
    try {
      setLoading(true);
      setError(null);
      const records = await pb.collection('paintings').getFullList({
        filter: 'status = "sold"',
        sort: '-created',
        $autoCancel: false
      });
      setPaintings(records);
      return records;
    } catch (err) {
      setError(err.message);
      console.error('Error fetching sold paintings:', err);
      return [];
    } finally {
      setLoading(false);
    }
  };

  const getPaintingById = async (id) => {
    try {
      setLoading(true);
      setError(null);
      const record = await pb.collection('paintings').getOne(id, {
        $autoCancel: false
      });
      return record;
    } catch (err) {
      setError(err.message);
      console.error('Error fetching painting:', err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    paintings,
    loading,
    error,
    getPaintings,
    getSoldPaintings,
    getPaintingById
  };
};