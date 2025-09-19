import React from 'react';

const Loader = ({ size = 'medium', text = 'Loading...' }) => {
  const sizeClasses = {
    small: 'h-4 w-4',
    medium: 'h-8 w-8',
    large: 'h-12 w-12',
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-2">
      <div className={`animate-spin rounded-full border-4 border-gray-300 border-t-blue-600 ${sizeClasses[size]}`}></div>
      {text && <p className="text-gray-600 dark:text-gray-400 text-sm">{text}</p>}
    </div>
  );
};

// Skeleton loader for trend cards
export const TrendCardSkeleton = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden animate-pulse">
      <div className="h-48 bg-gray-300 dark:bg-gray-700"></div>
      <div className="p-6">
        <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
        <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-full mb-2"></div>
        <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-5/6 mb-4"></div>
        <div className="flex justify-between items-center">
          <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-1/4"></div>
          <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-1/4"></div>
        </div>
      </div>
    </div>
  );
};

// Skeleton loader for video cards
export const VideoCardSkeleton = () => {
  return (
    <div className="w-full h-screen bg-gray-900 relative animate-pulse">
      <div className="w-full h-full bg-gray-800"></div>
      <div className="absolute bottom-20 left-4 right-4">
        <div className="h-4 bg-gray-700 rounded w-3/4 mb-2"></div>
        <div className="h-3 bg-gray-700 rounded w-1/2"></div>
      </div>
      <div className="absolute right-4 bottom-32 space-y-6">
        <div className="w-12 h-12 bg-gray-700 rounded-full"></div>
        <div className="w-12 h-12 bg-gray-700 rounded-full"></div>
        <div className="w-12 h-12 bg-gray-700 rounded-full"></div>
      </div>
    </div>
  );
};

export default Loader;