import React from 'react';
import { motion, easeInOut } from 'framer-motion';

interface AnimatedIconProps {
  type: 'rocket' | 'globe' | 'butterfly' | 'orb';
  className?: string;
  size?: number;
}

const AnimatedIcon: React.FC<AnimatedIconProps> = ({ type, className = '', size = 80 }) => {
  const variants = {
    rocket: {
      initial: { y: 0, rotate: 0 },
      animate: {
        y: [-10, 10, -10],
        rotate: [0, 5, -5, 0],
        transition: { duration: 3, repeat: Infinity, ease: easeInOut }
      }
    },
    globe: {
      initial: { scale: 1, rotate: 0 },
      animate: {
        scale: [1, 1.05, 1],
        rotate: [0, 360],
        transition: { duration: 10, repeat: Infinity, ease: easeInOut }
      }
    },
    butterfly: {
      initial: { y: 0, rotate: 0 },
      animate: {
        y: [-5, 5, -5],
        rotate: [0, 10, -10, 0],
        transition: { duration: 4, repeat: Infinity, ease: easeInOut }
      }
    },
    orb: {
      initial: { scale: 1, opacity: 0.8 },
      animate: {
        scale: [1, 1.1, 1],
        opacity: [0.8, 1, 0.8],
        transition: { duration: 2, repeat: Infinity, ease: easeInOut }
      }
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'rocket':
        return (
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 20C9 21.1 8.1 22 7 22S5 21.1 5 20 5.9 18 7 18 9 18.9 9 20ZM17 20C17 21.1 16.1 22 15 22S13 21.1 13 20 13.9 18 15 18 17 18.9 17 20ZM12 2C6.48 2 2 6.48 2 12S6.48 22 12 22 22 17.52 22 12 17.52 2 12 2ZM13.5 8C13.5 7.45 13.05 7 12.5 7S11.5 7.45 11.5 8V12H10V14H14V12H12.5V8Z" fill="currentColor"/>
          </svg>
        );
      case 'globe':
        return (
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
            <path d="M2 12H22M12 2V22" stroke="currentColor" strokeWidth="2"/>
            <path d="M4.222 4.222L19.778 19.778M4.222 19.778L19.778 4.222" stroke="currentColor" strokeWidth="2"/>
          </svg>
        );
      case 'butterfly':
        return (
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L15 9L22 9L16 14L18 21L12 17L6 21L8 14L2 9L9 9L12 2Z" fill="currentColor"/>
          </svg>
        );
      case 'orb':
        return (
          <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2"/>
            <circle cx="12" cy="12" r="6" fill="none" stroke="currentColor" strokeWidth="2"/>
            <circle cx="12" cy="12" r="2" fill="currentColor"/>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      variants={variants[type]}
      initial="initial"
      animate="animate"
      className={`text-purple-400 ${className}`}
    >
      {getIcon()}
    </motion.div>
  );
};

export default AnimatedIcon;
