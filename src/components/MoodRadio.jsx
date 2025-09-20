import React, { useState, useEffect } from 'react';
import { Play, Heart, Share, Radio, Sparkles } from 'lucide-react';
import MusicCard from './MusicCard';
import { generateMoodRadio } from '../services/aiService';

const MoodRadio = ({ onPlayTrack }) => {
  const [selectedMood, setSelectedMood] = useState('chill');
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(false);

  const moods = [
    { id: 'chill', label: 'Chill', emoji: '😌', color: 'from-blue-500 to-purple-500' },
    { id: 'focus', label: 'Focus', emoji: '🎯', color: 'from-green-500 to-blue-500' },
    { id: 'party', label: 'Party', emoji: '🎉', color: 'from-pink-500 to-red-500' },
    { id: 'workout', label: 'Workout', emoji: '💪', color: 'from-orange-500 to-red-500' },
    { id: 'romantic', label: 'Romantic', emoji: '💕', color: 'from-pink-500 to-purple-500' },
    { id: 'melancholy', label: 'Melancholy', emoji: '🌧️', color: 'from-gray-500 to-blue-500' },
  ];

  const generateStationTracks = async (mood) => {
    setLoading(true);
    try {
      const generatedTracks = await generateMoodRadio(mood);
      setTracks(generatedTracks);
    } catch (error) {
      console.error('Error generating tracks:', error);
      // Fallback to mock data
      setTracks([
        {
          id: 1,
          title: `${mood.charAt(0).toUpperCase() + mood.slice(1)} Vibes`,
          artist: 'AI Generated Mix',
          album: 'Mood Radio',
          duration: '3:45',
          coverArt: `https://picsum.photos/300/300?random=${Math.random()}`,
          genre: mood,
        },
        {
          id: 2,
          title: `Perfect ${mood} Track`,
          artist: 'Melodyverse Radio',
          album: 'Curated Playlist',
          duration: '4:12',
          coverArt: `https://picsum.photos/300/300?random=${Math.random()}`,
          genre: mood,
        },
      ]);
    }
    setLoading(false);
  };

  useEffect(() => {
    generateStationTracks(selectedMood);
  }, [selectedMood]);

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-2">AI-Powered Mood Radio</h1>
            <p className="text-text-secondary">Discover music that matches your current vibe</p>
          </div>
          <button 
            onClick={() => generateStationTracks(selectedMood)}
            disabled={loading}
            className="flex items-center gap-2 bg-accent hover:bg-accent/90 text-black px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" />
            {loading ? 'Generating...' : 'Regenerate'}
          </button>
        </div>

        {/* Mood Selection */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          {moods.map((mood) => (
            <button
              key={mood.id}
              onClick={() => setSelectedMood(mood.id)}
              className={`p-4 rounded-xl text-center transition-all duration-300 ${
                selectedMood === mood.id
                  ? 'scale-105 shadow-lg glass-effect border-accent'
                  : 'glass-effect hover:scale-102'
              }`}
            >
              <div className={`w-12 h-12 mx-auto mb-2 rounded-full bg-gradient-to-r ${mood.color} flex items-center justify-center text-xl`}>
                {mood.emoji}
              </div>
              <span className="text-sm font-medium">{mood.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Current Station */}
      <div className="mb-8">
        <div className="glass-effect rounded-xl p-6 mb-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-xl flex items-center justify-center">
              <Radio className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold">
                {moods.find(m => m.id === selectedMood)?.label} Radio
              </h2>
              <p className="text-text-secondary">AI-curated for your mood</p>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <div className="w-2 h-2 bg-accent rounded-full pulse-dot"></div>
              <span className="text-sm text-accent">Live</span>
            </div>
          </div>
        </div>
      </div>

      {/* Track Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="glass-effect rounded-xl p-4 animate-pulse">
              <div className="w-full aspect-square bg-surface rounded-lg mb-4"></div>
              <div className="h-4 bg-surface rounded mb-2"></div>
              <div className="h-3 bg-surface rounded w-2/3"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {tracks.map((track) => (
            <MusicCard
              key={track.id}
              track={track}
              variant="track"
              onPlay={() => onPlayTrack(track)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MoodRadio;