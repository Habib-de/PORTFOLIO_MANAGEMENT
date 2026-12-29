// src/components/Hero.jsx
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaGithub, FaLinkedin, FaTwitter,
  FaCode, FaBrain, FaDatabase
} from 'react-icons/fa';
import LanyardBadge from './LanyardBadge';

const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const roles = [
    'Software Engineer',
    'Full-Stack Developer',
    'Backend Systems Engineer',
    'CS Graduate',
    'Problem Solver'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-gradient-to-br from-dark via-gray-900 to-dark pt-16 lg:pt-20 overflow-hidden"
    >
      {/* Background Elements — softer, smaller, no overflow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 -left-32 w-80 h-80 md:w-96 md:h-96 bg-primary/15 rounded-full blur-3xl" />
        <div className="absolute bottom-20 -right-32 w-80 h-80 md:w-96 md:h-96 bg-secondary/15 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-4 lg:gap-20 items-center pb-10 lg:pb-0">

          {/* ==================== LEFT CONTENT ==================== */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6 md:space-y-8 pt-6 lg:pt-12 text-center lg:text-left"
          >
            {/* Greeting Badge — content unchanged */}
            <div className="inline-flex items-center gap-2 px-4 py-2 md:px-5 md:py-2.5 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-full border border-primary/30">
              <span className="w-2 h-2 md:w-2.5 md:h-2.5 bg-green-400 rounded-full animate-pulse" />
              <span className="text-primary font-semibold text-xs md:text-sm">
                👋 Hello, I'm
              </span>
            </div>

            {/* Name — fixed mobile overflow, content unchanged */}
            <div>
              <motion.h1
  animate={{ backgroundPosition: ['0% 50%', '200% 50%'] }}
  transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
  className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_auto] bg-clip-text text-transparent"
>
  Abib Ahmed
</motion.h1>
              <div className="h-1 w-20 md:w-24 bg-gradient-to-r from-primary to-secondary rounded-full mt-4 mx-auto lg:mx-0" />
            </div>

            {/* Animated Role — flex-wrap prevents mobile overflow */}
            <div className="min-h-[3rem] md:min-h-[4rem] flex items-center justify-center lg:justify-start">
              <h2 className="text-xl sm:text-2xl md:text-3xl text-gray-300 flex items-center gap-2 flex-wrap justify-center lg:justify-start">
                <span>I'm a</span>
                <motion.span
                  key={roles[currentIndex]}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                  className="text-secondary font-bold"
                >
                  {roles[currentIndex]}
                </motion.span>
              </h2>
            </div>

            {/* Description — content unchanged, just tighter line-height */}
            <p className="text-base md:text-lg text-gray-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Computer Science graduate passionate about building intelligent
              web applications that combine modern design with machine learning
              capabilities. I create seamless user experiences powered by
              cutting-edge technology.
            </p>

            {/* CTA Buttons — same 2 buttons, better mobile sizing */}
            <div className="flex flex-wrap gap-3 md:gap-4 pt-2 justify-center lg:justify-start">
              <motion.a
  href="#projects"
  animate={{
    boxShadow: [
      '0 0 0 0 rgba(59,130,246,0.7)',
      '0 0 0 16px rgba(59,130,246,0)',
    ],
  }}
  transition={{ duration: 1.8, repeat: Infinity }}
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="group px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl flex items-center gap-2 text-sm md:text-base"
>
  View My Work
  <span className="group-hover:translate-x-1 transition-transform">→</span>
</motion.a>
              <a
                href="#contact"
                className="px-6 md:px-8 py-3 md:py-4 border-2 border-primary text-primary font-semibold rounded-xl hover:bg-primary/10 transition-all duration-300 text-sm md:text-base"
              >
                Contact Me
              </a>
            </div>

            {/* Social Links — tighter on mobile */}
            <div className="flex items-center gap-4 md:gap-6 pt-2 justify-center lg:justify-start">
              <span className="text-gray-500 text-xs md:text-sm uppercase tracking-wider">
                Connect
              </span>
              <div className="h-px w-8 md:w-12 bg-gradient-to-r from-primary to-secondary" />
              <div className="flex gap-2 md:gap-3">
                <a
                  href="https://github.com/Habib-de"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2.5 md:p-3 bg-gray-800/50 rounded-xl hover:bg-primary/20 hover:scale-110 transition-all duration-300"
                >
                  <FaGithub className="text-white text-lg md:text-xl" />
                </a>
                <a
                  href="https://www.linkedin.com/in/ahmed-muhamed-5b37a5184"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2.5 md:p-3 bg-gray-800/50 rounded-xl hover:bg-primary/20 hover:scale-110 transition-all duration-300"
                >
                  <FaLinkedin className="text-white text-lg md:text-xl" />
                </a>
                <a
                  href="https://x.com/xabiiib0790"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                  className="p-2.5 md:p-3 bg-gray-800/50 rounded-xl hover:bg-primary/20 hover:scale-110 transition-all duration-300"
                >
                  <FaTwitter className="text-white text-lg md:text-xl" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* ==================== RIGHT CONTENT — ID Badge ==================== */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative order-first lg:order-none lg:-mt-20"
          >
            <LanyardBadge />
          </motion.div>
        </div>

        {/* Scroll Indicator — smaller on mobile */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="hidden lg:block absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <a
            href="#about"
            className="flex flex-col items-center gap-2 md:gap-3 group"
            aria-label="Scroll to About"
          >
            <span className="text-gray-500 text-[10px] md:text-sm uppercase tracking-wider group-hover:text-primary transition-colors">
              Scroll
            </span>
            <div className="w-5 h-8 md:w-6 md:h-10 border-2 border-gray-600 rounded-full flex justify-center group-hover:border-primary transition-colors">
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="w-1.5 h-3 bg-primary rounded-full mt-2"
              />
            </div>
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
