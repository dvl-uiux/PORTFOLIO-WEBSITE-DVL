import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github, Play, Code, Camera, Palette } from 'lucide-react';
import Logo from './Logo';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      category: 'web',
      description: 'A full-stack e-commerce solution with React.js, Node.js, and MongoDB. Features include user authentication, payment integration, and admin dashboard.',
      image: '/api/placeholder/600/400',
      technologies: ['React.js', 'Node.js', 'MongoDB', 'Stripe'],
      liveUrl: '#',
      githubUrl: '#',
      featured: true
    },
    {
      id: 2,
      title: 'Brand Documentary',
      category: 'video',
      description: 'Cinematic brand documentary for DS Beauty Hairs & Co showcasing their journey and impact in the beauty industry.',
      image: '/api/placeholder/600/400',
      technologies: ['4K Video', 'Color Grading', 'Motion Graphics'],
      liveUrl: '#',
      featured: true
    },
    {
      id: 3,
      title: 'Mobile Banking App',
      category: 'mobile',
      description: 'Cross-platform mobile banking application with React Native, featuring secure transactions and biometric authentication.',
      image: '/api/placeholder/600/400',
      technologies: ['React Native', 'Firebase', 'Biometric Auth'],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 4,
      title: 'UI/UX Design System',
      category: 'design',
      description: 'Comprehensive design system for 9JA KOKATOO, including component library, style guide, and brand guidelines.',
      image: '/api/placeholder/600/400',
      technologies: ['Figma', 'Design Systems', 'Prototyping'],
      liveUrl: '#'
    },
    {
      id: 5,
      title: 'Portfolio Website',
      category: 'web',
      description: 'Modern portfolio website with smooth animations and responsive design, built with React.js and Framer Motion.',
      image: '/api/placeholder/600/400',
      technologies: ['React.js', 'Framer Motion', 'Tailwind CSS'],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 6,
      title: 'Product Launch Video',
      category: 'video',
      description: 'High-impact product launch video with motion graphics and cinematic storytelling for tech startup.',
      image: '/api/placeholder/600/400',
      technologies: ['After Effects', 'Cinema 4D', 'Color Grading'],
      liveUrl: '#'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Projects', icon: Code },
    { id: 'web', name: 'Web Development', icon: Code },
    { id: 'video', name: 'Videography', icon: Camera },
    { id: 'mobile', name: 'Mobile Apps', icon: Palette },
    { id: 'design', name: 'UI/UX Design', icon: Palette }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'web': return Code;
      case 'video': return Camera;
      case 'mobile': return Palette;
      case 'design': return Palette;
      default: return Code;
    }
  };

  return (
    <section id="projects" className="py-20 bg-black relative overflow-hidden">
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
            Featured Projects
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            A showcase of my latest work across web development, videography, and design.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveFilter(category.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-full border transition-all duration-200 ${
                activeFilter === category.id
                  ? 'bg-red-500 border-red-500 text-white'
                  : 'bg-white/10 border-white/20 text-white/70 hover:bg-white/20 hover:text-white'
              }`}
            >
              <category.icon className="w-4 h-4" />
              <span>{category.name}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => {
            const CategoryIcon = getCategoryIcon(project.category);
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl overflow-hidden hover:bg-white/10 transition-all duration-300 group"
              >
                {/* Project Image */}
                <div className="relative h-48 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                    <CategoryIcon className="w-8 h-8 text-white/70" />
                  </div>
                  {project.featured && (
                    <div className="absolute top-4 right-4 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                      Featured
                    </div>
                  )}
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <CategoryIcon className="w-5 h-5 text-red-500" />
                    <span className="text-red-500 text-sm font-medium uppercase tracking-wide">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed mb-4">{project.description}</p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-white/60 text-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex space-x-3">
                    {project.liveUrl && (
                      <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href={project.liveUrl}
                        className="flex-1 flex items-center justify-center space-x-2 py-2 bg-white/10 border border-white/20 rounded-full text-white text-sm hover:bg-white/20 transition-all duration-200"
                      >
                        {project.category === 'video' ? (
                          <Play className="w-4 h-4" />
                        ) : (
                          <ExternalLink className="w-4 h-4" />
                        )}
                        <span>{project.category === 'video' ? 'Watch' : 'View'}</span>
                      </motion.a>
                    )}
                    {project.githubUrl && (
                      <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href={project.githubUrl}
                        className="flex-1 flex items-center justify-center space-x-2 py-2 bg-white/10 border border-white/20 rounded-full text-white text-sm hover:bg-white/20 transition-all duration-200"
                      >
                        <Github className="w-4 h-4" />
                        <span>Code</span>
                      </motion.a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* View All Projects CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-white/10 border border-white/20 rounded-full text-white font-medium hover:bg-white/20 transition-all duration-200"
          >
            View All Projects
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
