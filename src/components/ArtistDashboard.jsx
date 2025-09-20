import React, { useState } from 'react';
import { TrendingUp, DollarSign, Users, Music, Heart, Play } from 'lucide-react';
import MonetizationWidget from './MonetizationWidget';
import AnalyticsChart from './AnalyticsChart';
import ArtistProfileCard from './ArtistProfileCard';

const ArtistDashboard = () => {
  const [artist] = useState({
    id: 1,
    name: 'Luna Rivers',
    bio: 'Indie singer-songwriter crafting ethereal melodies and heartfelt lyrics.',
    profilePicUrl: 'https://picsum.photos/400/400?random=artist',
    followerCount: 12500,
    monthlyListeners: 45000,
    totalEarnings: 2840.50,
    tracks: [
      {
        id: 1,
        title: 'Midnight Echoes',
        plays: 15420,
        likes: 892,
        earnings: 340.50,
      },
      {
        id: 2,
        title: 'Starlight Serenade',
        plays: 23150,
        likes: 1240,
        earnings: 510.80,
      },
    ],
  });

  const [analyticsData] = useState({
    plays: [
      { month: 'Jan', plays: 12000 },
      { month: 'Feb', plays: 15000 },
      { month: 'Mar', plays: 18000 },
      { month: 'Apr', plays: 22000 },
      { month: 'May', plays: 28000 },
      { month: 'Jun', plays: 35000 },
    ],
    revenue: [
      { month: 'Jan', revenue: 245 },
      { month: 'Feb', revenue: 320 },
      { month: 'Mar', revenue: 410 },
      { month: 'Apr', revenue: 520 },
      { month: 'May', revenue: 680 },
      { month: 'Jun', revenue: 840 },
    ],
  });

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">Artist Dashboard</h1>
        <p className="text-text-secondary">Track your performance and grow your fanbase</p>
      </div>

      {/* Artist Profile */}
      <div className="mb-8">
        <ArtistProfileCard artist={artist} variant="detailed" />
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="glass-effect rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-accent" />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-text-primary">{artist.followerCount.toLocaleString()}</div>
              <div className="text-sm text-text-secondary">Followers</div>
            </div>
          </div>
          <div className="text-xs text-accent">+12% this month</div>
        </div>

        <div className="glass-effect rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
              <Play className="w-6 h-6 text-primary" />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-text-primary">{artist.monthlyListeners.toLocaleString()}</div>
              <div className="text-sm text-text-secondary">Monthly Listeners</div>
            </div>
          </div>
          <div className="text-xs text-accent">+25% this month</div>
        </div>

        <div className="glass-effect rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-500" />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-text-primary">${artist.totalEarnings.toFixed(2)}</div>
              <div className="text-sm text-text-secondary">Total Earnings</div>
            </div>
          </div>
          <div className="text-xs text-accent">+34% this month</div>
        </div>

        <div className="glass-effect rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center">
              <Heart className="w-6 h-6 text-red-500" />
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-text-primary">
                {artist.tracks.reduce((sum, track) => sum + track.likes, 0).toLocaleString()}
              </div>
              <div className="text-sm text-text-secondary">Total Likes</div>
            </div>
          </div>
          <div className="text-xs text-accent">+18% this month</div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="glass-effect rounded-xl p-6">
          <h3 className="text-xl font-semibold mb-4">Monthly Plays</h3>
          <AnalyticsChart data={analyticsData.plays} type="line" />
        </div>
        
        <div className="glass-effect rounded-xl p-6">
          <h3 className="text-xl font-semibold mb-4">Revenue Trend</h3>
          <AnalyticsChart data={analyticsData.revenue} type="bar" />
        </div>
      </div>

      {/* Monetization & Track Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h3 className="text-xl font-semibold mb-4">Monetization Tools</h3>
          <div className="space-y-4">
            <MonetizationWidget variant="tipJar" artist={artist} />
            <MonetizationWidget variant="subscribeButton" artist={artist} />
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">Top Tracks Performance</h3>
          <div className="space-y-4">
            {artist.tracks.map((track) => (
              <div key={track.id} className="glass-effect rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-text-primary">{track.title}</h4>
                  <span className="text-sm text-accent">${track.earnings.toFixed(2)}</span>
                </div>
                <div className="flex items-center gap-4 text-sm text-text-secondary">
                  <div className="flex items-center gap-1">
                    <Play className="w-4 h-4" />
                    <span>{track.plays.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Heart className="w-4 h-4" />
                    <span>{track.likes.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtistDashboard;