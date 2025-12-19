
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

const Hero: React.FC = () => {
  const [displayText, setDisplayText] = useState('');
  const fullText = "Happy Birthday Mowhorey 🎉";
  
  useEffect(() => {
    let currentText = '';
    let index = 0;
    const interval = setInterval(() => {
      if (index < fullText.length) {
        currentText += fullText[index];
        setDisplayText(currentText);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const triggerConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ffc0cb', '#add8e6', '#fff9c4', '#e1bee7']
    });
  };

  return (
    <section className="h-screen w-full flex flex-col items-center justify-center animate-gradient relative overflow-hidden px-4">
      {/* Subtle floating shapes */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-pink-200"
            style={{
              width: Math.random() * 50 + 20,
              height: Math.random() * 50 + 20,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 20, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: Math.random() * 10 + 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="text-center z-10 cursor-pointer" onClick={triggerConfetti}>
        <h1 className="text-4xl md:text-6xl lg:text-8xl font-fredoka font-medium text-gray-800 tracking-tight leading-tight select-none">
          {displayText}
          <span className="inline-block w-1 h-12 md:h-20 bg-gray-400 ml-2 animate-pulse align-middle" />
        </h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3, duration: 1 }}
          className="mt-6 text-lg md:text-xl text-gray-500 font-light"
        >
         hope u like this
        </motion.p>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4, duration: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-sm text-gray-400 font-light">Scroll down</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-6 bg-gray-300 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
