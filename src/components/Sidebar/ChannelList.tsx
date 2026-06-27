import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Hash, ChevronDown, ChevronRight, Gamepad2, Mic, Headphones, Settings } from 'lucide-react';
import { profileInfo } from '../../data/portfolioData';
import ProfileCard from '../Profile/ProfileCard';

interface ChannelListProps {
  activeChannel: string;
  setActiveChannel: (c: string) => void;
}

const categories = [
  {
    name: 'INFORMATION',
    channels: [
      { id: 'welcome', name: 'welcome' },
      { id: 'skills', name: 'skills' },
      { id: 'experience', name: 'experience' },
    ]
  },
  {
    name: 'PROJECTS',
    channels: [
      { id: 'project-alpha', name: 'face-attendance' },
      { id: 'project-beta', name: 'bioflow-insight' },
      { id: 'project-deepfake', name: 'deepfake-detect' },
      { id: 'project-ugv', name: 'ugv-surveillance' },
    ]
  },
  {
    name: 'GAMES',
    channels: [
      { id: 'arcade', name: 'arcade' },
    ]
  },
  {
    name: 'CONTACT',
    channels: [
      { id: 'socials', name: 'socials' },
      { id: 'direct-message', name: 'direct-message' },
    ]
  }
];

const ChannelList: React.FC<ChannelListProps> = ({ activeChannel, setActiveChannel }) => {
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const toggleCategory = (name: string) => {
    setCollapsed(prev => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <div
      style={{
        width: 240,
        minWidth: 240,
        height: '100%',
        backgroundColor: 'var(--bg-secondary)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Server Header */}
      <div
        style={{
          height: 48,
          borderBottom: '1px solid var(--divider)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 16px',
          fontWeight: 600,
          boxShadow: '0 1px 2px rgba(0,0,0,0.2)',
          cursor: 'pointer',
        }}
        className="interactive"
      >
        My Portfolio Server
      </div>

      {/* Channels List */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 8px' }}>
        {categories.map(cat => {
          const isCollapsed = collapsed[cat.name];
          return (
            <div key={cat.name} style={{ marginBottom: 16 }}>
              {/* Category Header */}
              <div
                onClick={() => toggleCategory(cat.name)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '4px 2px',
                  color: 'var(--text-muted)',
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                  userSelect: 'none',
                }}
                className="interactive"
              >
                {isCollapsed ? <ChevronRight size={12} style={{ marginRight: 4 }} /> : <ChevronDown size={12} style={{ marginRight: 4 }} />}
                {cat.name}
              </div>
              
              {/* Channels */}
              <AnimatePresence>
                {!isCollapsed && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    style={{ overflow: 'hidden' }}
                  >
                    {cat.channels.map(channel => {
                      const isActive = activeChannel === channel.id;
                      return (
                        <div
                          key={channel.id}
                          onClick={() => setActiveChannel(channel.id)}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            padding: '6px 8px',
                            margin: '2px 0',
                            borderRadius: 4,
                            cursor: 'pointer',
                            backgroundColor: isActive ? 'var(--bg-modifier-selected)' : 'transparent',
                            color: isActive ? 'var(--text-normal)' : 'var(--text-muted)',
                            transition: 'background-color 0.1s',
                          }}
                          className="interactive"
                          onMouseEnter={(e) => {
                            if (!isActive) e.currentTarget.style.backgroundColor = 'var(--bg-modifier-hover)';
                          }}
                          onMouseLeave={(e) => {
                            if (!isActive) e.currentTarget.style.backgroundColor = 'transparent';
                          }}
                        >
                          {cat.name === 'GAMES' ? (
                            <Gamepad2 size={20} style={{ marginRight: 6, color: 'var(--text-muted)' }} />
                          ) : (
                            <Hash size={20} style={{ marginRight: 6, color: 'var(--text-muted)' }} />
                          )}
                          <span style={{ fontWeight: isActive ? 500 : 400 }}>{channel.name}</span>
                        </div>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* User Panel */}
      <div
        style={{
          height: 52,
          backgroundColor: 'rgba(30, 31, 34, 0.3)',
          display: 'flex',
          alignItems: 'center',
          padding: '0 8px',
          justifyContent: 'space-between',
          position: 'relative'
        }}
      >
        <ProfileCard 
          isOpen={isProfileOpen}
          onClose={() => setIsProfileOpen(false)}
          position={{ bottom: 60, left: 8 }}
        />

        <div 
          onClick={() => setIsProfileOpen(!isProfileOpen)}
          style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', padding: '4px 8px', borderRadius: 4 }} 
          className="interactive profile-toggle-btn"
        >
          <div style={{ position: 'relative' }}>
            <img src={profileInfo.avatar} alt="avatar" style={{ width: 32, height: 32, borderRadius: '50%' }} />
            <div style={{ position: 'absolute', bottom: -2, right: -2, width: 12, height: 12, backgroundColor: 'var(--color-online)', borderRadius: '50%', border: '2px solid var(--bg-secondary)' }} />
          </div>
          <div style={{ marginLeft: 8 }}>
            <div style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.1 }}>{profileInfo.name}</div>
            <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Online</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          <Mic size={20} color="var(--text-muted)" className="interactive" style={{ cursor: 'pointer' }} />
          <Headphones size={20} color="var(--text-muted)" className="interactive" style={{ cursor: 'pointer' }} />
          <Settings size={20} color="var(--text-muted)" className="interactive" style={{ cursor: 'pointer' }} />
        </div>
      </div>
    </div>
  );
};

export default ChannelList;
