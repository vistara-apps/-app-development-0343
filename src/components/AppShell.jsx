import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Music, Radio, Users, TrendingUp, Search, Bell, Settings } from 'lucide-react';

const AppShell = ({ activeTab, setActiveTab, children }) => {
  const navItems = [
    { id: 'discover', label: 'Discover', icon: Radio },
    { id: 'rooms', label: 'Rooms', icon: Users },
    { id: 'artist', label: 'Artist Dashboard', icon: TrendingUp },
  ];

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <header className="flex flex-col sm:flex-row justify-between items-center p-4 sm:p-6 border-b border-white/10">
        <div className="flex items-center gap-3 mb-4 sm:mb-0">
          <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
            <Music className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Melodyverse
          </h1>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 bg-surface/50 rounded-lg px-3 py-2">
            <Search className="w-4 h-4 text-text-secondary" />
            <input 
              type="text" 
              placeholder="Search music, artists, rooms..."
              className="bg-transparent text-sm text-text-primary placeholder-text-secondary outline-none w-48"
            />
          </div>
          
          <button className="p-2 rounded-lg hover:bg-surface/50 transition-colors">
            <Bell className="w-5 h-5 text-text-secondary" />
          </button>
          
          <ConnectButton />
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar Navigation */}
        <nav className="w-full sm:w-64 bg-surface/30 border-r border-white/10 p-4 sm:p-6">
          <div className="space-y-2">
            {navItems.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 ${
                  activeTab === id 
                    ? 'bg-primary text-white shadow-lg' 
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface/50'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium text-sm sm:text-base">{label}</span>
              </button>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-white/10">
            <h3 className="text-xs uppercase tracking-wider text-text-secondary mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full text-left px-4 py-2 text-sm text-text-secondary hover:text-accent transition-colors">
                Create Playlist
              </button>
              <button className="w-full text-left px-4 py-2 text-sm text-text-secondary hover:text-accent transition-colors">
                Import from Spotify
              </button>
              <button className="w-full text-left px-4 py-2 text-sm text-text-secondary hover:text-accent transition-colors">
                Join Random Room
              </button>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 overflow-auto p-4 sm:p-6">
          {children}
        </main>
      </div>
    </div>
  );
};

export default AppShell;