import React, { useState, useRef, useEffect } from 'react';
import { Heart, MessageCircle, Share2, Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { formatNumber } from '../utils/helpers';

const VideoPlayer = ({ video, isActive = true }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(video.likes);
  const videoRef = useRef(null);

  useEffect(() => {
    if (isActive && videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    } else if (!isActive && videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  }, [isActive]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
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
          title: video.title,
          text: video.caption,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden">
      {/* Video */}
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        loop
        muted={isMuted}
        playsInline
        poster={video.thumbnail}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <source src={video.videoUrl} type="video/mp4" />
      </video>

      {/* Overlay Controls */}
      <div 
        className="absolute inset-0 flex items-center justify-center cursor-pointer"
        onClick={togglePlay}
      >
        {!isPlaying && (
          <div className="bg-black/50 rounded-full p-4">
            <Play className="h-12 w-12 text-white" />
          </div>
        )}
      </div>

      {/* Top Controls */}
      <div className="absolute top-4 right-4">
        <button
          onClick={toggleMute}
          className="bg-black/50 backdrop-blur-sm rounded-full p-3 text-white hover:bg-black/70 transition-colors"
        >
          {isMuted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
        </button>
      </div>

      {/* Video Info */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
        <div className="flex items-end justify-between">
          <div className="flex-1 pr-4">
            {/* User Info */}
            <div className="flex items-center space-x-3 mb-3">
              <img
                src={video.user.avatar}
                alt={video.user.username}
                className="w-12 h-12 rounded-full object-cover border-2 border-white"
              />
              <div>
                <h3 className="text-white font-semibold">@{video.user.username}</h3>
                <button className="text-sm text-blue-400 font-medium hover:text-blue-300 transition-colors">
                  Follow
                </button>
              </div>
            </div>

            {/* Video Caption */}
            <p className="text-white text-sm mb-2 leading-relaxed">
              {video.caption}
            </p>

            {/* Hashtags */}
            <div className="flex flex-wrap gap-2">
              {video.caption.split(' ')
                .filter(word => word.startsWith('#'))
                .map((hashtag, index) => (
                  <span key={index} className="text-blue-400 text-sm hover:text-blue-300 cursor-pointer">
                    {hashtag}
                  </span>
                ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col items-center space-y-6">
            {/* Like */}
            <button
              onClick={handleLike}
              className="flex flex-col items-center space-y-1 group"
            >
              <div className={`p-3 rounded-full transition-colors ${
                isLiked ? 'bg-red-500' : 'bg-black/50 hover:bg-black/70'
              }`}>
                <Heart 
                  className={`h-6 w-6 transition-colors ${
                    isLiked ? 'text-white fill-current' : 'text-white'
                  }`} 
                />
              </div>
              <span className="text-white text-xs font-medium">
                {formatNumber(likesCount)}
              </span>
            </button>

            {/* Comment */}
            <button className="flex flex-col items-center space-y-1 group">
              <div className="p-3 bg-black/50 hover:bg-black/70 rounded-full transition-colors">
                <MessageCircle className="h-6 w-6 text-white" />
              </div>
              <span className="text-white text-xs font-medium">
                {formatNumber(video.comments)}
              </span>
            </button>

            {/* Share */}
            <button
              onClick={handleShare}
              className="flex flex-col items-center space-y-1 group"
            >
              <div className="p-3 bg-black/50 hover:bg-black/70 rounded-full transition-colors">
                <Share2 className="h-6 w-6 text-white" />
              </div>
              <span className="text-white text-xs font-medium">
                {formatNumber(video.shares)}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;