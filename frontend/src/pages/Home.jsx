import React, { useEffect, useState, useCallback } from 'react';
import { Filter, ChevronDown } from 'lucide-react';
import TrendCard from '../components/TrendCard';
import Sidebar from '../components/Sidebar';
import Loader, { TrendCardSkeleton } from '../components/Loader';
import Error from '../components/Error';
import { useTrends } from '../context/TrendContext';
import { categories, countries, getCountryFlag } from '../utils/helpers';

const Home = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [categoryDropdown, setCategoryDropdown] = useState(false);
  const [countryDropdown, setCountryDropdown] = useState(false);
  
  const { 
    trends, 
    loading, 
    error, 
    hasMore, 
    filters, 
    fetchTrends, 
    updateFilters 
  } = useTrends();

  useEffect(() => {
    fetchTrends(true);
  }, [filters]);

  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      fetchTrends(false);
    }
  }, [loading, hasMore, fetchTrends]);

  // Infinite scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.innerHeight + document.documentElement.scrollTop !== document.documentElement.offsetHeight) return;
      loadMore();
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loadMore]);

  const handleCategorySelect = (category) => {
    updateFilters({ category: category === filters.category ? '' : category });
    setCategoryDropdown(false);
  };

  const handleCountrySelect = (country) => {
    updateFilters({ country: country === filters.country ? '' : country });
    setCountryDropdown(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="flex">
        {/* Sidebar */}
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* Main Content */}
        <div className="flex-1 lg:ml-0">
          {/* Header */}
          <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                    Global Trends
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Discover what's trending worldwide
                  </p>
                </div>

                {/* Mobile Filter Button */}
                <button
                  onClick={() => setSidebarOpen(true)}
                  className="lg:hidden flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Filter className="h-4 w-4" />
                  <span>Filters</span>
                </button>

                {/* Desktop Filters */}
                <div className="hidden lg:flex items-center space-x-4">
                  {/* Category Filter */}
                  <div className="relative">
                    <button
                      onClick={() => setCategoryDropdown(!categoryDropdown)}
                      className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
                    >
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {filters.category || 'All Categories'}
                      </span>
                      <ChevronDown className="h-4 w-4 text-gray-500" />
                    </button>
                    {categoryDropdown && (
                      <div className="absolute top-12 left-0 w-48 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg z-10">
                        <div className="py-1">
                          <button
                            onClick={() => handleCategorySelect('')}
                            className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600"
                          >
                            All Categories
                          </button>
                          {categories.map((category) => (
                            <button
                              key={category}
                              onClick={() => handleCategorySelect(category)}
                              className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                                filters.category === category
                                  ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
                                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
                              }`}
                            >
                              {category}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Country Filter */}
                  <div className="relative">
                    <button
                      onClick={() => setCountryDropdown(!countryDropdown)}
                      className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
                    >
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {filters.country ? (
                          <>
                            {getCountryFlag(filters.country)} {countries.find(c => c.code === filters.country)?.name}
                          </>
                        ) : (
                          'All Countries'
                        )}
                      </span>
                      <ChevronDown className="h-4 w-4 text-gray-500" />
                    </button>
                    {countryDropdown && (
                      <div className="absolute top-12 right-0 w-48 bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg shadow-lg z-10">
                        <div className="py-1">
                          <button
                            onClick={() => handleCountrySelect('')}
                            className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600"
                          >
                            All Countries
                          </button>
                          {countries.map((country) => (
                            <button
                              key={country.code}
                              onClick={() => handleCountrySelect(country.code)}
                              className={`w-full text-left px-4 py-2 text-sm transition-colors flex items-center space-x-2 ${
                                filters.country === country.code
                                  ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
                                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
                              }`}
                            >
                              <span>{getCountryFlag(country.code)}</span>
                              <span>{country.name}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Trends Grid */}
          <div className="max-w-7xl mx-auto p-6">
            {error && (
              <Error 
                message={error} 
                onRetry={() => fetchTrends(true)} 
              />
            )}

            {!error && (
              <>
                {/* Active Filters */}
                {(filters.category || filters.country) && (
                  <div className="mb-6 flex flex-wrap gap-2">
                    {filters.category && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200">
                        Category: {filters.category}
                        <button
                          onClick={() => updateFilters({ category: '' })}
                          className="ml-2 text-blue-600 hover:text-blue-800"
                        >
                          ×
                        </button>
                      </span>
                    )}
                    {filters.country && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200">
                        {getCountryFlag(filters.country)} {countries.find(c => c.code === filters.country)?.name}
                        <button
                          onClick={() => updateFilters({ country: '' })}
                          className="ml-2 text-green-600 hover:text-green-800"
                        >
                          ×
                        </button>
                      </span>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {trends.map((trend) => (
                    <TrendCard key={trend.id} trend={trend} />
                  ))}

                  {/* Loading Skeletons */}
                  {loading && Array.from({ length: 6 }).map((_, index) => (
                    <TrendCardSkeleton key={index} />
                  ))}
                </div>

                {/* No Results */}
                {!loading && trends.length === 0 && (
                  <div className="text-center py-12">
                    <div className="text-gray-400 text-6xl mb-4">📊</div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      No trends found
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Try adjusting your filters to see more results.
                    </p>
                  </div>
                )}

                {/* Load More */}
                {!loading && hasMore && trends.length > 0 && (
                  <div className="text-center mt-8">
                    <button
                      onClick={loadMore}
                      className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                    >
                      Load More Trends
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;