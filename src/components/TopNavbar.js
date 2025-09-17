import React from 'react';
import { motion } from 'framer-motion';

const TopNavbar = () => {
  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-md border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center h-16">
          {/* Brand Name - Centered */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center"
          >
            <div className="text-white font-bold text-xl tracking-wider">
              DAVIES FILMXTREME
            </div>
            <div className="text-red-500 font-bold text-sm tracking-widest">
              DFX
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default TopNavbar;
