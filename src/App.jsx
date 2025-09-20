import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Music, Radio, Users, TrendingUp, Heart, Play, Pause, SkipForward, Volume2 } from 'lucide-react';
import AppShell from './components/AppShell';
import MoodRadio from './components/MoodRadio';
import CollaborativeRooms from './components/CollaborativeRooms';
import ArtistDashboard from './components/ArtistDashboard';
import MusicPlayer from './components/MusicPlayer';
import { usePaymentContext } from './hooks/usePaymentContext';

function App() {
  const [activeTab, setActiveTab] = useState('discover');
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayTrack = (track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="min-h-screen gradient-bg">
      <AppShell 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        currentTrack={currentTrack}
        isPlaying={isPlaying}
        onTogglePlayPause={togglePlayPause}
      >
        {activeTab === 'discover' && (
          <MoodRadio onPlayTrack={handlePlayTrack} />
        )}
        {activeTab === 'rooms' && (
          <CollaborativeRooms onPlayTrack={handlePlayTrack} />
        )}
        {activeTab === 'artist' && (
          <ArtistDashboard />
        )}
      </AppShell>
      
      {currentTrack && (
        <MusicPlayer 
          track={currentTrack}
          isPlaying={isPlaying}
          onTogglePlayPause={togglePlayPause}
          onNext={() => {/* Handle next track */}}
          onPrevious={() => {/* Handle previous track */}}
        />
      )}
    </div>
  );
}

export default App;