import React from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { experiences } from '@/data/portfolio';

const AboutSection: React.FC = () => {
  const { isVisible, ref } = useScrollAnimation(0.2);

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="space-y-16">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center space-y-4"
          >
            <h2 className="text-4xl md:text-5xl font-bold neon-text">About Me</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Passionate developer with a love for creating innovative solutions
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Profile Image and Bio */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-8"
            >
              <div className="relative">
                <div className="w-80 h-80 mx-auto lg:mx-0 relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full blur-xl opacity-30 animate-pulse"></div>
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face"
                    alt="John Doe"
                    className="relative w-full h-full object-cover rounded-full glass-card border-4 border-primary-500/30"
                  />
                </div>
              </div>

              <div className="space-y-6 text-gray-300 leading-relaxed">
                <p className="text-lg">
                  Hello! I'm John, a passionate full-stack developer with over 6 years of experience 
                  creating digital solutions that make a difference. I specialize in modern web 
                  technologies and love turning complex problems into simple, beautiful designs.
                </p>
                <p className="text-lg">
                  When I'm not coding, you can find me exploring new technologies, contributing to 
                  open-source projects, or sharing knowledge with the developer community. I believe 
                  in continuous learning and staying up-to-date with the latest industry trends.
                </p>
                <p className="text-lg">
                  My goal is to create applications that not only function flawlessly but also 
                  provide exceptional user experiences that users love to interact with.
                </p>
              </div>
            </motion.div>

            {/* Experience Timeline */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-8"
            >
              <h3 className="text-2xl font-bold text-white mb-8">Career Journey</h3>
              <div className="space-y-6">
                {experiences.map((exp, index) => (
                  <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={isVisible ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                    className="relative"
                  >
                    <div className="glass-card p-6 hover:bg-white/15 transition-all duration-300">
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0">
                          <div className={`w-4 h-4 rounded-full ${
                            exp.current ? 'bg-primary-500 animate-pulse' : 'bg-gray-400'
                          }`}></div>
                        </div>
                        <div className="flex-1 space-y-2">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                            <h4 className="text-lg font-semibold text-white">{exp.title}</h4>
                            <span className="text-sm text-primary-400 font-medium">{exp.period}</span>
                          </div>
                          <p className="text-primary-300 font-medium">{exp.company}</p>
                          <p className="text-gray-400 text-sm leading-relaxed">{exp.description}</p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Timeline line */}
                    {index < experiences.length - 1 && (
                      <div className="absolute left-6 top-16 w-0.5 h-6 bg-gradient-to-b from-primary-500 to-transparent"></div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;