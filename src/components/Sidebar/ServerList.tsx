import React from 'react';
import { motion } from 'framer-motion';
import { Code, Home, FileText } from 'lucide-react';
import { SiGithub } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa';
import { profileInfo } from '../../data/portfolioData';

interface ServerListProps {
  activeServer: string;
  setActiveServer: (server: string) => void;
}

const servers = [
  { id: 'home', icon: <Home size={28} />, name: 'Home', color: 'var(--brand-color)' },
  { id: 'sep1', separator: true },
  { id: 'github', icon: <SiGithub size={24} />, name: 'GitHub', color: '#6e5494', href: profileInfo.github },
  { id: 'resume', icon: <FileText size={24} />, name: 'Resume', color: '#e84545' },
  { id: 'linkedin', icon: <FaLinkedin size={24} />, name: 'LinkedIn', color: '#0077b5', href: profileInfo.linkedin },
  { id: 'sep2', separator: true },
  { id: 'projects', icon: <Code size={24} />, name: 'Projects', color: '#43b581' },
];

const ServerList: React.FC<ServerListProps> = ({ activeServer, setActiveServer }) => {
  return (
    <div
      style={{
        width: 72,
        minWidth: 72,
        height: '100%',
        backgroundColor: 'var(--bg-tertiary)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        paddingTop: 12,
        paddingBottom: 16,
      }}
      className="no-magnet"
    >
      <div style={{ flex: 1, width: '100%', overflowY: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {servers.map((server, index) => {
          if (server.separator) {
            return (
              <div
                key={`sep-${index}`}
                style={{
                  width: 32,
                  height: 2,
                  backgroundColor: 'var(--bg-modifier-active)',
                  margin: '8px 0',
                  borderRadius: 1,
                }}
              />
            );
          }

          const isActive = server.id === activeServer;

          const isExternal = !!server.href;
          const Wrapper = isExternal ? motion.a : motion.div;
          const wrapperProps = isExternal ? {
            href: server.href,
            target: "_blank",
            rel: "noreferrer"
          } : {
            onClick: () => setActiveServer(server.id)
          };

          return (
            <div key={server.id} style={{ position: 'relative', marginBottom: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
              <motion.div
                initial={false}
                animate={{
                  height: isActive ? 40 : 8,
                  opacity: isActive ? 1 : 0,
                }}
                style={{
                  position: 'absolute',
                  left: 0,
                  width: 4,
                  backgroundColor: 'var(--text-normal)',
                  borderRadius: '0 4px 4px 0',
                }}
              />

              <Wrapper
                {...wrapperProps as any}
                whileHover={{ borderRadius: '16px', backgroundColor: server.color, color: '#fff' }}
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: isActive ? '16px' : '50%',
                  backgroundColor: isActive ? server.color : 'var(--bg-primary)',
                  color: isActive ? '#fff' : 'var(--text-normal)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'border-radius 0.2s ease-out, background-color 0.2s ease-out, color 0.2s ease-out',
                textDecoration: 'none'
              }}
              title={server.name}
            >
                {server.icon}
              </Wrapper>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ServerList;
