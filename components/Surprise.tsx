
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

const Surprise: React.FC = () => {
  const [showSurprise, setShowSurprise] = useState(false);

  const handleSurprise = () => {
    setShowSurprise(true);
    // Controlled bursts
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      colors: ['#ffc0cb', '#add8e6', '#fff9c4', '#e1bee7']
    };

    function fire(particleRatio: number, opts: any) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio)
      });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  };

  return (
    <section className="py-24 px-6 md:px-12 bg-white flex flex-col items-center justify-center border-t border-gray-50">
      <div className="text-center max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-fredoka text-gray-800 mb-8">One more thing... ✨</h2>
        
        {!showSurprise ? (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleSurprise}
            className="group relative inline-flex items-center gap-3 px-10 py-5 bg-gray-900 text-white rounded-full font-semibold overflow-hidden transition-all shadow-xl hover:shadow-gray-200"
          >
            <span className="relative z-10 flex items-center gap-3">
              A Little Surprise <Gift size={20} className="group-hover:rotate-12 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </motion.button>
        ) : (
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="bg-pink-50 p-12 rounded-[3rem] border border-pink-100 shadow-sm flex flex-col items-center"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-pink-400 mb-6"
              >
                <Heart fill="currentColor" size={48} />
              </motion.div>
              <h3 className="text-2xl font-fredoka text-gray-800 mb-4">MOMO</h3>
              <p className="text-gray-600 font-light leading-relaxed text-lg">
                all said and done, absolute best new homie made this year, will be grateful to allen etar jonno, happy birthday ho ho!
              </p>
              <button 
                onClick={() => setShowSurprise(false)}
                className="mt-8 text-pink-400 hover:text-pink-500 font-medium text-sm underline underline-offset-4"
              >
                Close the gift
              </button>
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </section>
  );
};

export default Surprise;
