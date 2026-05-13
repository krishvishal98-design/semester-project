import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Lottie from 'lottie-react';
import confetti from 'canvas-confetti';

const CelebrationOverlay = ({ isVisible, onComplete }) => {
  const [showText, setShowText] = useState(false);
  const [animationData, setAnimationData] = useState(null);

  useEffect(() => {
    fetch('https://lottie.host/649e19e0-3224-4458-9a67-d860d5b57f86/D5R4Xv7Z6v.json')
      .then(res => res.json())
      .then(data => setAnimationData(data))
      .catch(err => console.error("Lottie Load Error:", err));
  }, []);

  useEffect(() => {
    if (isVisible) {
      const duration = 3 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

      const randomInRange = (min, max) => Math.random() * (max - min) + min;

      const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
          return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        
        confetti({ 
          ...defaults, 
          particleCount, 
          origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
          colors: ['#2563eb', '#3b82f6', '#60a5fa', '#ffffff']
        });
        confetti({ 
          ...defaults, 
          particleCount, 
          origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
          colors: ['#2563eb', '#3b82f6', '#60a5fa', '#ffffff']
        });
      }, 250);

      setTimeout(() => setShowText(true), 500);
      
      const timer = setTimeout(() => {
        onComplete();
        setShowText(false);
      }, 4000);

      return () => {
        clearInterval(interval);
        clearTimeout(timer);
      };
    }
  }, [isVisible, onComplete]);

  return (
    <AnimatePresence mode="wait">
      {isVisible && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center pointer-events-none"
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" />
          
          <div className="relative z-10 flex flex-col items-center">
            {/* Character Animation - Thumbs Up Success */}
            {animationData && (
              <motion.div
                initial={{ scale: 0.5, opacity: 0, y: 50 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.5, opacity: 0, y: 50 }}
                transition={{ 
                  type: "spring", 
                  damping: 20, 
                  stiffness: 100,
                  delay: 0.2
                }}
                className="w-64 h-64 md:w-80 md:h-80"
              >
                <Lottie 
                  animationData={animationData} 
                  loop={true}
                />
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: showText ? 1 : 0, y: showText ? 0 : 20 }}
              transition={{ duration: 0.4, delay: 0.5 }}
              className="text-center mt-4"
            >
              <h2 className="text-4xl md:text-6xl font-black font-['Space_Grotesk'] text-white drop-shadow-[0_0_30px_rgba(37,99,235,0.5)]">
                WELL DONE!
              </h2>
              <p className="text-blue-400 font-bold mt-2 tracking-widest uppercase text-sm md:text-base">
                Task completed successfully! 🚀
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CelebrationOverlay;
