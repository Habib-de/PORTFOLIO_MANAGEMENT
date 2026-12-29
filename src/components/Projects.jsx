// src/components/Projects.jsx
import React from 'react';
import { motion } from 'framer-motion';
import {
  FaGithub,
  FaExternalLinkAlt,
  FaPlaneDeparture,
  FaTint,
  FaBroadcastTower,
  FaUsers,
  FaArrowRight,
  FaCheckCircle,
} from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: 'ManPower',
      tagline: 'SACCO & Chama Finance Platform',
      description:
        'A full-stack platform for savings groups, chamas and SACCOs in Kenya: contributions, loans, dividends, investments and meetings. Each group collects with its own M-Pesa setup, a Python ML engine scores loan applications before approval, and churn scoring helps admins step in early.',
      tech: ['Python', 'Machine Learning', 'NLP', 'M-Pesa'],
      live: 'https://manpowergroups.com',
      icon: <FaUsers />,
      color: 'from-indigo-500 to-blue-600',
      accent: 'blue',
      featured: true,
      features: [
        'M-Pesa STK Push per Group',
        'ML Loan Decisions',
        'Member Churn Prediction',
        'Contributions & Penalties',
        'Dividends & Investments',
        'Meetings & Role-Based Access',
      ],
    },
    {
      title: 'Sulultours',
      tagline: 'Tours & Travel Agency Management System',
      description:
        'A complete tours and travel agency management system handling bookings for both registered customers and guests, vehicle maintenance tracking, expense management, and compliance records — all in one system.',
      tech: ['React', 'Vite', 'TailwindCSS', 'Spring Boot', 'Java', 'Node.js'],
      github: 'https://github.com/Habib-de/Sulultours',
      live: 'https://sulultours.vercel.app',
      icon: <FaPlaneDeparture />,
      color: 'from-blue-500 to-cyan-500',
      accent: 'blue',
      features: [
        'Customer & Guest Bookings',
        'Vehicle Maintenance',
        'Expense Management',
        'Compliance Records',
      ],
    },
    {
      title: 'Kaafi Aqua',
      tagline: 'Water Refill Shop Management System',
      description:
        'A full-featured water refill shop management system with an integrated Point of Sale (POS), real-time sales tracking, inventory management, and customer records — designed for daily shop operations.',
      tech: ['React', 'Vite', 'TailwindCSS', 'Spring Boot', 'Java', 'Node.js'],
      github: 'https://github.com/Habib-de/Kaafi-Auqa',
      live: 'https://kaafi-auqa.vercel.app',
      icon: <FaTint />,
      color: 'from-cyan-500 to-blue-600',
      accent: 'cyan',
      features: [
        'Point of Sale (POS)',
        'Sales & Revenue Tracking',
        'Inventory Management',
        'Customer Records',
      ],
    },
    {
      title: 'Kulmiye FM',
      tagline: 'Radio Station Website',
      description:
        'Website for Kulmiye FM 90.9, a Garissa radio station offering news, education and entertainment in Somali, Swahili, English and Borana, with listen-live for its audience.',
      tech: [],
      live: 'https://www.kulmiyefmkenya.co.ke',
      icon: <FaBroadcastTower />,
      color: 'from-emerald-500 to-teal-600',
      accent: 'emerald',
      features: ['Listen Live', 'News & Education', 'Multilingual Audience'],
    },
  ];

  return (
    <section
      id="projects"
      className="py-16 md:py-20 bg-gradient-to-b from-gray-900 to-dark relative overflow-hidden"
    >
      {/* Background accents */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 -right-20 w-72 h-72 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-5 md:px-6 relative z-10">
        {/* ============ SECTION HEADER ============ */}
        <div className="text-center mb-10 md:mb-16">
          <span className="text-primary font-semibold text-xs md:text-sm uppercase tracking-wider">
            My Work
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 md:mt-4 mb-4 md:mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-lg max-w-2xl mx-auto">
            A selection of my work, from business management systems to websites
            for real organisations.{' '}
            <span className="text-primary font-medium">
              More projects on GitHub.
            </span>
          </p>
        </div>

        {/* ============ PROJECT CARDS GRID ============ */}
        <div className="grid lg:grid-cols-3 gap-5 md:gap-6 max-w-6xl mx-auto">
          {projects.map((project) => (
            <motion.article
  key={project.title}
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 0.6 }}
  whileHover={{ y: -8 }}
  className={`group relative bg-gradient-to-br from-gray-800/60 to-gray-900/60 rounded-xl md:rounded-2xl overflow-hidden border border-gray-700/50 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10 transition-[border-color,box-shadow] duration-300 flex flex-col ${project.featured ? 'lg:col-span-3' : ''}`}
>
              {/* ============ HEADER STRIP (compact) ============ */}
              <div
                className={`relative px-5 md:px-6 py-4 md:py-5 bg-gradient-to-r ${project.color} overflow-hidden flex-shrink-0`}
              >
                {/* Subtle texture overlay */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_20%,white,transparent_50%)]" />

                <div className="relative flex items-center justify-between gap-3">
                  {/* Icon + Title */}
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center text-white text-lg md:text-xl flex-shrink-0 border border-white/30">
                      {project.icon}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-lg md:text-2xl font-bold text-white truncate">
                        {project.title}
                      </h3>
                      <p className="text-[10px] md:text-xs text-white/80 uppercase tracking-wider">
                        {project.tagline}
                      </p>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-1.5 md:gap-2 flex-shrink-0">
                    {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 md:w-9 md:h-9 rounded-lg bg-black/30 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/50 transition-colors"
                      title="View Source"
                      aria-label={`${project.title} source code`}
                    >
                      <FaGithub size={14} className="md:hidden" />
                      <FaGithub size={16} className="hidden md:block" />
                    </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 md:w-9 md:h-9 rounded-lg bg-black/30 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/50 transition-colors"
                        title="Live Demo"
                        aria-label={`${project.title} live demo`}
                      >
                        <FaExternalLinkAlt size={12} className="md:hidden" />
                        <FaExternalLinkAlt size={14} className="hidden md:block" />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* ============ BODY (compact) ============ */}
              <div className="p-4 md:p-6 flex flex-col flex-1">
                {/* Description */}
                <p className="text-gray-400 text-xs md:text-sm leading-relaxed mb-4 line-clamp-3 md:line-clamp-none">
                  {project.description}
                </p>

                {/* Features grid — 2 cols on mobile, 2 cols on desktop */}
                <div className={project.features.length ? "mb-4" : "hidden"}>
                  <p className="text-[10px] md:text-xs text-gray-500 uppercase tracking-wider mb-2 font-semibold">
                    Key Features
                  </p>
                  <ul className={`grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1.5 md:gap-y-2 ${project.featured ? 'lg:grid-cols-3' : 'lg:grid-cols-1'}`}>
                    {project.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-center gap-1.5 text-[11px] md:text-xs text-gray-300"
                      >
                        <FaCheckCircle
                          className={`text-${project.accent}-400 text-[9px] md:text-[10px] flex-shrink-0`}
                        />
                        <span className="leading-tight">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className={project.tech.length ? "mt-auto pt-3 md:pt-4 border-t border-gray-700/50" : "hidden"}>
                  <p className="text-[10px] md:text-xs text-gray-500 uppercase tracking-wider mb-2 font-semibold">
                    Tech Stack
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 md:px-2.5 md:py-1 bg-gray-900/70 text-gray-400 rounded text-[10px] md:text-xs font-mono border border-gray-700/40"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
           </motion.article>
          ))}
        </div>

        {/* ============ VIEW MORE CTA ============ */}
        <div className="text-center mt-12 md:mt-16">
          <p className="text-gray-400 text-sm md:text-base mb-1">
            These are my{' '}
            <span className="text-white font-semibold">featured</span> projects.
          </p>
          <p className="text-gray-500 text-xs md:text-sm mb-5 md:mb-6">
            Browse{' '}
            <span className="text-primary font-semibold">30+ more</span>{' '}
            repositories and experiments on my GitHub.
          </p>
          <a
            href="https://github.com/Habib-de"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 md:gap-3 px-6 md:px-8 py-3 md:py-4 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-primary/25 hover:scale-105 transition-all duration-300 group text-sm md:text-base"
          >
            <FaGithub size={18} />
            View All Projects on GitHub
            <FaArrowRight className="group-hover:translate-x-1 transition-transform" size={14} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
