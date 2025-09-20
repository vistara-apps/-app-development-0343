import React, { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Heart, Repeat, Shuffle } from 'lucide-react';

const MusicPlayer = ({ track, isPlaying, onTogglePlayPause, onNext, onPrevious }) => {
  const [volume, setVolume] = useState(70);
  const [isLiked, setIsLiked] = useState(false);
  const [progress, setProgress] = useState(30);

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-surface/95 backdrop-blur-lg border-t border-white/10 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          {/* Track Info */}
          <div className="flex items-center gap-3 min-w-0 flex-1 order-2 sm:order-1">
            <img
              src={track.coverArt || `https://picsum.photos/300/300?random=${track.id}`}
              alt={track.title}
              className="w-12 h-12 rounded-lg object-cover"
            />
            <div className="min-w-0 flex-1">
              <h4 className="font-medium text-text-primary truncate">{track.title}</h4>
              <p className="text-sm text-text-secondary truncate">{track.artist}</p>
            </div>
            <button
              onClick={() => setIsLiked(!isLiked)}
              className={`p-2 transition-colors ${
                isLiked ? 'text-red-500' : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
            </button>
          </div>

          {/* Player Controls */}
          <div className="flex flex-col items-center gap-2 order-1 sm:order-2">
            <div className="flex items-center gap-4">
              <button className="text-text-secondary hover:text-text-primary transition-colors">
                <Shuffle className="w-5 h-5" />
              </button>
              
              <button
                onClick={onPrevious}
                className="text-text-secondary hover:text-text-primary transition-colors"
              >
                <SkipBack className="w-6 h-6" />
              </button>
              
              <button
                onClick={onTogglePlayPause}
                className="w-10 h-10 bg-accent hover:bg-accent/90 text-black rounded-full flex items-center justify-center transition-colors"
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5" />
                ) : (
                  <Play className="w-5 h-5 ml-0.5" />
                )}
              </button>
              
              <button
                onClick={onNext}
                className="text-text-secondary hover:text-text-primary transition-colors"
              >
                <SkipForward className="w-6 h-6" />
              </button>
              
              <button className="text-text-secondary hover:text-text-primary transition-colors">
                <Repeat className="w-5 h-5" />
              </button>
            </div>
            
            {/* Progress Bar */}
            <div className="flex items-center gap-2 w-full max-w-md">
              <span className="text-xs text-text-secondary">1:23</span>
              <div className="flex-1 h-1 bg-surface rounded-full overflow-hidden">
                <div
                  className="h-full bg-accent rounded-full transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <span className="text-xs text-text-secondary">{track.duration || '3:45'}</span>
            </div>
          </div>

          {/* Volume Control */}
          <div className="flex items-center gap-2 min-w-0 flex-1 justify-end order-3">
            <Volume2 className="w-5 h-5 text-text-secondary" />
            <div className="w-24 h-1 bg-surface rounded-full overflow-hidden">
              <div
                className="h-full bg-accent rounded-full transition-all"
                style={{ width: `${volume}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MusicPlayer;