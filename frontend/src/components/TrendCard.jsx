import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, TrendingUp } from 'lucide-react';
import { formatDate, getCountryFlag, truncateText } from '../utils/helpers';

const TrendCard = ({ trend, showDetails = true }) => {
  const {
    id,
    title,
    description,
    source,
    category,
    country,
    score,
    createdAt,
    image,
  } = trend;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden hover:shadow-xl hover:scale-105 transition-all duration-300 group">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            e.target.src = 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800';
          }}
        />
        <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
          <TrendingUp className="h-4 w-4 text-green-600" />
          <span className="text-sm font-semibold text-gray-900 dark:text-white">{score}</span>
        </div>
        <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm rounded-lg px-2 py-1">
          <span className="text-xs font-medium text-white">{category}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <span className="text-lg">{getCountryFlag(country)}</span>
            <span className="text-sm text-gray-600 dark:text-gray-400">{country}</span>
          </div>
          <span className="text-sm text-gray-500 dark:text-gray-500">{formatDate(createdAt)}</span>
        </div>

        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {title}
        </h3>

        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3">
          {truncateText(description, 150)}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ExternalLink className="h-4 w-4 text-gray-500" />
            <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">{source}</span>
          </div>

          {showDetails && (
            <Link
              to={`/trend/${id}`}
              className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              View Details
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

// Compact version for related trends
export const TrendCardCompact = ({ trend }) => {
  return (
    <Link 
      to={`/trend/${trend.id}`}
      className="flex-shrink-0 w-64 bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow group"
    >
      <div className="relative h-36 overflow-hidden">
        <img
          src={trend.image}
          alt={trend.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
          onError={(e) => {
            e.target.src = 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=800';
          }}
        />
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1">
          <span className="text-xs font-semibold">{trend.score}</span>
        </div>
      </div>
      <div className="p-4">
        <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-1 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {trend.title}
        </h4>
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>{getCountryFlag(trend.country)} {trend.country}</span>
          <span>{trend.category}</span>
        </div>
      </div>
    </Link>
  );
};

export default TrendCard;