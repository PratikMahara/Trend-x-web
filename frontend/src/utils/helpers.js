// Format date helper
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

// Format number helper (for likes, views, etc.)
export const formatNumber = (num) => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
};

// Get country flag emoji
export const getCountryFlag = (countryCode) => {
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map(char => 127397 + char.charCodeAt());
  return String.fromCodePoint(...codePoints);
};

// Truncate text helper
export const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) return text;
  return text.substr(0, maxLength) + '...';
};

// Validate email
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Countries list
export const countries = [
  { code: 'US', name: 'United States' },
  { code: 'IN', name: 'India' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'CA', name: 'Canada' },
  { code: 'AU', name: 'Australia' },
  { code: 'DE', name: 'Germany' },
  { code: 'FR', name: 'France' },
  { code: 'JP', name: 'Japan' },
  { code: 'KR', name: 'South Korea' },
  { code: 'BR', name: 'Brazil' },
];

// Categories list
export const categories = [
  'Technology',
  'Entertainment',
  'Sports',
  'Politics',
  'Business',
  'Health',
  'Science',
  'Travel',
  'Food',
  'Fashion',
];

// Mock data for development
export const mockTrends = [
  {
    id: 1,
    title: 'AI Revolution in Healthcare',
    description: 'Artificial Intelligence is transforming medical diagnosis and treatment worldwide.',
    source: 'TechNews',
    category: 'Technology',
    country: 'US',
    score: 95,
    createdAt: '2024-01-15T10:30:00Z',
    image: 'https://images.pexels.com/photos/3938023/pexels-photo-3938023.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 2,
    title: 'Global Climate Summit 2024',
    description: 'World leaders gather to discuss urgent climate action and renewable energy initiatives.',
    source: 'GlobalNews',
    category: 'Politics',
    country: 'DE',
    score: 89,
    createdAt: '2024-01-14T15:45:00Z',
    image: 'https://images.pexels.com/photos/2990644/pexels-photo-2990644.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 3,
    title: 'Cryptocurrency Market Surge',
    description: 'Bitcoin and other cryptocurrencies see significant growth amid institutional adoption.',
    source: 'CryptoDaily',
    category: 'Business',
    country: 'JP',
    score: 78,
    createdAt: '2024-01-13T09:20:00Z',
    image: 'https://images.pexels.com/photos/730547/pexels-photo-730547.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export const mockVideos = [
  {
    id: 1,
    title: 'Amazing Dance Challenge',
    caption: 'New dance trend taking over! #dance #viral',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
    thumbnail: 'https://images.pexels.com/photos/3692880/pexels-photo-3692880.jpeg?auto=compress&cs=tinysrgb&w=400',
    likes: 12500,
    comments: 890,
    shares: 450,
    user: {
      id: 1,
      username: 'dancer_pro',
      avatar: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150',
    },
    createdAt: '2024-01-15T14:30:00Z',
  },
  {
    id: 2,
    title: 'Tech Tips & Tricks',
    caption: 'Quick tech hack that will blow your mind! #tech #tips',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
    thumbnail: 'https://images.pexels.com/photos/374074/pexels-photo-374074.jpeg?auto=compress&cs=tinysrgb&w=400',
    likes: 8900,
    comments: 560,
    shares: 230,
    user: {
      id: 2,
      username: 'tech_guru',
      avatar: 'https://images.pexels.com/photos/1181690/pexels-photo-1181690.jpeg?auto=compress&cs=tinysrgb&w=150',
    },
    createdAt: '2024-01-14T11:15:00Z',
  },
];