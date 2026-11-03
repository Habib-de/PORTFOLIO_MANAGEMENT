// src/components/Projects.jsx
import React from 'react';
import {
  FaGithub,
  FaExternalLinkAlt,
  FaPlaneDeparture,
  FaTint,
  FaArrowRight,
} from 'react-icons/fa';

const Projects = () => {
  // ============================================================
  // 👉 UPDATE `github` and `live` URLs with your real repo/live links
  // ============================================================
  const projects = [
    {
      title: 'Sulultours',
      tagline: 'Tours & Travel Agency Management System',
      description:
        'A complete tours and travel agency management system handling bookings for both registered customers and guests, vehicle maintenance tracking, expense management, and compliance records — all in one system.',
      longDescription:
        'Sulultours is a full-stack agency management platform built for a real tour operator. It supports dual booking flows (registered customers + guest bookings), tracks vehicle maintenance schedules, manages operational expenses, and keeps compliance documentation organized. Built with a React + Vite frontend, styled with Tailwind, and powered by a Spring Boot (Java) backend with a Node.js support layer.',
      tech: ['React', 'Vite', 'TailwindCSS', 'Spring Boot', 'Java', 'Node.js'],
      github: 'https://github.com/Habib-de/Sulultours',
      // ⬇️ Add your live URL when deployed, or DELETE this line
      live: 'https://sulultours.vercel.app',
      icon: <FaPlaneDeparture />,
      color: 'from-blue-500 to-cyan-500',
      emoji: '✈️',
      features: [
        'Customer & Guest Bookings',
        'Vehicle Maintenance',
        'Expense Management',
        'Compliance Records',
      ],
    },
    {
      title: 'Kaafi Auqa',
      tagline: 'Water Refill Shop Management System',
      description:
        'A full-featured water refill shop management system with an integrated Point of Sale (POS), real-time sales tracking, inventory management, and customer records — designed for daily shop operations.',
      longDescription:
        'Kaafi Auqa is a management system built specifically for water refill shops. It includes a fast POS interface for walk-in sales, tracks daily revenue and refill inventory in real time, and manages customer subscriptions and records. Built with React + Vite + TailwindCSS on the frontend, backed by Spring Boot (Java) and a Node.js service layer.',
      tech: ['React', 'Vite', 'TailwindCSS', 'Spring Boot', 'Java', 'Node.js'],
      github: 'https://github.com/Habib-de/Kaafi-Auqa',
      // ⬇️ Add your live URL when deployed, or DELETE this line
      live: 'https://kaafi-auqa.vercel.app',
      icon: <FaTint />,
      color: 'from-cyan-500 to-blue-600',
      emoji: '💧',
      features: [
        'Point of Sale (POS)',
        'Sales & Revenue Tracking',
        'Inventory Management',
        'Customer Records',
      ],
    },
  ];

  return (
    <section
      id="projects"
      className="py-20 bg-gradient-to-b from-gray-900 to-dark relative overflow-hidden"
    >
      {/* Background accents */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 -right-20 w-72 h-72 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            My Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Two full-stack management systems built to solve real-world business
            problems — from travel agency operations to daily shop sales.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group relative bg-gray-800/50 rounded-2xl overflow-hidden border border-gray-700/50 hover:border-primary/50 hover:scale-[1.02] transition-all duration-500 flex flex-col"
            >
              {/* Header Graphic */}
              <div className="relative h-48 overflow-hidden flex-shrink-0">
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-25 group-hover:opacity-40 transition-opacity duration-500`}
                />
                <div
                  className={`absolute -top-16 -right-16 w-40 h-40 bg-gradient-to-br ${project.color} rounded-full blur-3xl opacity-60`}
                />
                <div
                  className={`absolute -bottom-16 -left-16 w-40 h-40 bg-gradient-to-br ${project.color} rounded-full blur-3xl opacity-60`}
                />

                {/* Icon Centerpiece */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div
                    className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${project.color} flex items-center justify-center text-white text-3xl shadow-xl group-hover:scale-110 transition-transform duration-500`}
                  >
                    {project.icon}
                  </div>
                  <span className="mt-3 text-xs uppercase tracking-widest text-white/70 text-center px-4">
                    {project.tagline}
                  </span>
                </div>

                {/* Tech Peek on Hover */}
                <div className="absolute inset-x-0 bottom-0 p-4 flex flex-wrap gap-2 justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  {project.tech.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 bg-black/40 backdrop-blur-md rounded-full text-xs text-white border border-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Body */}
              <div className="p-8 flex flex-col flex-1">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl font-bold text-white">
                    {project.title}
                  </h3>
                  <div className="flex gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 bg-gray-700/50 rounded-xl hover:bg-primary/20 hover:text-primary transition-colors"
                      title="View Source Code"
                      aria-label={`${project.title} source code`}
                    >
                      <FaGithub className="text-gray-300" />
                    </a>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 bg-gray-700/50 rounded-xl hover:bg-primary/20 hover:text-primary transition-colors"
                        title="Live Demo"
                        aria-label={`${project.title} live demo`}
                      >
                        <FaExternalLinkAlt className="text-gray-300" />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-gray-400 mb-4 flex-1 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Features */}
                <div className="mb-4">
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">
                    Key Features
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.features.map((f) => (
                      <span
                        key={f}
                        className="px-3 py-1 bg-gray-700/50 text-gray-300 rounded-full text-xs border border-gray-600/50"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="pt-4 border-t border-gray-700/50">
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">
                    Tech Stack
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 bg-gray-900/70 text-gray-400 rounded-md text-xs font-mono"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View More on GitHub */}
        <div className="text-center mt-16">
          <p className="text-gray-500 text-sm mb-4">
            Want to see more? Browse all my repositories and experiments.
          </p>
          <a
            href="https://github.com/Habib-de"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl hover:shadow-2xl hover:shadow-primary/25 transition-all duration-300 group"
          >
            <FaGithub size={20} />
            View More on GitHub
            <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;