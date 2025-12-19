
import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-white border-t border-gray-50 text-center">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="flex flex-col items-center gap-4"
      >
        <div className="w-8 h-[1px] bg-gray-200" />
        <p className="text-gray-400 font-light text-sm tracking-wide">
          Made with a lot of love, just for you <span className="text-pink-300 mx-1"></span>
        </p>
        <p className="text-gray-300 text-[10px] uppercase tracking-[0.2em] mt-4">
          Celebrating Mowhorey • 2025
        </p>
      </motion.div>
    </footer>
  );
};

export default Footer;
