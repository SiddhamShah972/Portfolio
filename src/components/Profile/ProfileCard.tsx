import React, { useEffect, useRef } from 'react';
import ReactDOM from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { profileInfo } from '../../data/portfolioData';
import { Code2, Terminal, Zap, Shield } from 'lucide-react';

interface ProfileCardProps {
  isOpen: boolean;
  onClose: () => void;
  position: { top?: number | string; right?: number | string; bottom?: number | string; left?: number | string };
}

const ProfileCard: React.FC<ProfileCardProps> = ({ isOpen, onClose, position }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if ((e.target as Element).closest('.profile-toggle-btn')) {
        return; // Let the toggle button's onClick handle it
      }
      if (cardRef.current && !cardRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  const content = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={cardRef}
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.95 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          style={{
            position: 'fixed',
            ...(position.top !== undefined && { top: position.top }),
            ...(position.right !== undefined && { right: position.right }),
            ...(position.bottom !== undefined && { bottom: position.bottom }),
            ...(position.left !== undefined && { left: position.left }),
            width: 340,
            backgroundColor: '#1e1b29', // Dark purple aesthetic
            borderRadius: 16,
            boxShadow: '0 8px 32px rgba(0,0,0,0.8)',
            overflow: 'hidden',
            zIndex: 999999,
            border: '1px solid rgba(255,255,255,0.1)'
          }}
        >
          {/* Banner */}
          <div style={{
            height: 120,
            background: 'linear-gradient(135deg, #FF0080 0%, #7928CA 100%)',
            position: 'relative'
          }}>
            {/* Synthwave grid pattern overlay */}
            <div style={{
              position: 'absolute',
              top: 0, left: 0, right: 0, bottom: 0,
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
              transform: 'perspective(500px) rotateX(60deg) scale(2.5) translateY(-20px)',
              transformOrigin: 'top center',
              opacity: 0.4
            }} />
          </div>

          {/* Profile Content Wrapper */}
          <div style={{ padding: '0 16px 16px', position: 'relative' }}>
            
            {/* Avatar & Badges Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginTop: -40 }}>
              {/* Avatar container */}
              <div style={{
                position: 'relative',
                borderRadius: '50%',
                padding: 6,
                backgroundColor: '#1e1b29',
              }}>
                <img 
                  src={profileInfo.avatar} 
                  alt="Avatar" 
                  style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover' }} 
                />
                <div style={{
                  position: 'absolute',
                  bottom: 10, right: 10,
                  width: 20, height: 20,
                  backgroundColor: '#23a559', // Online green
                  borderRadius: '50%',
                  border: '4px solid #1e1b29'
                }} />
              </div>

              {/* Badges container */}
              <div style={{ 
                display: 'flex', gap: 8, marginTop: 48, 
                backgroundColor: 'rgba(0,0,0,0.4)', 
                padding: '6px 8px', borderRadius: 8,
                border: '1px solid rgba(255,255,255,0.05)'
              }}>
                <Terminal size={18} color="#FF0080" />
                <Code2 size={18} color="#00e5ff" />
                <Zap size={18} color="#fcee0a" />
                <Shield size={18} color="#7928CA" />
              </div>
            </div>

            {/* Inner Card content container */}
            <div style={{
              backgroundColor: '#110f1a', // Darker inner card
              borderRadius: 8,
              padding: 16,
              marginTop: 12,
              display: 'flex',
              flexDirection: 'column',
              gap: 16,
              border: '1px solid rgba(255,255,255,0.05)'
            }}>
              {/* Name & Status */}
              <div>
                <div style={{ color: '#fff', fontSize: 20, fontWeight: 800 }}>
                  {profileInfo.name}<span style={{ color: 'var(--text-muted)', fontSize: 16, fontWeight: 500 }}>#0001</span>
                </div>
                <div style={{ color: '#dcddde', fontSize: 13, marginTop: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: 16 }}>🚀</span> Building my portfolio...
                </div>
              </div>

              <div style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.1)' }} />

              {/* About Me */}
              <div>
                <div style={{ color: '#b9bbbe', fontSize: 11, fontWeight: 800, textTransform: 'uppercase', marginBottom: 8, letterSpacing: '0.5px' }}>
                  About Me
                </div>
                <div style={{ marginBottom: 8 }}>
                  <span style={{ backgroundColor: '#2b2d31', padding: '2px 6px', borderRadius: 4, fontSize: 12, color: '#dcddde' }}>He/Him</span>
                </div>
                <div style={{ color: '#dcddde', fontSize: 13, lineHeight: 1.5 }}>
                  {profileInfo.bio.length > 150 ? profileInfo.bio.slice(0, 150) + '...' : profileInfo.bio}
                </div>
                <div style={{ marginTop: 12, fontSize: 13, display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <a href={profileInfo.linkedin} target="_blank" rel="noreferrer" style={{ color: '#00a8fc', textDecoration: 'none' }} className="hover-underline">LinkedIn</a>
                  <a href={profileInfo.github} target="_blank" rel="noreferrer" style={{ color: '#00a8fc', textDecoration: 'none' }} className="hover-underline">GitHub</a>
                  <a href="https://www.instagram.com/siddhaamshah/" target="_blank" rel="noreferrer" style={{ color: '#00a8fc', textDecoration: 'none' }} className="hover-underline">Instagram</a>
                </div>
              </div>

              {/* Roles / Tech Stack */}
              <div>
                <div style={{ color: '#b9bbbe', fontSize: 11, fontWeight: 800, textTransform: 'uppercase', marginBottom: 8, letterSpacing: '0.5px' }}>
                  Core Tech Stack
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {['React', 'TypeScript', 'Python', 'OpenCV', 'Three.js'].map(tech => (
                    <div key={tech} style={{ 
                      backgroundColor: 'rgba(121, 40, 202, 0.2)', 
                      color: '#e2d4f0', 
                      padding: '4px 8px', 
                      borderRadius: 4, 
                      fontSize: 12,
                      fontWeight: 500,
                      border: '1px solid rgba(121, 40, 202, 0.4)'
                    }}>
                      {tech}
                    </div>
                  ))}
                </div>
              </div>

              {/* Member Since */}
              <div>
                <div style={{ color: '#b9bbbe', fontSize: 11, fontWeight: 800, textTransform: 'uppercase', marginBottom: 8, letterSpacing: '0.5px' }}>
                  Earths member since
                </div>
                <div style={{ color: '#dcddde', fontSize: 13 }}>
                  Oct 13, 2005
                </div>
              </div>

            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  // Use a portal to mount the card completely outside of the layout hierarchy, preventing ANY clipping or overlapping!
  return document.body ? ReactDOM.createPortal(content, document.body) : content;
};

export default ProfileCard;
