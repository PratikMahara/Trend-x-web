import React, { useState, useRef } from 'react';
import { Upload as UploadIcon, X, Play, Pause, Camera } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTrends } from '../context/TrendContext';
import Loader from '../components/Loader';
import { categories } from '../utils/helpers';

const Upload = () => {
  const [videoFile, setVideoFile] = useState(null);
  const [videoPreview, setVideoPreview] = useState(null);
  const [caption, setCaption] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [errors, setErrors] = useState({});
  
  const videoRef = useRef(null);
  const fileInputRef = useRef(null);
  
  const { user } = useAuth();
  const { uploadVideo, loading } = useTrends();
  const navigate = useNavigate();

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('video/')) {
        setErrors({ file: 'Please select a valid video file' });
        return;
      }

      // Validate file size (max 50MB)
      const maxSize = 50 * 1024 * 1024;
      if (file.size > maxSize) {
        setErrors({ file: 'Video file size must be less than 50MB' });
        return;
      }

      setVideoFile(file);
      setVideoPreview(URL.createObjectURL(file));
      setErrors({});
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      // Simulate file input event
      const event = { target: { files: [file] } };
      handleFileSelect(event);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const toggleVideoPlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const removeVideo = () => {
    setVideoFile(null);
    setVideoPreview(null);
    setIsPlaying(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!videoFile) {
      newErrors.file = 'Please select a video file';
    }

    if (!caption.trim()) {
      newErrors.caption = 'Caption is required';
    } else if (caption.length > 500) {
      newErrors.caption = 'Caption must be less than 500 characters';
    }

    if (!selectedCategory) {
      newErrors.category = 'Please select a category';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const formData = new FormData();
    formData.append('video', videoFile);
    formData.append('caption', caption.trim());
    formData.append('category', selectedCategory);
    formData.append('userId', user.id);

    // Simulate upload progress
    const progressInterval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return prev;
        }
        return prev + 10;
      });
    }, 200);

    try {
      const result = await uploadVideo(formData);
      setUploadProgress(100);
      
      if (result.success) {
        // Reset form
        setVideoFile(null);
        setVideoPreview(null);
        setCaption('');
        setSelectedCategory('');
        setUploadProgress(0);
        
        // Redirect to shorts
        navigate('/shorts');
      }
    } catch (error) {
      console.error('Upload error:', error);
    } finally {
      clearInterval(progressInterval);
      setTimeout(() => setUploadProgress(0), 2000);
    }
  };

  const extractHashtags = (text) => {
    const hashtags = text.match(/#\w+/g) || [];
    return hashtags;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Upload Video</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Share your creativity with the world
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Video Upload Section */}
          <div className="space-y-6">
            {/* File Upload Area */}
            {!videoFile ? (
              <div
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-8 text-center hover:border-blue-500 dark:hover:border-blue-400 transition-colors cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
              >
                <Camera className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Upload your video
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Drag and drop a video file or click to browse
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-500">
                  Supports MP4, MOV, AVI • Max 50MB • Up to 60 seconds
                </p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </div>
            ) : (
              <div className="relative bg-black rounded-xl overflow-hidden">
                <video
                  ref={videoRef}
                  src={videoPreview}
                  className="w-full h-96 object-contain"
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <button
                    onClick={toggleVideoPlay}
                    className="bg-black/50 hover:bg-black/70 rounded-full p-4 transition-colors"
                  >
                    {isPlaying ? (
                      <Pause className="h-8 w-8 text-white" />
                    ) : (
                      <Play className="h-8 w-8 text-white" />
                    )}
                  </button>
                </div>
                <button
                  onClick={removeVideo}
                  className="absolute top-4 right-4 bg-red-500 hover:bg-red-600 rounded-full p-2 transition-colors"
                >
                  <X className="h-4 w-4 text-white" />
                </button>
              </div>
            )}

            {errors.file && (
              <p className="text-red-600 text-sm">{errors.file}</p>
            )}
          </div>

          {/* Form Section */}
          <div className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Caption */}
              <div>
                <label htmlFor="caption" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Caption *
                </label>
                <textarea
                  id="caption"
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  rows={4}
                  placeholder="Write a caption... Use #hashtags to reach more people!"
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white resize-none"
                />
                <div className="flex justify-between mt-2">
                  <div className="text-sm text-gray-500">
                    {extractHashtags(caption).length > 0 && (
                      <span>Hashtags: {extractHashtags(caption).join(' ')}</span>
                    )}
                  </div>
                  <span className={`text-sm ${caption.length > 450 ? 'text-red-500' : 'text-gray-500'}`}>
                    {caption.length}/500
                  </span>
                </div>
                {errors.caption && (
                  <p className="text-red-600 text-sm mt-1">{errors.caption}</p>
                )}
              </div>

              {/* Category */}
              <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Category *
                </label>
                <select
                  id="category"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                >
                  <option value="">Select a category</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <p className="text-red-600 text-sm mt-1">{errors.category}</p>
                )}
              </div>

              {/* Upload Progress */}
              {uploadProgress > 0 && (
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-gray-700 dark:text-gray-300">Uploading...</span>
                    <span className="text-sm text-gray-700 dark:text-gray-300">{uploadProgress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading || !videoFile}
                className="w-full flex items-center justify-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg transition-colors font-medium"
              >
                {loading ? (
                  <Loader size="small" />
                ) : (
                  <>
                    <UploadIcon className="h-5 w-5" />
                    <span>Upload Video</span>
                  </>
                )}
              </button>

              {/* Upload Guidelines */}
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <h4 className="font-medium text-blue-900 dark:text-blue-100 mb-2">
                  Upload Guidelines
                </h4>
                <ul className="text-sm text-blue-700 dark:text-blue-200 space-y-1">
                  <li>• Keep videos under 60 seconds for best engagement</li>
                  <li>• Use relevant hashtags to reach your audience</li>
                  <li>• Ensure good lighting and clear audio</li>
                  <li>• Follow community guidelines and terms of service</li>
                </ul>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Upload;