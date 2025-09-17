import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import Logo from './Logo';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-black">
      {/* Background Logo */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5">
        <Logo size="xl" variant="full" />
      </div>

      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-red-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Professional Tag */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center px-4 py-2 bg-white/10 border border-white/20 rounded-full text-white/90 text-sm font-medium backdrop-blur-sm"
            >
              WEB DEV & VIDEOGRAPHER
            </motion.div>

            {/* Name */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="space-y-4"
            >
              <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
                Kelvin Davies
                <motion.span
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.8 }}
                  className="inline-block ml-4"
                >
                  <ArrowRight className="w-12 h-12 text-red-500" />
                </motion.span>
              </h1>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-xl text-white/80 leading-relaxed max-w-2xl"
            >
              I'm a versatile web developer and videographer specializing in cinematic visual shoots with pro design, web dev, and product build to help grow your business. Let's build something great!
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white/10 border border-white/20 rounded-full text-white font-medium hover:bg-white/20 transition-all duration-200 backdrop-blur-sm"
              >
                See All Projects
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.9)' }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-black font-medium rounded-full hover:bg-white/90 transition-all duration-200"
              >
                Contact Now
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right Content - Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            {/* Main Hero Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="relative"
            >
              {/* Image Container */}
              <div className="relative w-full h-96 lg:h-[500px] rounded-3xl overflow-hidden group">
                {/* Main Profile Image */}
                <div className="relative w-full h-full">
                  {/* Profile Image */}
                  <img 
                    src="/Profilieimage.jpeg" 
                    alt="Kelvin Davies - Web Developer & Videographer"
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Professional Image Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/30"></div>
                  
                  {/* Decorative elements */}
                  <div className="absolute top-6 right-6 w-20 h-20 bg-red-500/20 rounded-full blur-xl group-hover:bg-red-500/30 transition-all duration-300"></div>
                  <div className="absolute bottom-6 left-6 w-24 h-24 bg-blue-500/20 rounded-full blur-xl group-hover:bg-blue-500/30 transition-all duration-300"></div>
                  
                  {/* Hover effect overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-red-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Professional info overlay */}
                  <div className="absolute bottom-6 left-6 right-6 bg-black/50 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                    <p className="text-white/90 text-lg font-semibold mb-1">Kelvin Davies</p>
                    <p className="text-white/70 text-sm">Web Developer & Videographer</p>
                  </div>
                </div>
              </div>

              {/* Floating testimonial cards around the image */}
              <motion.div
                initial={{ opacity: 0, rotate: -5, y: 20 }}
                animate={{ opacity: 1, rotate: -5, y: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="absolute -top-4 -left-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 transform rotate-2 hover:rotate-0 transition-transform duration-300 max-w-xs"
              >
                <p className="text-white text-sm font-medium">
                  "Working with him was a game changer!"
                </p>
                <p className="text-white/60 text-xs mt-1">- DS</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, rotate: 5, y: 20 }}
                animate={{ opacity: 1, rotate: 5, y: 0 }}
                transition={{ duration: 0.6, delay: 1.2 }}
                className="absolute -bottom-4 -right-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 transform -rotate-2 hover:rotate-0 transition-transform duration-300 max-w-xs"
              >
                <p className="text-white text-sm font-medium">
                  "We Increased our conversions by 200%"
                </p>
                <p className="text-white/60 text-xs mt-1">- Vickystargirl</p>
              </motion.div>
            </motion.div>

            {/* Cursor indicator */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.5 }}
              className="absolute -bottom-4 -right-4"
            >
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-white/60"
          >
            <ChevronDown className="w-8 h-8" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
