
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2, ImageOff } from 'lucide-react';
import { MEMORIES } from '../data';
import { Memory } from '../types';

/**
 * CONFIGURATION:
 * 1. Place your 'images' folder in the 'public' directory.
 * 2. We use 'images/' (relative path) to ensure it works in sub-folder deployments.
 */
const IMAGE_BASE_PATH = '/images/';

const Memories: React.FC = () => {
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);

  return (
    <section id="memories" className="py-24 px-6 md:px-12 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-fredoka text-gray-800 mb-4">Memories 📸</h2>
          <p className="text-gray-400 font-light">scrapbook time</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {MEMORIES.map((memory, index) => (
            <MemoryCard 
              key={memory.id} 
              memory={memory} 
              index={index} 
              onSelect={() => setSelectedMemory(memory)}
            />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedMemory && (
          <Lightbox 
            memory={selectedMemory} 
            onClose={() => setSelectedMemory(null)} 
          />
        )}
      </AnimatePresence>
    </section>
  );
};

interface MemoryCardProps {
  memory: Memory;
  index: number;
  onSelect: () => void;
}

const MemoryCard: React.FC<MemoryCardProps> = ({ memory, index, onSelect }) => {
  // Initial path construction
  const initialPath = `${IMAGE_BASE_PATH}${memory.image.trim()}`;
  
  const [imgSrc, setImgSrc] = useState(initialPath);
  const [hasError, setHasError] = useState(false);
  const [retryAttempted, setRetryAttempted] = useState(false);

  const handleError = () => {
    // Self-healing: If .jpeg fails, try .jpg (or vice versa) automatically
    if (!retryAttempted) {
      setRetryAttempted(true);
      if (imgSrc.endsWith('.jpeg')) {
        setImgSrc(imgSrc.replace('.jpeg', '.jpg'));
      } else if (imgSrc.endsWith('.jpg')) {
        setImgSrc(imgSrc.replace('.jpg', '.jpeg'));
      } else {
        // If it's not a jpg/jpeg extension issue, just fail
        setHasError(true);
      }
    } else {
      setHasError(true);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.8 }}
      onClick={onSelect}
      className="group relative overflow-hidden rounded-[2.5rem] cursor-pointer bg-white shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100/50"
    >
      <div className="aspect-[3/4] overflow-hidden bg-gray-100 flex items-center justify-center">
        {!hasError ? (
          <motion.img
            src={imgSrc}
            alt={memory.title}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.6 }}
            onError={handleError}
            className="w-full h-full object-cover transition-all duration-500"
          />
        ) : (
          <div className="flex flex-col items-center gap-3 text-gray-300 px-6 text-center">
            <ImageOff size={48} strokeWidth={1} />
            <div className="flex flex-col gap-1">
              <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Image Not Found</span>
              <span className="text-[9px] text-gray-300 break-all">{memory.image}</span>
            </div>
          </div>
        )}
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8 text-white">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileHover={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <h3 className="text-xl font-semibold mb-2">{memory.title}</h3>
          <p className="text-sm text-gray-200 line-clamp-2 font-light">{memory.description}</p>
        </motion.div>
        <div className="absolute top-6 right-6">
          <div className="p-2 bg-white/20 backdrop-blur-md rounded-full">
            <Maximize2 size={18} className="text-white" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

interface LightboxProps {
  memory: Memory;
  onClose: () => void;
}

const Lightbox: React.FC<LightboxProps> = ({ memory, onClose }) => {
  const initialPath = `${IMAGE_BASE_PATH}${memory.image.trim()}`;
  const [imgSrc, setImgSrc] = useState(initialPath);
  const [hasError, setHasError] = useState(false);
  const [retryAttempted, setRetryAttempted] = useState(false);

  const handleError = () => {
    if (!retryAttempted) {
      setRetryAttempted(true);
      if (imgSrc.endsWith('.jpeg')) {
        setImgSrc(imgSrc.replace('.jpeg', '.jpg'));
      } else if (imgSrc.endsWith('.jpg')) {
        setImgSrc(imgSrc.replace('.jpg', '.jpeg'));
      } else {
        setHasError(true);
      }
    } else {
      setHasError(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-white/95 backdrop-blur-3xl"
      />
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative bg-white w-full max-w-6xl overflow-hidden rounded-[2.5rem] md:rounded-[4rem] shadow-2xl z-10 flex flex-col md:flex-row max-h-[90vh]"
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 md:top-10 md:right-10 p-3 bg-gray-100/50 hover:bg-gray-100 rounded-full text-gray-800 z-20 transition-all active:scale-90"
        >
          <X size={24} />
        </button>
        
        <div className="w-full md:w-3/5 h-[400px] md:h-auto overflow-hidden bg-gray-50 flex items-center justify-center">
          {!hasError ? (
            <img 
              src={imgSrc} 
              alt={memory.title}
              onError={handleError}
              className="w-full h-full object-contain p-4 md:p-8"
            />
          ) : (
            <div className="flex flex-col items-center gap-4 text-gray-400">
              <ImageOff size={64} strokeWidth={1} />
              <p className="font-light italic text-center px-8">"{memory.image}"<br/>could not be found</p>
            </div>
          )}
        </div>

        <div className="w-full md:w-2/5 p-8 md:p-16 flex flex-col justify-center bg-white border-l border-gray-50">
          <div className="mb-8">
            <span className="text-xs uppercase tracking-[0.4em] text-pink-400 font-bold mb-3 block">The Story</span>
            <div className="w-12 h-1 bg-pink-100 rounded-full" />
          </div>
          <h3 className="text-3xl md:text-4xl font-fredoka text-gray-800 mb-8 leading-tight">{memory.title}</h3>
          <p className="text-gray-500 leading-relaxed font-light text-lg md:text-xl italic">
            "{memory.description}"
          </p>
          <div className="mt-12 pt-8 border-t border-gray-50 flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-pink-200 animate-pulse" />
            <span className="text-[11px] text-gray-300 uppercase tracking-widest font-medium">Captured moment • Forever cherished</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Memories;
