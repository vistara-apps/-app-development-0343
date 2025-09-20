import React, { useState, useEffect } from 'react';
import { Users, Plus, Radio, Clock, Volume2, Crown } from 'lucide-react';
import CollaborativeRoomCard from './CollaborativeRoomCard';

const CollaborativeRooms = ({ onPlayTrack }) => {
  const [rooms, setRooms] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newRoomName, setNewRoomName] = useState('');

  // Mock rooms data
  useEffect(() => {
    setRooms([
      {
        id: 1,
        name: 'Chill Vibes Only',
        hostUsername: 'musiclover',
        currentTrack: {
          title: 'Midnight Jazz',
          artist: 'The Smooth Collective',
          coverArt: 'https://picsum.photos/300/300?random=1',
        },
        participants: 12,
        isPlaying: true,
        isPublic: true,
        genre: 'Jazz',
      },
      {
        id: 2,
        name: 'Indie Rock Sessions',
        hostUsername: 'rockfan92',
        currentTrack: {
          title: 'Electric Dreams',
          artist: 'Neon Nights',
          coverArt: 'https://picsum.photos/300/300?random=2',
        },
        participants: 8,
        isPlaying: true,
        isPublic: true,
        genre: 'Indie Rock',
      },
      {
        id: 3,
        name: 'Study Beats',
        hostUsername: 'studybuddy',
        currentTrack: {
          title: 'Focus Flow',
          artist: 'Ambient Minds',
          coverArt: 'https://picsum.photos/300/300?random=3',
        },
        participants: 24,
        isPlaying: true,
        isPublic: true,
        genre: 'Lo-Fi',
      },
    ]);
  }, []);

  const createRoom = () => {
    if (!newRoomName.trim()) return;
    
    const newRoom = {
      id: rooms.length + 1,
      name: newRoomName,
      hostUsername: 'you',
      currentTrack: null,
      participants: 1,
      isPlaying: false,
      isPublic: true,
      genre: 'Various',
    };
    
    setRooms([newRoom, ...rooms]);
    setNewRoomName('');
    setShowCreateModal(false);
  };

  const joinRoom = (roomId) => {
    setRooms(rooms.map(room => 
      room.id === roomId 
        ? { ...room, participants: room.participants + 1 }
        : room
    ));
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">Collaborative Listening Rooms</h1>
          <p className="text-text-secondary">Join friends and discover music together in real-time</p>
        </div>
        
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 bg-accent hover:bg-accent/90 text-black px-6 py-3 rounded-lg font-medium transition-colors"
        >
          <Plus className="w-5 h-5" />
          Create Room
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="glass-effect rounded-xl p-6 text-center">
          <div className="text-2xl font-bold text-accent mb-1">42</div>
          <div className="text-sm text-text-secondary">Active Rooms</div>
        </div>
        <div className="glass-effect rounded-xl p-6 text-center">
          <div className="text-2xl font-bold text-accent mb-1">186</div>
          <div className="text-sm text-text-secondary">Listeners Online</div>
        </div>
        <div className="glass-effect rounded-xl p-6 text-center">
          <div className="text-2xl font-bold text-accent mb-1">1.2k</div>
          <div className="text-sm text-text-secondary">Songs Played Today</div>
        </div>
      </div>

      {/* Rooms Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {rooms.map((room) => (
          <CollaborativeRoomCard
            key={room.id}
            room={room}
            onJoin={() => joinRoom(room.id)}
            onPlayTrack={onPlayTrack}
          />
        ))}
      </div>

      {/* Create Room Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="glass-effect rounded-xl p-6 w-full max-w-md">
            <h3 className="text-xl font-semibold mb-4">Create a New Room</h3>
            
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Room Name</label>
              <input
                type="text"
                value={newRoomName}
                onChange={(e) => setNewRoomName(e.target.value)}
                placeholder="Enter room name..."
                className="w-full bg-surface border border-white/20 rounded-lg px-4 py-2 text-text-primary placeholder-text-secondary focus:outline-none focus:border-accent"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowCreateModal(false)}
                className="flex-1 px-4 py-2 border border-white/20 rounded-lg text-text-secondary hover:text-text-primary transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={createRoom}
                className="flex-1 bg-accent hover:bg-accent/90 text-black px-4 py-2 rounded-lg font-medium transition-colors"
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CollaborativeRooms;