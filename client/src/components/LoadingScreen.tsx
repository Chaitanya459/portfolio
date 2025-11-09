import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [showLogo, setShowLogo] = useState(false);
  const [hideScreen, setHideScreen] = useState(false);

  useEffect(() => {
    // Show logo after a brief delay
    const logoTimer = setTimeout(() => setShowLogo(true), 100);
    
    // Hide loading screen after logo animation completes
    const hideTimer = setTimeout(() => {
      setHideScreen(true);
      setTimeout(() => onComplete(), 300);
    }, 1800);

    return () => {
      clearTimeout(logoTimer);
      clearTimeout(hideTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!hideScreen && (
        <motion.div
          className="fixed inset-0 z-[9999] bg-background flex items-center justify-center"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Logo Display */}
          <motion.div
            className="relative inline-flex items-center gap-3"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={showLogo ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {/* Abstract line art symbol */}
            <div className="relative w-12 h-12 flex items-center justify-center">
              <svg 
                width="48" 
                height="48" 
                viewBox="0 0 32 32" 
                className="text-primary"
                style={{ overflow: 'visible' }}
              >
                {/* Abstract geometric lines with animation */}
                <motion.line 
                  x1="4" 
                  y1="4" 
                  x2="28" 
                  y2="4" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.8 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                />
                <motion.line 
                  x1="4" 
                  y1="4" 
                  x2="4" 
                  y2="28" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.8 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                />
                <motion.line 
                  x1="28" 
                  y1="4" 
                  x2="28" 
                  y2="16" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.6 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                />
                <motion.line 
                  x1="4" 
                  y1="28" 
                  x2="20" 
                  y2="28" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.6 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                />
                {/* Diagonal accent */}
                <motion.line 
                  x1="20" 
                  y1="12" 
                  x2="28" 
                  y2="20" 
                  stroke="hsl(var(--accent))" 
                  strokeWidth="1.5" 
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.7 }}
                  transition={{ duration: 0.5, delay: 1 }}
                />
              </svg>
            </div>
            
            {/* Name - Swiss Style Typography */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -10 }}
              animate={showLogo ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <span
                className="text-foreground uppercase font-semibold block tracking-widest"
                style={{
                  fontFamily: "'Inter', -apple-system, sans-serif",
                  fontSize: '1.2rem',
                  letterSpacing: '0.25em',
                  fontWeight: 600,
                  lineHeight: '1.2',
                }}
              >
                CHAITANYA
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;

