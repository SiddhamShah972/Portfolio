import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ServerList from '../Sidebar/ServerList';
import ChannelList from '../Sidebar/ChannelList';
import ChatArea from '../Chat/ChatArea';
import MembersSidebar from '../Members/MembersSidebar';

import ResumeViewer from '../Resume/ResumeViewer';
import ProjectsViewer from '../Projects/ProjectsViewer';

const AppLayout: React.FC = () => {
  const [activeChannel, setActiveChannel] = useState('welcome');
  const [activeServer, setActiveServer] = useState('home');

  return (
    <>
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, backgroundColor: '#09090b' }}>
      </div>
      <motion.div
        id="app-layout"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        style={{
          display: 'flex',
          width: '100%',
          height: '100%',
          overflow: 'hidden',
          backgroundColor: 'transparent',
        }}
      >
        <ServerList activeServer={activeServer} setActiveServer={setActiveServer} />
        
        {activeServer === 'home' ? (
          <>
            <ChannelList activeChannel={activeChannel} setActiveChannel={setActiveChannel} />
            <ChatArea activeChannel={activeChannel} />
            <MembersSidebar />
          </>
        ) : activeServer === 'resume' ? (
          <ResumeViewer />
        ) : activeServer === 'projects' ? (
          <ProjectsViewer />
        ) : null}
      </motion.div>
    </>
  );
};

export default AppLayout;
