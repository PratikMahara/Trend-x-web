import React, { useEffect, useState, useRef } from 'react';
import VideoPlayer from '../components/VideoPlayer';
import Loader, { VideoCardSkeleton } from '../components/Loader';
import Error from '../components/Error';
import { useTrends } from '../context/TrendContext';

const Shorts = () => {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const containerRef = useRef(null);
  const { videos, loading, error, fetchVideos } = useTrends();

  useEffect(() => {
    fetchVideos(true);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let isScrolling = false;
    let scrollTimeout;

    const handleScroll = () => {
      if (!isScrolling) {
        isScrolling = true;
      }

      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        isScrolling = false;
        
        // Calculate which video is currently in view
        const scrollTop = container.scrollTop;
        const videoHeight = window.innerHeight;
        const newIndex = Math.round(scrollTop / videoHeight);
        
        if (newIndex !== currentVideoIndex && newIndex < videos.length) {
          setCurrentVideoIndex(newIndex);
        }

        // Load more videos when near the end
        if (newIndex >= videos.length - 2) {
          fetchVideos(false);
        }
      }, 150);
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      container.removeEventListener('scroll', handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, [currentVideoIndex, videos.length, fetchVideos]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowUp' && currentVideoIndex > 0) {
        scrollToVideo(currentVideoIndex - 1);
      } else if (e.key === 'ArrowDown' && currentVideoIndex < videos.length - 1) {
        scrollToVideo(currentVideoIndex + 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentVideoIndex, videos.length]);

  const scrollToVideo = (index) => {
    const container = containerRef.current;
    if (container) {
      const videoHeight = window.innerHeight;
      container.scrollTo({
        top: index * videoHeight,
        behavior: 'smooth',
      });
    }
  };

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <Error message={error} onRetry={() => fetchVideos(true)} />
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Video Container */}
      <div
        ref={containerRef}
        className="h-screen overflow-y-auto snap-y snap-mandatory scrollbar-hide"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
        }}
      >
        {videos.map((video, index) => (
          <div key={video.id} className="snap-start">
            <VideoPlayer 
              video={video} 
              isActive={index === currentVideoIndex}
            />
          </div>
        ))}

        {/* Loading Skeletons */}
        {loading && Array.from({ length: 3 }).map((_, index) => (
          <div key={`skeleton-${index}`} className="snap-start">
            <VideoCardSkeleton />
          </div>
        ))}
      </div>

      {/* Loading Indicator */}
      {loading && videos.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center bg-black">
          <Loader text="Loading videos..." />
        </div>
      )}

      {/* No Videos */}
      {!loading && videos.length === 0 && (
        <div className="h-screen flex items-center justify-center bg-black text-white text-center">
          <div>
            <div className="text-6xl mb-4">🎬</div>
            <h2 className="text-2xl font-bold mb-2">No videos available</h2>
            <p className="text-gray-400">Check back later for new content!</p>
          </div>
        </div>
      )}

      {/* Video Counter */}
      {videos.length > 0 && (
        <div className="fixed top-20 right-4 bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm z-10">
          {currentVideoIndex + 1} / {videos.length}
        </div>
      )}

      {/* Navigation Hints */}
      <div className="fixed bottom-20 left-1/2 transform -translate-x-1/2 text-white/70 text-sm text-center z-10">
        <p>Swipe up/down or use arrow keys to navigate</p>
      </div>
    </div>
  );
};

// Custom CSS to hide scrollbar
const style = document.createElement('style');
style.textContent = `
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
`;
document.head.appendChild(style);

export default Shorts;