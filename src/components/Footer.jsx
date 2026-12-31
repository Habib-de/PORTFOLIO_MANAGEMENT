// src/components/Footer.jsx
import React from 'react';
import { motion } from 'framer-motion';
import {
  FaGithub, FaLinkedin, FaTwitter, FaEnvelope,
  FaArrowUp, FaArrowRight, FaMapMarkerAlt, FaPhone, FaRegCopyright,
} from 'react-icons/fa';

const EMAIL = 'xabiiib0790@gmail.com';

const quickLinks = ['Home', 'About', 'Skills', 'Projects', 'Contact'];

const socialLinks = [
  { icon: <FaGithub />, url: 'https://github.com/Habib-de', name: 'GitHub' },
  { icon: <FaLinkedin />, url: 'https://www.linkedin.com/in/ahmed-muhamed-5b37a5184', name: 'LinkedIn' },
  { icon: <FaTwitter />, url: 'https://x.com/xabiiib0790', name: 'Twitter/X' },
];

const contactInfo = [
  { icon: <FaMapMarkerAlt />, text: 'Nairobi, Kenya' },
  { icon: <FaPhone />, text: '+254 741 848 348', href: 'tel:+254741848348' },
  { icon: <FaEnvelope />, text: EMAIL, href: `mailto:${EMAIL}` },
];

const Heading = ({ children }) => (
  <h4 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
    <span className="w-1 h-5 bg-gradient-to-b from-primary to-secondary rounded-full" />
    {children}
  </h4>
);

const Footer = () => {
  const currentYear = Math.max(new Date().getFullYear(), 2027);

  return (
    <footer className="relative bg-gradient-to-b from-gray-900 to-dark overflow-hidden">
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Attention banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="py-14 md:py-20 text-center border-b border-gray-800"
        >
          <p className="inline-flex items-center gap-2 text-sm text-green-400 mb-5">
            <span className="relative flex w-2.5 h-2.5">
              <span className="absolute inline-flex w-full h-full rounded-full bg-green-400 opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex w-2.5 h-2.5 rounded-full bg-green-400" />
            </span>
            Open to opportunities in 2027
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-8">
            Got an idea?{' '}
            <span className="block bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Let’s ship it.
            </span>
          </h2>
          <a
            href={`mailto:${EMAIL}`}
            className="group inline-flex items-center justify-center gap-3 w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-semibold shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/50 transition-shadow"
          >
            Email me
            <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>

        {/* Columns */}
        <div className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1.5fr]">
          <div className="md:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-4 mb-4">
              <div className="shrink-0 rounded-full p-1 bg-gradient-to-br from-primary to-secondary">
                <img
                  src="/images/profile 1.png"
                  alt="Abib Ahmed"
                  className="w-16 h-16 rounded-full object-cover object-top bg-white"
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Abib Ahmed</h3>
                <p className="text-sm text-gray-400">Software Engineer</p>
              </div>
            </div>
            <p className="text-gray-400 max-w-sm mb-5">
              CS graduate building full-stack and AI/ML solutions for real-world problems.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="p-3 rounded-xl bg-gray-800/60 text-white text-lg hover:bg-primary transition-colors"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <Heading>Quick Links</Heading>
            <ul className="space-y-3">
              {quickLinks.map((name) => (
                <li key={name}>
                  <a
                    href={`#${name.toLowerCase()}`}
                    className="inline-block text-gray-400 hover:text-white hover:translate-x-2 transition-all"
                  >
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact, where Tech Stack was */}
          <div>
            <Heading>Contact</Heading>
            <ul className="space-y-4">
              {contactInfo.map(({ icon, text, href }) => {
                const Tag = href ? 'a' : 'div';
                return (
                  <li key={text}>
                    <Tag
                      href={href}
                      className={`group flex items-center gap-3 text-sm text-gray-400 ${href ? 'hover:text-white' : ''}`}
                    >
                      <span className="shrink-0 p-2.5 rounded-lg bg-gray-800/60 group-hover:bg-primary/20">
                        {icon}
                      </span>
                      <span className="min-w-0 break-all">{text}</span>
                    </Tag>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex justify-between items-center gap-4 py-6 border-t border-gray-800">
          <p className="flex items-center gap-2 text-gray-400 text-sm">
            <FaRegCopyright />
            {currentYear} Abib Ahmed. All rights reserved.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            className="p-3 rounded-xl bg-gray-800/60 text-gray-400 hover:text-white hover:bg-primary transition-colors"
          >
            <FaArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
