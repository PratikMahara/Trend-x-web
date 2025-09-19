import React, { createContext, useContext, useState, useCallback } from 'react';
import api from '../utils/api';
import { mockTrends, mockVideos } from '../utils/helpers';

const TrendContext = createContext();

export const useTrends = () => {
  const context = useContext(TrendContext);
  if (!context) {
    throw new Error('useTrends must be used within a TrendProvider');
  }
  return context;
};

export const TrendProvider = ({ children }) => {
  const [trends, setTrends] = useState([]);
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);
  const [filters, setFilters] = useState({
    category: '',
    country: '',
    search: '',
  });
  const [page, setPage] = useState(1);

  const fetchTrends = useCallback(async (reset = false) => {
    try {
      setLoading(true);
      setError(null);
      
      // Mock data for development
      const newTrends = [...mockTrends];
      
      if (reset) {
        setTrends(newTrends);
        setPage(1);
      } else {
        setTrends(prev => [...prev, ...newTrends]);
      }
      
      // In production, use:
      // const params = {
      //   page: reset ? 1 : page,
      //   limit: 10,
      //   ...filters,
      // };
      // const response = await api.get('/trends', { params });
      // const { data, hasMore } = response.data;
      
      // if (reset) {
      //   setTrends(data);
      //   setPage(2);
      // } else {
      //   setTrends(prev => [...prev, ...data]);
      //   setPage(prev => prev + 1);
      // }
      // setHasMore(hasMore);
      
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch trends');
    } finally {
      setLoading(false);
    }
  }, [filters, page]);

  const fetchTrendDetails = async (id) => {
    try {
      setLoading(true);
      setError(null);
      
      // Mock data for development
      const trend = mockTrends.find(t => t.id === parseInt(id));
      if (!trend) throw new Error('Trend not found');
      
      return {
        ...trend,
        fullDescription: trend.description + ' This is a detailed explanation of the trend with more comprehensive information about the topic.',
        relatedTrends: mockTrends.filter(t => t.id !== parseInt(id)).slice(0, 3),
      };
      
      // In production, use:
      // const response = await api.get(`/trends/${id}`);
      // return response.data;
      
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch trend details');
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const fetchTrendSummary = async (id) => {
    try {
      // Mock AI summary for development
      return {
        summary: 'This trend represents a significant development in its field, with widespread implications for the future. The AI analysis indicates high engagement and potential for continued growth.',
        keyPoints: [
          'High engagement across multiple demographics',
          'Significant impact on related industries',
          'Strong potential for future development',
          'Global reach and influence',
        ],
      };
      
      // In production, use:
      // const response = await api.post('/summary', { trendId: id });
      // return response.data;
      
    } catch (err) {
      console.error('Failed to fetch AI summary:', err);
      return null;
    }
  };

  const fetchVideos = useCallback(async (reset = false) => {
    try {
      setLoading(true);
      setError(null);
      
      // Mock data for development
      const newVideos = [...mockVideos];
      
      if (reset) {
        setVideos(newVideos);
        setPage(1);
      } else {
        setVideos(prev => [...prev, ...newVideos]);
      }
      
      // In production, use:
      // const params = {
      //   page: reset ? 1 : page,
      //   limit: 10,
      // };
      // const response = await api.get('/videos', { params });
      // const { data, hasMore } = response.data;
      
      // if (reset) {
      //   setVideos(data);
      //   setPage(2);
      // } else {
      //   setVideos(prev => [...prev, ...data]);
      //   setPage(prev => prev + 1);
      // }
      // setHasMore(hasMore);
      
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch videos');
    } finally {
      setLoading(false);
    }
  }, [page]);

  const uploadVideo = async (formData) => {
    try {
      setLoading(true);
      setError(null);
      
      // Mock upload for development
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In production, use:
      // const response = await api.post('/videos', formData, {
      //   headers: {
      //     'Content-Type': 'multipart/form-data',
      //   },
      // });
      
      return { success: true, message: 'Video uploaded successfully!' };
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload video');
      return { success: false, error: err.response?.data?.message || 'Failed to upload video' };
    } finally {
      setLoading(false);
    }
  };

  const updateFilters = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
    setPage(1);
  };

  const value = {
    trends,
    videos,
    loading,
    error,
    hasMore,
    filters,
    fetchTrends,
    fetchTrendDetails,
    fetchTrendSummary,
    fetchVideos,
    uploadVideo,
    updateFilters,
  };

  return (
    <TrendContext.Provider value={value}>
      {children}
    </TrendContext.Provider>
  );
};