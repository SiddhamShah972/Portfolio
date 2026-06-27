import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CustomCursor: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [hoverTarget, setHoverTarget] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      
      const target = e.target as HTMLElement;
      // Use closest to find the nearest interactive parent
      let interactiveEl = target?.closest?.('button, a, input, .interactive') as HTMLElement | null;
      
      if (target?.closest?.('.no-magnet')) {
        interactiveEl = null;
      }
      
      if (interactiveEl) {
        setIsHovering(true);
        setHoverTarget(interactiveEl);
      } else {
        setIsHovering(false);
        setHoverTarget(null);
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  let targetX = mousePosition.x;
  let targetY = mousePosition.y;
  let targetWidth = 28;
  let targetHeight = 28;
  let isMagnet = false;
  let targetRadius = '50%';

  if (isHovering && hoverTarget) {
    const rect = hoverTarget.getBoundingClientRect();
    targetX = rect.left + rect.width / 2;
    targetY = rect.top + rect.height / 2;
    // Add a little padding around the target
    targetWidth = rect.width + 12;
    targetHeight = rect.height + 12;
    
    // Get computed border radius of the target, fallback to 8px
    const computedStyle = window.getComputedStyle(hoverTarget);
    targetRadius = computedStyle.borderRadius !== '0px' ? computedStyle.borderRadius : '8px';
    isMagnet = true;
  }

  return (
    <>
      {/* Inner Dot */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 10,
          height: 10,
          backgroundColor: 'var(--brand-color)',
          borderRadius: '50%',
          pointerEvents: 'none',
          zIndex: 9999999,
        }}
        animate={{
          x: mousePosition.x - 5,
          y: mousePosition.y - 5,
          scale: isClicking ? 0.5 : isHovering ? 0 : 1,
          opacity: isHovering ? 0 : 1
        }}
        transition={{ type: 'spring', stiffness: 800, damping: 28, mass: 0.2 }}
      />
      {/* Outer Ring / Hover Highlight */}
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          pointerEvents: 'none',
          zIndex: 9999998,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
        animate={{
          x: isMagnet ? targetX - targetWidth / 2 : mousePosition.x - 14,
          y: isMagnet ? targetY - targetHeight / 2 : mousePosition.y - 14,
          width: isMagnet ? targetWidth : 28,
          height: isMagnet ? targetHeight : 28,
          borderRadius: isMagnet ? targetRadius : '50%',
          scale: isClicking ? 0.9 : 1,
          opacity: isHovering ? 1 : 0.5,
          backgroundColor: 'transparent',
          border: '2px solid var(--brand-color)',
          boxShadow: isHovering ? '0 0 15px var(--brand-color)' : '0 0 0px transparent'
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 25, mass: 0.5 }}
      />
    </>
  );
};

export default CustomCursor;
