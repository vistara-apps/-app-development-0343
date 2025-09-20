import React, { useState } from 'react';
import { Play, Heart, Share, MoreHorizontal, Pause } from 'lucide-react';

const MusicCard = ({ track, variant = 'track', onPlay, isPlaying = false }) => {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <div className="glass-effect rounded-xl p-4 music-card-hover group">
      {/* Cover Art */}
      <div className="relative mb-4">
        <img
          src={track.coverArt || `https://picsum.photos/300/300?random=${track.id}`}
          alt={track.title}
          className="w-full aspect-square object-cover rounded-lg"
        />
        
        {/* Play Button Overlay */}
        <button
          onClick={onPlay}
          className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        >
          <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center hover:scale-110 transition-transform">
            {isPlaying ? (
              <Pause className="w-6 h-6 text-black" />
            ) : (
              <Play className="w-6 h-6 text-black ml-0.5" />
            )}
          </div>
        </button>

        {/* Genre Badge */}
        <div className="absolute top-2 left-2 bg-black/70 backdrop-blur-sm px-2 py-1 rounded text-xs text-white">
          {track.genre || 'Music'}
        </div>
      </div>

      {/* Track Info */}
      <div className="mb-4">
        <h3 className="font-semibold text-text-primary truncate mb-1">
          {track.title}
        </h3>
        <p className="text-sm text-text-secondary truncate mb-1">
          {track.artist}
        </p>
        {track.album && (
          <p className="text-xs text-text-secondary truncate">
            {track.album}
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsLiked(!isLiked)}
            className={`p-1.5 rounded-full transition-colors ${
              isLiked ? 'text-red-500' : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
          </button>
          
          <button className="p-1.5 rounded-full text-text-secondary hover:text-text-primary transition-colors">
            <Share className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-2 text-xs text-text-secondary">
          <span>{track.duration}</span>
          <button className="p-1 rounded hover:bg-surface/50 transition-colors">
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MusicCard;