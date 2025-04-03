import { useState, useEffect } from 'react';
import HolographicBlocks from './HolographicBlocks';

interface SuccessAnimationProps {
  show: boolean;
  message?: string;
  onAnimationComplete?: () => void;
}

export default function SuccessAnimation({
  show,
  message = "Success",
  onAnimationComplete
}: SuccessAnimationProps) {
  const [visible, setVisible] = useState(false);
  const [opacity, setOpacity] = useState(0);
  
  useEffect(() => {
    if (show) {
      setVisible(true);
      // Fade in
      setTimeout(() => setOpacity(1), 10);
      
      // Start fade out after 2.5 seconds
      const timer = setTimeout(() => {
        setOpacity(0);
        
        // After fadeout is complete, hide component
        setTimeout(() => {
          setVisible(false);
          if (onAnimationComplete) onAnimationComplete();
        }, 500);
      }, 2500);
      
      return () => clearTimeout(timer);
    }
  }, [show, onAnimationComplete]);
  
  if (!visible) return null;
  
  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
      style={{ 
        opacity, 
        transition: 'opacity 500ms ease-in-out'
      }}
    >
      <div className="relative w-full h-full">
        <HolographicBlocks blockCount={30} color="#ffffff" />
        
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-4xl font-light text-white mb-6 text-center">
            {message}
          </div>
          <div className="text-white/60 text-xl">
            Connecting to your digital workspace...
          </div>
        </div>
      </div>
    </div>
  );
}