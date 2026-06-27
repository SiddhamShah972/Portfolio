import React, { useState } from 'react';
import { profileInfo } from '../../data/portfolioData';
import ProfileCard from '../Profile/ProfileCard';

const MembersSidebar: React.FC = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  return (
    <div
      style={{
        width: 240,
        minWidth: 240,
        height: '100%',
        backgroundColor: 'var(--bg-secondary)',
        display: 'flex',
        flexDirection: 'column',
        padding: '24px 8px 16px 16px',
        overflowY: 'auto'
      }}
      className="no-magnet"
    >
      <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8, textTransform: 'uppercase' }}>
        Admin - 1
      </div>
      
      <div style={{ position: 'relative' }}>
        <div 
          onClick={() => setIsProfileOpen(!isProfileOpen)}
          style={{ display: 'flex', alignItems: 'center', padding: '6px 8px', borderRadius: 4, cursor: 'pointer', marginBottom: 24 }} 
          className="interactive hover-bg profile-toggle-btn"
        >
          <div style={{ position: 'relative' }}>
            <img src={profileInfo.avatar} alt="Admin" style={{ width: 32, height: 32, borderRadius: '50%' }} />
            <div style={{ position: 'absolute', bottom: -2, right: -2, width: 10, height: 10, backgroundColor: 'var(--color-online)', borderRadius: '50%', border: '2px solid var(--bg-secondary)' }} />
          </div>
          <div style={{ marginLeft: 12 }}>
            <div style={{ color: 'var(--text-normal)', fontWeight: 500, fontSize: 15 }}>{profileInfo.name}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: 12 }}>Building this portfolio...</div>
          </div>
        </div>
        <ProfileCard 
          isOpen={isProfileOpen} 
          onClose={() => setIsProfileOpen(false)}
          position={{ top: 0, right: 230 }} 
        />
      </div>

      <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', marginBottom: 8, textTransform: 'uppercase' }}>
        Tech Stack Bots - 3
      </div>
      
      {['ReactBot', 'PythonBot', 'OpenCVBot'].map(bot => (
        <div key={bot} style={{ display: 'flex', alignItems: 'center', padding: '6px 8px', borderRadius: 4, cursor: 'pointer', opacity: 0.8 }} className="interactive hover-bg">
          <div style={{ position: 'relative' }}>
            <img src={`https://api.dicebear.com/7.x/bottts/svg?seed=${bot}`} alt={bot} style={{ width: 32, height: 32, borderRadius: '50%', backgroundColor: 'var(--bg-primary)' }} />
            <div style={{ position: 'absolute', bottom: -2, right: -2, width: 10, height: 10, backgroundColor: 'var(--color-online)', borderRadius: '50%', border: '2px solid var(--bg-secondary)' }} />
          </div>
          <div style={{ marginLeft: 12 }}>
            <div style={{ color: 'var(--text-normal)', fontWeight: 500, fontSize: 15, display: 'flex', alignItems: 'center', gap: 6 }}>
              {bot}
              <span style={{ backgroundColor: 'var(--brand-color)', color: 'var(--text-pure)', fontSize: 9, padding: '2px 4px', borderRadius: 4, fontWeight: 'bold' }}>APP</span>
            </div>
          </div>
        </div>
      ))}
      
      <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-muted)', marginTop: 24, marginBottom: 8, textTransform: 'uppercase' }}>
        Guests - 1
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', padding: '6px 8px', borderRadius: 4, cursor: 'pointer' }} className="interactive hover-bg">
        <div style={{ position: 'relative' }}>
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=GuestUser99" alt="Guest" style={{ width: 32, height: 32, borderRadius: '50%' }} />
          <div style={{ position: 'absolute', bottom: -2, right: -2, width: 10, height: 10, backgroundColor: 'var(--color-online)', borderRadius: '50%', border: '2px solid var(--bg-secondary)' }} />
        </div>
        <div style={{ marginLeft: 12 }}>
          <div style={{ color: 'var(--text-normal)', fontWeight: 500, fontSize: 15 }}>You (Guest)</div>
        </div>
      </div>
    </div>
  );
};

export default MembersSidebar;
