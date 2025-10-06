import React from 'react';
import { motion } from 'framer-motion';
import { GitHubIcon, LinkedInIcon, TwitterIcon } from '@/components/icons';

const Footer: React.FC = () => {
  const socialLinks = [
    {
      name: 'GitHub',
      href: 'https://github.com/johndoe',
      icon: GitHubIcon,
    },
    {
      name: 'LinkedIn',
      href: 'https://linkedin.com/in/johndoe',
      icon: LinkedInIcon,
    },
    {
      name: 'Twitter',
      href: 'https://twitter.com/johndoe',
      icon: TwitterIcon,
    },
  ];

  return (
    <footer className="glass-card border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center space-y-8">
          {/* Social Links */}
          <div className="flex space-x-6">
            {socialLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ scale: 1.1, y: -2 }}
                className="text-gray-400 hover:text-primary-400 transition-colors duration-200"
                aria-label={link.name}
              >
                <link.icon className="w-6 h-6" />
              </motion.a>
            ))}
          </div>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center text-gray-400 text-sm"
          >
            <p>&copy; {new Date().getFullYear()} John Doe. All rights reserved.</p>
            <p className="mt-1">Built with React, TypeScript, and Tailwind CSS</p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;