import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Star, Quote } from 'lucide-react';
import Logo from './Logo';

const Testimonials = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const testimonials = [
    {
      id: 1,
      name: 'DS',
      role: 'Beauty Brand Owner',
      company: 'DS Beauty Hairs & Co',
      content: 'Working with Kelvin was a game changer! His videography skills brought our brand story to life in ways we never imagined. The quality and creativity exceeded our expectations.',
      rating: 5,
      project: 'Brand Documentary'
    },
    {
      id: 2,
      name: 'Vickystargirl',
      role: 'Digital Marketing Manager',
      company: 'Tech Startup',
      content: 'We increased our conversions by 200% after Kelvin redesigned our website and created our marketing videos. His understanding of both design and user experience is exceptional.',
      rating: 5,
      project: 'Website Redesign & Video Campaign'
    },
    {
      id: 3,
      name: 'Michael Chen',
      role: 'CEO',
      company: '9JA KOKATOO',
      content: 'Kelvin\'s UI/UX design work transformed our mobile app completely. The user engagement increased by 150% and our app store ratings improved significantly. Highly recommended!',
      rating: 5,
      project: 'Mobile App UI/UX Design'
    },
    {
      id: 4,
      name: 'Sarah Johnson',
      role: 'Marketing Director',
      company: 'E-commerce Platform',
      content: 'The e-commerce platform Kelvin built for us is not just beautiful, it\'s incredibly functional. Our sales have tripled since launch. His attention to detail is remarkable.',
      rating: 5,
      project: 'E-commerce Development'
    },
    {
      id: 5,
      name: 'David Okafor',
      role: 'Founder',
      company: 'Fintech Startup',
      content: 'Kelvin\'s full-stack development skills are top-notch. He delivered our banking app on time and it\'s been running flawlessly. The security implementation is excellent.',
      rating: 5,
      project: 'Mobile Banking App'
    },
    {
      id: 6,
      name: 'Lisa Adebayo',
      role: 'Creative Director',
      company: 'Marketing Agency',
      content: 'Kelvin\'s product launch video was absolutely stunning. The motion graphics and storytelling captivated our audience and helped us achieve record engagement rates.',
      rating: 5,
      project: 'Product Launch Video'
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-black relative overflow-hidden">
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
            Client Testimonials
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Hear what clients say about working with me and the impact of our collaborations.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 50, rotate: index % 2 === 0 ? -2 : 2 }}
              animate={isInView ? { opacity: 1, y: 0, rotate: 0 } : { opacity: 0, y: 50, rotate: index % 2 === 0 ? -2 : 2 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10, rotate: 0, scale: 1.02 }}
              className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all duration-300 group"
            >
              {/* Quote Icon */}
              <div className="mb-6">
                <Quote className="w-8 h-8 text-red-500" />
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Content */}
              <p className="text-white/80 leading-relaxed mb-6 text-sm">
                "{testimonial.content}"
              </p>

              {/* Project Tag */}
              <div className="mb-6">
                <span className="inline-block px-3 py-1 bg-red-500/20 border border-red-500/30 rounded-full text-red-400 text-xs font-medium">
                  {testimonial.project}
                </span>
              </div>

              {/* Client Info */}
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <h4 className="text-white font-semibold">{testimonial.name}</h4>
                  <p className="text-white/60 text-sm">{testimonial.role}</p>
                  <p className="text-white/50 text-xs">{testimonial.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20"
        >
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-12">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-white mb-2">50+</div>
                <div className="text-white/70">Projects Completed</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-white mb-2">100%</div>
                <div className="text-white/70">Client Satisfaction</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-white mb-2">3+</div>
                <div className="text-white/70">Years Experience</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-white mb-2">24/7</div>
                <div className="text-white/70">Support Available</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-12">
            <h3 className="text-3xl font-bold text-white mb-4">
              Ready to Join These Success Stories?
            </h3>
            <p className="text-white/70 text-lg mb-8 max-w-2xl mx-auto">
              Let's work together to create something amazing that will make your business stand out from the competition.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-red-500 text-white font-medium rounded-full hover:bg-red-600 transition-all duration-200"
            >
              Start Your Project Today
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
