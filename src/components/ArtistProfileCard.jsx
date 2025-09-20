import React from 'react';
import { MapPin, ExternalLink, Instagram, Twitter, Music } from 'lucide-react';

const ArtistProfileCard = ({ artist, variant = 'compact' }) => {
  if (variant === 'detailed') {
    return (
      <div className="glass-effect rounded-xl p-6">
        <div className="flex flex-col sm:flex-row gap-6">
          <img
            src={artist.profilePicUrl}
            alt={artist.name}
            className="w-32 h-32 rounded-xl object-cover mx-auto sm:mx-0"
          />
          
          <div className="flex-1 text-center sm:text-left">
            <h2 className="text-2xl font-bold text-text-primary mb-2">{artist.name}</h2>
            <p className="text-text-secondary mb-4">{artist.bio}</p>
            
            <div className="flex flex-wrap gap-4 justify-center sm:justify-start mb-4">
              <div className="text-center">
                <div className="text-xl font-bold text-accent">{artist.followerCount.toLocaleString()}</div>
                <div className="text-xs text-text-secondary">Followers</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-accent">{artist.monthlyListeners.toLocaleString()}</div>
                <div className="text-xs text-text-secondary">Monthly Listeners</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-accent">{artist.tracks.length}</div>
                <div className="text-xs text-text-secondary">Tracks</div>
              </div>
            </div>

            <div className="flex gap-3 justify-center sm:justify-start">
              <button className="p-2 rounded-lg bg-surface/50 hover:bg-surface transition-colors">
                <Instagram className="w-5 h-5 text-text-secondary" />
              </button>
              <button className="p-2 rounded-lg bg-surface/50 hover:bg-surface transition-colors">
                <Twitter className="w-5 h-5 text-text-secondary" />
              </button>
              <button className="p-2 rounded-lg bg-surface/50 hover:bg-surface transition-colors">
                <ExternalLink className="w-5 h-5 text-text-secondary" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-effect rounded-xl p-4">
      <div className="flex items-center gap-3">
        <img
          src={artist.profilePicUrl}
          alt={artist.name}
          className="w-12 h-12 rounded-lg object-cover"
        />
        <div className="flex-1">
          <h3 className="font-semibold text-text-primary">{artist.name}</h3>
          <p className="text-sm text-text-secondary">{artist.followerCount.toLocaleString()} followers</p>
        </div>
        <button className="px-3 py-1 bg-accent text-black text-sm rounded-lg hover:bg-accent/90 transition-colors">
          Follow
        </button>
      </div>
    </div>
  );
};

export default ArtistProfileCard;