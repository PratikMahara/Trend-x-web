import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink, TrendingUp, Share2, Heart, MessageCircle, Sparkles } from 'lucide-react';
import { TrendCardCompact } from '../components/TrendCard';
import Loader from '../components/Loader';
import Error from '../components/Error';
import { useTrends } from '../context/TrendContext';
import { formatDate, getCountryFlag, formatNumber } from '../utils/helpers';

const TrendDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { fetchTrendDetails, fetchTrendSummary, loading, error } = useTrends();
  
  const [trend, setTrend] = useState(null);
  const [aiSummary, setAiSummary] = useState(null);
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);

  useEffect(() => {
    const loadTrendDetails = async () => {
      try {
        const trendData = await fetchTrendDetails(id);
        setTrend(trendData);
        setLikesCount(trendData.likes || Math.floor(Math.random() * 1000) + 100);
      } catch (err) {
        console.error('Failed to load trend details:', err);
      }
    };

    if (id) {
      loadTrendDetails();
    }
  }, [id, fetchTrendDetails]);

  const loadAiSummary = async () => {
    setIsLoadingSummary(true);
    try {
      const summary = await fetchTrendSummary(id);
      setAiSummary(summary);
    } catch (err) {
      console.error('Failed to load AI summary:', err);
    } finally {
      setIsLoadingSummary(false);
    }
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikesCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: trend.title,
          text: trend.description,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      // You could show a toast notification here
    }
  };

  if (loading && !trend) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <Loader text="Loading trend details..." />
      </div>
    );
  }

  if (error && !trend) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Error message={error} onRetry={() => window.location.reload()} />
      </div>
    );
  }

  if (!trend) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Error message="Trend not found" showRetry={false} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Back Button */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-4">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back</span>
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-6">
        {/* Hero Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden mb-8">
          <div className="relative h-64 md:h-80">
            <img
              src={trend.image}
              alt={trend.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src = 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            
            {/* Score Badge */}
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
              <span className="font-bold text-gray-900">{trend.score}</span>
            </div>

            {/* Category Badge */}
            <div className="absolute top-4 left-4 bg-blue-600 rounded-lg px-3 py-1">
              <span className="text-white font-medium">{trend.category}</span>
            </div>

            {/* Title Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h1 className="text-3xl md:text-4xl font-bold mb-2">{trend.title}</h1>
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-1">
                  <span>{getCountryFlag(trend.country)}</span>
                  <span>{trend.country}</span>
                </div>
                <span>{formatDate(trend.createdAt)}</span>
                <div className="flex items-center space-x-1">
                  <ExternalLink className="h-4 w-4" />
                  <span>{trend.source}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Bar */}
          <div className="p-6 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <button
                  onClick={handleLike}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    isLiked
                      ? 'bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  <Heart className={`h-5 w-5 ${isLiked ? 'fill-current' : ''}`} />
                  <span>{formatNumber(likesCount)}</span>
                </button>

                <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors">
                  <MessageCircle className="h-5 w-5" />
                  <span>Comment</span>
                </button>

                <button
                  onClick={handleShare}
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg transition-colors"
                >
                  <Share2 className="h-5 w-5" />
                  <span>Share</span>
                </button>
              </div>

              {!aiSummary && (
                <button
                  onClick={loadAiSummary}
                  disabled={isLoadingSummary}
                  className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-lg transition-all disabled:opacity-50"
                >
                  {isLoadingSummary ? (
                    <Loader size="small" />
                  ) : (
                    <>
                      <Sparkles className="h-5 w-5" />
                      <span>Get AI Summary</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">About This Trend</h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {trend.fullDescription || trend.description}
              </p>
            </div>

            {/* AI Summary */}
            {aiSummary && (
              <div className="bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-xl shadow-lg p-6 border border-purple-200 dark:border-purple-800">
                <div className="flex items-center space-x-2 mb-4">
                  <Sparkles className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                  <h2 className="text-2xl font-bold text-purple-900 dark:text-purple-100">AI Analysis</h2>
                </div>
                
                <p className="text-purple-800 dark:text-purple-200 leading-relaxed mb-6">
                  {aiSummary.summary}
                </p>

                <div>
                  <h3 className="font-semibold text-purple-900 dark:text-purple-100 mb-3">Key Insights:</h3>
                  <ul className="space-y-2">
                    {aiSummary.keyPoints.map((point, index) => (
                      <li key={index} className="flex items-start space-x-2 text-purple-700 dark:text-purple-300">
                        <span className="block w-2 h-2 bg-purple-600 dark:bg-purple-400 rounded-full mt-2 flex-shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Trend Stats */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Trend Statistics</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400">Trend Score</span>
                  <span className="font-bold text-green-600">{trend.score}/100</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400">Category</span>
                  <span className="font-medium text-gray-900 dark:text-white">{trend.category}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400">Origin</span>
                  <div className="flex items-center space-x-1">
                    <span>{getCountryFlag(trend.country)}</span>
                    <span className="font-medium text-gray-900 dark:text-white">{trend.country}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400">Source</span>
                  <span className="font-medium text-gray-900 dark:text-white">{trend.source}</span>
                </div>
              </div>
            </div>

            {/* Related Trends */}
            {trend.relatedTrends && trend.relatedTrends.length > 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Related Trends</h3>
                <div className="space-y-4">
                  {trend.relatedTrends.map((relatedTrend) => (
                    <TrendCardCompact key={relatedTrend.id} trend={relatedTrend} />
                  ))}
                </div>
                <Link 
                  to="/"
                  className="block text-center mt-4 text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
                >
                  View More Trends
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrendDetails;