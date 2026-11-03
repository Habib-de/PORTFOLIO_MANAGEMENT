// src/components/About.jsx
import React from 'react';
import { motion } from 'framer-motion';
import {
  FaCode, FaBrain, FaCloud,
  FaHeart, FaRocket, FaAward,
  FaGithub, FaLinkedin, FaTwitter, FaEnvelope,
  FaUniversity, FaLaptopCode
} from 'react-icons/fa';

const About = () => {
  const education = [
    {
      degree: "BSc in Computer Science",
      institution: "University of Nairobi",
      description: "Graduated with focus on Software Engineering, AI/ML, and Database Systems",
      achievements: [
        "First Class Honors",
        "Specialized in Machine Learning & AI",
        "Thesis: 'AI-Powered Web Applications'"
      ],
      icon: <FaUniversity />,
      color: "from-blue-500 to-cyan-500"
    }
  ];

  const academicSkills = [
    { name: 'Data Structures & Algorithms', level: 95, icon: <FaLaptopCode />, color: 'text-blue-400' },
    { name: 'Database Management', level: 90, icon: <FaCode />, color: 'text-green-400' },
    { name: 'Machine Learning', level: 85, icon: <FaBrain />, color: 'text-purple-400' },
    { name: 'Software Engineering', level: 92, icon: <FaCode />, color: 'text-orange-400' },
    { name: 'Computer Networks', level: 80, icon: <FaCloud />, color: 'text-yellow-400' },
    { name: 'Operating Systems', level: 85, icon: <FaLaptopCode />, color: 'text-pink-400' }
  ];

  const expertiseAreas = [
    {
      title: 'Full-Stack Development',
      icon: <FaCode />,
      color: 'from-blue-500 to-cyan-500',
      description: 'Building scalable web applications with modern frameworks',
      skills: ['React', 'Node.js', 'MongoDB', 'MySql', 'Express.js'],
      academic: 'Software Engineering, Web Technologies'
    },
    {
      title: 'AI & Machine Learning',
      icon: <FaBrain />,
      color: 'from-purple-500 to-pink-500',
      description: 'Integrating ML models into production applications',
      skills: ['TensorFlow', 'Python', 'Data Science', 'NLP'],
      academic: 'Machine Learning, Data Mining, Neural Networks'
    },
    {
      title: 'System Design',
      icon: <FaCode />,
      color: 'from-green-500 to-emerald-500',
      description: 'Designing scalable, distributed systems',
      skills: ['System Architecture', 'Design Patterns', 'Microservices'],
      academic: 'Software Architecture, Distributed Systems'
    },
    {
      title: 'DevOps & Cloud',
      icon: <FaCloud />,
      color: 'from-orange-500 to-red-500',
      description: 'Ensuring smooth deployment and scalability',
      skills: ['Docker', 'AWS', 'CI/CD', 'Kubernetes'],
      academic: 'Cloud Computing, Network Security'
    }
  ];

  const stats = [
    { label: 'CS Degree', value: 'BSc Honors', icon: <FaUniversity />, color: 'from-blue-500 to-cyan-500' },
    { label: 'Projects Built', value: '30+', icon: <FaRocket />, color: 'from-purple-500 to-pink-500' },
    { label: 'Technologies', value: '20+', icon: <FaCode />, color: 'from-green-500 to-emerald-500' },
    { label: 'Certifications', value: '5+', icon: <FaAward />, color: 'from-orange-500 to-red-500' }
  ];

  return (
    <section
      id="about"
      className="py-20 bg-gradient-to-b from-gray-900 to-dark relative overflow-hidden"
    >
      {/* Subtle single-glow background (reduced from 2 noisy blurs) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10 space-y-16">
        {/* ==================== HEADER ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Background
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
            About{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">
              Me
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Computer Science graduate passionate about building intelligent solutions that bridge
            academic knowledge with real-world applications.
          </p>
        </motion.div>

        {/* ==================== COMPACT STATS STRIP ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="group relative bg-gray-800/40 backdrop-blur-sm rounded-xl px-5 py-4 border border-gray-700/50 hover:border-primary/40 hover:bg-gray-800/60 transition-all duration-300"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center text-white flex-shrink-0`}
                >
                  {stat.icon}
                </div>
                <div className="min-w-0">
                  <div className="text-lg font-bold text-white leading-tight truncate">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-400 truncate">{stat.label}</div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* ==================== EDUCATION CARD (Full Width) ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center text-white">
              <FaUniversity />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-white">
              Computer Science Degree
            </h3>
          </div>

          {education.map((edu) => (
            <div
              key={edu.degree}
              className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl p-6 md:p-8 border border-gray-700/50"
            >
              <div className="flex flex-col sm:flex-row items-start gap-4 mb-6">
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-r ${edu.color} flex items-center justify-center text-white text-xl flex-shrink-0`}
                >
                  {edu.icon}
                </div>
                <div>
                  <h4 className="text-xl md:text-2xl font-bold text-white">
                    {edu.degree}
                  </h4>
                  <p className="text-blue-400 font-semibold text-sm md:text-base">
                    {edu.institution}
                  </p>
                </div>
              </div>

              <p className="text-gray-300 mb-5 text-sm md:text-base">
                {edu.description}
              </p>

              <div className="grid sm:grid-cols-3 gap-3">
                {edu.achievements.map((achievement, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 text-gray-300 text-sm bg-gray-900/50 rounded-lg px-3 py-2 border border-gray-700/30"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 flex-shrink-0" />
                    <span>{achievement}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        {/* ==================== EXPERTISE AREAS (2x2 Grid) ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
              Applying Computer Science
            </h3>
            <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
              My computer science education provides the theoretical foundation for building
              robust, efficient, and scalable applications.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {expertiseAreas.map((area) => (
              <div
                key={area.title}
                className="group bg-gray-800/40 backdrop-blur-sm rounded-xl p-5 border border-gray-700/50 hover:border-primary/40 hover:bg-gray-800/60 transition-all duration-300"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div
                    className={`w-10 h-10 rounded-lg bg-gradient-to-r ${area.color} flex items-center justify-center text-white flex-shrink-0`}
                  >
                    {area.icon}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-base md:text-lg font-bold text-white">
                      {area.title}
                    </h4>
                    <p className="text-gray-400 text-xs md:text-sm">
                      {area.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-3">
                  {area.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-0.5 bg-gray-700/50 text-gray-300 rounded-md text-[11px]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="text-[11px] text-blue-400 border-t border-gray-700/40 pt-2">
                  <span className="font-semibold">Academic:</span> {area.academic}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ==================== ACADEMIC STRENGTHS (Compact 2-col) ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h3 className="text-2xl font-bold text-white mb-6 text-center">
            Core Academic Strengths
          </h3>

          <div className="grid sm:grid-cols-2 gap-4">
            {academicSkills.map((skill) => (
              <div
                key={skill.name}
                className="bg-gray-800/40 backdrop-blur-sm rounded-lg p-4 border border-gray-700/50"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className={`${skill.color} text-sm flex-shrink-0`}>
                      {skill.icon}
                    </span>
                    <span className="text-white text-sm font-medium truncate">
                      {skill.name}
                    </span>
                  </div>
                  <span className="text-gray-400 text-xs flex-shrink-0 ml-2">
                    {skill.level}%
                  </span>
                </div>
                <div className="h-1.5 bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1 }}
                    viewport={{ once: true }}
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ==================== QUICK FACTS (Simplified) ==================== */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-gray-700/50">
            {/* Header row */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-yellow-500 to-orange-500 flex items-center justify-center text-white">
                <FaHeart />
              </div>
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-white">
                  Quick Facts
                </h3>
                <p className="text-gray-400 text-sm">
                  A snapshot of my academic background and professional journey.
                </p>
              </div>
            </div>

            {/* Facts Grid — 3 cols on desktop */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
              {[
                { label: 'Degree', value: 'BSc Computer Science (Honors)', icon: '🎓' },
                { label: 'Specialization', value: 'Software Engineering & AI', icon: '🤖' },
                { label: 'Experience', value: '5+ Years Coding', icon: '💻' },
                { label: 'Location', value: 'Nairobi, Kenya', icon: '📍' },
                { label: 'Availability', value: 'Open for Opportunities', icon: '✅' },
                { label: 'Languages', value: 'JavaScript, Python, Java, C++', icon: '🔤' },
              ].map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-center gap-3 bg-gray-900/40 hover:bg-gray-800/60 p-3 rounded-lg border border-gray-700/30 transition-all duration-300"
                >
                  <div className="w-8 h-8 rounded-md bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center flex-shrink-0">
                    <span className="text-base">{fact.icon}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-gray-500 text-[11px] uppercase tracking-wide">
                      {fact.label}
                    </p>
                    <p className="text-white text-xs md:text-sm font-medium truncate">
                      {fact.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom row: Quote + Socials (was cramped, now clean) */}
            <div className="flex flex-col md:flex-row items-center gap-4 pt-6 border-t border-gray-700/50">
              <div className="flex-1 w-full p-4 bg-gradient-to-r from-blue-500/10 to-green-500/10 rounded-xl border border-blue-500/20">
                <p className="text-gray-300 italic text-center text-sm">
                  "Bridging computer science theory with practical, real-world applications."
                </p>
              </div>

              <div className="flex gap-2">
                {[
                  { icon: <FaGithub />, url: "https://github.com/Habib-de", label: "GitHub" },
                  { icon: <FaLinkedin />, url: "https://www.linkedin.com/in/ahmed-muhamed-5b37a5184", label: "LinkedIn" },
                  { icon: <FaTwitter />, url: "https://x.com/xabiiib0790", label: "Twitter" },
                  { icon: <FaEnvelope />, url: "mailto:xabiiib0790@gmail.com", label: "Email" },
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="p-2.5 bg-gray-700/50 rounded-lg hover:bg-primary/20 hover:scale-110 transition-all duration-300"
                  >
                    <div className="text-white text-base">{social.icon}</div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;