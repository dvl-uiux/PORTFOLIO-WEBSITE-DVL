import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code, Palette, Smartphone, Video } from 'lucide-react';
import Logo from './Logo';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skills = [
    { name: 'Product Design', icon: Palette },
    { name: 'UI/UX Design', icon: Palette },
    { name: 'Videography', icon: Video },
    { name: 'Web & Mobile Branding', icon: Smartphone },
    { name: 'Web Developer', icon: Code }
  ];

  const experiences = [
    { role: 'Freelance Google Dev', company: '2023', year: '2023' },
    { role: 'UX/UI Designer', company: '9JA KOKATOO', year: '2024' },
    { role: 'WEB DEV Private Resources', company: '2025', year: '2025' },
    { role: 'Videographer', company: 'DS Beauty Hairs & Co', year: '2025' }
  ];

  return (
    <section id="about" className="py-20 bg-black relative overflow-hidden">
      {/* Background Logo */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5">
        <Logo size="xl" variant="full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Kelvin Davies, Web/Visual Expert
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Brief initial presentation of myself and my previous experiences.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Column - Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8"
          >
            {/* Profile Image Placeholder */}
            <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-gray-300 to-white rounded-2xl flex items-center justify-center p-4">
              <img 
                src="/Signature.png" 
                alt="Kelvin Davies Signature" 
                className="w-full h-full object-contain opacity-80"
              />
            </div>

            {/* Availability Status */}
            <div className="flex items-center justify-center mb-6">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
              <span className="text-white/70 text-sm">Available for work</span>
            </div>

            {/* Name and Role */}
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-white mb-2">Hello I am Kelvin Davies</h3>
              <p className="text-white/80">Digital Interactive Developer Based in Lagos</p>
            </div>

            {/* Social Media Links */}
            <div className="flex justify-center space-x-4 mb-8">
              {['X', 'Instagram', 'Website'].map((social, index) => (
                <motion.div
                  key={social}
                  whileHover={{ scale: 1.1 }}
                  className="w-12 h-12 border border-white/30 rounded-full flex items-center justify-center cursor-pointer hover:border-white/60 transition-colors"
                >
                  <span className="text-white/70 text-sm font-bold">
                    {social === 'X' ? 'X' : social === 'Instagram' ? 'IG' : '🌐'}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Connect Button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full py-3 bg-white/10 border border-white/20 rounded-full text-white font-medium hover:bg-white/20 transition-all duration-200"
            >
              Connect with me
            </motion.button>
          </motion.div>

          {/* Right Column - About/Skills/Experience Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8"
          >
            {/* Introduction */}
            <p className="text-white/80 text-lg leading-relaxed mb-8">
              I'm Kelvin Davies a dedicated Visual & Web Developer based in the vibrant city of Lagos, Nigeria. 
              I specialize in cinematic shoots & creative design with seamless web dev technical execution to craft exceptional digital experiences.
            </p>

            {/* Skills */}
            <div className="mb-8">
              <h4 className="text-white font-semibold mb-4">Skills & Specializations</h4>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                    className="flex items-center space-x-2 bg-white/10 border border-white/20 rounded-full px-4 py-2"
                  >
                    <skill.icon className="w-4 h-4 text-white/70" />
                    <span className="text-white/80 text-sm">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div>
              <h4 className="text-white font-semibold mb-4">Professional Experience</h4>
              <div className="space-y-4">
                {experiences.map((exp, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                    transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                    className="flex justify-between items-center py-2 border-b border-white/10 last:border-b-0"
                  >
                    <div>
                      <span className="text-white font-medium">{exp.role}</span>
                      <span className="text-white/60 ml-2">{exp.company}</span>
                    </div>
                    <span className="text-white/60 text-sm">{exp.year}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
