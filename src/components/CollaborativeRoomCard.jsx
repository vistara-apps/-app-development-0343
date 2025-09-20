import React from 'react';
import { Users, Crown, Volume2, Play, Radio } from 'lucide-react';

const CollaborativeRoomCard = ({ room, onJoin, onPlayTrack, variant = 'active' }) => {
  return (
    <div className="glass-effect rounded-xl p-6 music-card-hover group">
      {/* Room Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="font-semibold text-text-primary mb-1 truncate">
            {room.name}
          </h3>
          <div className="flex items-center gap-2 text-sm text-text-secondary">
            <Crown className="w-4 h-4" />
            <span>@{room.hostUsername}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2 text-accent">
          <Users className="w-4 h-4" />
          <span className="text-sm font-medium">{room.participants}</span>
        </div>
      </div>

      {/* Current Track */}
      {room.currentTrack ? (
        <div className="flex items-center gap-3 mb-4">
          <img
            src={room.currentTrack.coverArt}
            alt={room.currentTrack.title}
            className="w-12 h-12 rounded-lg object-cover"
          />
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium text-text-primary truncate">
              {room.currentTrack.title}
            </div>
            <div className="text-xs text-text-secondary truncate">
              {room.currentTrack.artist}
            </div>
          </div>
          <div className="flex items-center gap-1">
            {room.isPlaying ? (
              <Volume2 className="w-4 h-4 text-accent" />
            ) : (
              <Play className="w-4 h-4 text-text-secondary" />
            )}
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center h-16 border-2 border-dashed border-white/20 rounded-lg mb-4">
          <div className="text-center">
            <Radio className="w-6 h-6 text-text-secondary mx-auto mb-1" />
            <div className="text-xs text-text-secondary">No track playing</div>
          </div>
        </div>
      )}

      {/* Room Status */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${room.isPlaying ? 'bg-accent pulse-dot' : 'bg-text-secondary'}`}></div>
          <span className="text-xs text-text-secondary">
            {room.isPlaying ? 'Playing' : 'Paused'}
          </span>
        </div>
        
        <div className="text-xs text-text-secondary bg-surface/50 px-2 py-1 rounded">
          {room.genre}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <button
          onClick={onJoin}
          className="flex-1 bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          Join Room
        </button>
        
        {room.currentTrack && (
          <button
            onClick={() => onPlayTrack(room.currentTrack)}
            className="px-4 py-2 border border-white/20 rounded-lg text-sm text-text-secondary hover:text-text-primary hover:border-accent transition-colors"
          >
            Preview
          </button>
        )}
      </div>
    </div>
  );
};

export default CollaborativeRoomCard;