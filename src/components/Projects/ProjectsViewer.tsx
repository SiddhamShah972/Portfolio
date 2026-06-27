import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { projects } from '../../data/portfolioData';

const ProjectsViewer: React.FC = () => {
  const projectList = Object.values(projects);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: 'transparent', position: 'relative' }}>
      {/* Header */}
      <div style={{ height: 48, display: 'flex', alignItems: 'center', padding: '0 16px', borderBottom: '1px solid var(--bg-modifier-hover)', backgroundColor: 'rgba(49,51,56,0.3)', backdropFilter: 'blur(5px)', zIndex: 10 }}>
        <span style={{ color: 'var(--text-muted)', fontSize: 24, marginRight: 8 }}>#</span>
        <span style={{ color: 'var(--text-header)', fontWeight: 600, fontSize: 16 }}>Projects Grid</span>
      </div>

      {/* Grid Content */}
      <div style={{ flex: 1, padding: 32, overflowY: 'auto' }}>
        <motion.div 
          variants={container} 
          initial="hidden" 
          animate="show"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: 24,
            maxWidth: 1200,
            margin: '0 auto'
          }}
        >
          {projectList.map((project) => (
            <motion.div
              key={project.id}
              variants={item}
              whileHover={{ y: -5, boxShadow: '0 10px 30px var(--shadow-color)' }}
              style={{
                backgroundColor: 'var(--bg-message-input)',
                backdropFilter: 'blur(10px)',
                borderRadius: 12,
                border: '1px solid var(--bg-modifier-active)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column'
              }}
              className="interactive"
            >
              <div style={{ padding: 20, flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ color: 'var(--brand-color)', margin: '0 0 12px 0', fontSize: 18, display: 'flex', alignItems: 'center', gap: 8 }}>
                  {project.title}
                </h3>
                <div style={{ color: 'var(--text-normal)', fontSize: 14, lineHeight: 1.5, flex: 1, marginBottom: 16 }}>
                  {project.description[0]}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
                  {project.tech.map(t => (
                    <span key={t} style={{ backgroundColor: 'var(--bg-tertiary)', padding: '4px 8px', borderRadius: 6, fontSize: 12, color: 'var(--text-muted)' }}>
                      {t}
                    </span>
                  ))}
                </div>
                <div style={{ marginTop: 'auto' }}>
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noreferrer" 
                    style={{ 
                      display: 'inline-flex', 
                      alignItems: 'center', 
                      gap: 6, 
                      color: 'var(--text-pure)', 
                      backgroundColor: 'var(--brand-color)',
                      padding: '8px 16px',
                      borderRadius: 4,
                      textDecoration: 'none',
                      fontSize: 14,
                      fontWeight: 500
                    }}
                    className="interactive"
                  >
                    <ExternalLink size={16} /> View on GitHub
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default ProjectsViewer;
