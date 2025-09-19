import React from 'react';
import { RefreshCw, AlertCircle } from 'lucide-react';

const Error = ({ 
  message = 'Something went wrong', 
  onRetry = null,
  showRetry = true 
}) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-8">
      <div className="text-center">
        <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          Oops! Something went wrong
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md">
          {message}
        </p>
        {showRetry && onRetry && (
          <button
            onClick={onRetry}
            className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Try Again</span>
          </button>
        )}
      </div>
    </div>
  );
};

// Network error component
export const NetworkError = ({ onRetry }) => {
  return (
    <Error 
      message="Please check your internet connection and try again."
      onRetry={onRetry}
    />
  );
};

// Not found component
export const NotFound = ({ message = 'The page you\'re looking for doesn\'t exist.' }) => {
  return (
    <Error 
      message={message}
      showRetry={false}
    />
  );
};

export default Error;