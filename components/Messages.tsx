
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, X } from 'lucide-react';
import { MESSAGES } from '../data';
import { Message } from '../types';

const Messages: React.FC = () => {
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);

  return (
    <section id="messages" className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-fredoka text-gray-800 mb-4">Messages 💌</h2>
          <div className="w-12 h-1 bg-pink-100 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {MESSAGES.map((msg) => (
            <motion.div
              key={msg.id}
              whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)" }}
              onClick={() => setSelectedMessage(msg)}
              className="bg-gray-50 p-8 rounded-3xl border border-gray-100 cursor-pointer transition-all group"
            >
              <Heart className="text-pink-200 mb-4 group-hover:text-pink-400 transition-colors" size={24} />
              <p className="text-gray-600 line-clamp-3 mb-6 font-light italic leading-relaxed">
                "{msg.content}"
              </p>
              <h4 className="font-semibold text-gray-800 border-t border-gray-200 pt-4">
                — {msg.sender}
              </h4>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedMessage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMessage(null)}
              className="absolute inset-0 bg-black/10 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-white w-full max-w-lg p-10 rounded-[2.5rem] shadow-2xl z-10"
            >
              <button 
                onClick={() => setSelectedMessage(null)}
                className="absolute top-6 right-6 p-2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X size={24} />
              </button>
              
              <div className="flex flex-col items-center text-center">
                <div className="bg-pink-50 p-4 rounded-full mb-6">
                  <Heart className="text-pink-400" fill="currentColor" size={32} />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{selectedMessage.sender}</h3>
                <div className="w-8 h-1 bg-pink-100 mb-8 rounded-full" />
                <p className="text-xl text-gray-600 font-light italic leading-loose">
                  "{selectedMessage.content}"
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Messages;
