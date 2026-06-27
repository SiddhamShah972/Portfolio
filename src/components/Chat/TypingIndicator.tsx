import React from 'react';
import { motion } from 'framer-motion';

const TypingIndicator: React.FC = () => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4, height: 24 }}>
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -5, 0] }}
          transition={{
            duration: 0.6,
            repeat: Infinity,
            delay: i * 0.15,
            ease: 'easeInOut'
          }}
          style={{
            width: 6,
            height: 6,
            backgroundColor: 'var(--text-muted)',
            borderRadius: '50%'
          }}
        />
      ))}
      <span style={{ color: 'var(--text-muted)', fontSize: 13, marginLeft: 8, fontWeight: 600 }}>
        Admin is typing...
      </span>
    </div>
  );
};

export default TypingIndicator;
