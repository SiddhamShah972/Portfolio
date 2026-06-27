import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';

const ResumeViewer: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-primary)', position: 'relative' }}>
      {/* Header */}
      <div style={{ height: 48, display: 'flex', alignItems: 'center', padding: '0 16px', borderBottom: '1px solid var(--bg-modifier-hover)', backgroundColor: 'rgba(49,51,56,0.3)', backdropFilter: 'blur(5px)', zIndex: 10 }}>
        <span style={{ color: 'var(--text-header)', fontWeight: 600, fontSize: 16 }}>Resume</span>
      </div>

      {/* Content */}
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        <iframe 
          src="/resume.pdf#toolbar=0&navpanes=0&scrollbar=1" 
          style={{ width: '100%', height: '100%', border: 'none' }} 
          title="Resume"
        />

        {/* Floating Download Button */}
        <div style={{
          position: 'absolute',
          bottom: 24,
          right: 32,
          display: 'flex',
          justifyContent: 'center'
        }}>
          <motion.a
            href="/resume.pdf"
            download="Siddham_Shah_Resume.pdf"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '12px 24px',
              backgroundColor: 'var(--brand-color)',
              color: 'var(--text-pure)',
              borderRadius: 24,
              textDecoration: 'none',
              fontWeight: 'bold',
              boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
              cursor: 'pointer'
            }}
            className="interactive"
          >
            <Download size={20} />
            Download PDF
          </motion.a>
        </div>
      </div>
    </div>
  );
};

export default ResumeViewer;
