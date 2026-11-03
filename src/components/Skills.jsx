// src/components/Skills.jsx
import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import {
  // Frontend
  FaReact, FaJs, FaHtml5, FaCss3,
  // Backend
  FaNodeJs, FaPython, FaJava,
  // Tools & Cloud
  FaGit, FaGithub, FaDocker, FaAws, FaFigma,
  FaTerminal,
  // Nav arrows
  FaChevronLeft, FaChevronRight,
} from 'react-icons/fa';
import {
  SiVite, SiTailwindcss, SiTypescript, SiFramer,
  SiSpringboot, SiExpress, SiMysql, SiMongodb,
  SiTensorflow, SiPostman,
  SiVercel, SiIntellijidea,
} from 'react-icons/si';

/* ============================================================
   MARQUEE ROW COMPONENT
   ============================================================ */
const MarqueeRow = ({ items, direction = 'left', speed = 40 }) => {
  const scrollerRef = useRef(null);
  const duplicated = [...items, ...items];

  const nudge = (dir) => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = 240;
    el.scrollBy({ left: dir === 'right' ? amount : -amount, behavior: 'smooth' });
  };

  const animationClass = direction === 'left' ? 'marquee-left' : 'marquee-right';

  return (
    <div className="group relative">
      {/* Left arrow */}
      <button
        onClick={() => nudge('left')}
        className="hidden md:flex absolute left-2 top-1/2 -translate-y-1/2 z-20 items-center justify-center w-10 h-10 rounded-full bg-gray-900/80 border border-gray-700 text-white opacity-0 group-hover:opacity-100 hover:bg-primary/30 hover:border-primary/50 transition-all duration-300 backdrop-blur-sm"
        aria-label="Scroll left"
      >
        <FaChevronLeft size={14} />
      </button>

      {/* Right arrow */}
      <button
        onClick={() => nudge('right')}
        className="hidden md:flex absolute right-2 top-1/2 -translate-y-1/2 z-20 items-center justify-center w-10 h-10 rounded-full bg-gray-900/80 border border-gray-700 text-white opacity-0 group-hover:opacity-100 hover:bg-primary/30 hover:border-primary/50 transition-all duration-300 backdrop-blur-sm"
        aria-label="Scroll right"
      >
        <FaChevronRight size={14} />
      </button>

      {/* Fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-dark to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-dark to-transparent z-10" />

      {/* Scroller */}
      <div
        ref={scrollerRef}
        className="overflow-hidden py-3"
        style={{
          maskImage:
            'linear-gradient(90deg, transparent, black 5%, black 95%, transparent)',
          WebkitMaskImage:
            'linear-gradient(90deg, transparent, black 5%, black 95%, transparent)',
        }}
      >
        <div
          className={`flex gap-4 w-max ${animationClass}`}
          style={{ animationDuration: `${speed}s` }}
        >
          {duplicated.map((tech, i) => (
            <div
              key={`${tech.name}-${i}`}
              className="flex-shrink-0 flex items-center gap-3 px-5 py-3 bg-gray-800/60 backdrop-blur-sm border border-gray-700/60 rounded-xl hover:border-primary/50 hover:bg-gray-800/90 transition-all duration-300 group/pill cursor-default"
            >
              <span className={`text-2xl ${tech.color} group-hover/pill:scale-110 transition-transform`}>
                {tech.icon}
              </span>
              <span className="text-sm font-medium text-gray-200 whitespace-nowrap">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ============================================================
   MAIN SKILLS SECTION
   ============================================================ */
const Skills = () => {
  const frontendSkills = [
    { name: 'React', icon: <FaReact />, color: 'text-cyan-400' },
    { name: 'Vite', icon: <SiVite />, color: 'text-purple-400' },
    { name: 'JavaScript', icon: <FaJs />, color: 'text-yellow-400' },
    { name: 'TypeScript', icon: <SiTypescript />, color: 'text-blue-400' },
    { name: 'TailwindCSS', icon: <SiTailwindcss />, color: 'text-cyan-400' },
    { name: 'HTML5', icon: <FaHtml5 />, color: 'text-orange-500' },
    { name: 'CSS3', icon: <FaCss3 />, color: 'text-blue-400' },
    { name: 'Framer Motion', icon: <SiFramer />, color: 'text-purple-400' },
  ];

  const backendSkills = [
    { name: 'Java', icon: <FaJava />, color: 'text-red-400' },
    { name: 'Spring Boot', icon: <SiSpringboot />, color: 'text-green-400' },
    { name: 'Node.js', icon: <FaNodeJs />, color: 'text-green-500' },
    { name: 'Express', icon: <SiExpress />, color: 'text-gray-300' },
    { name: 'Python', icon: <FaPython />, color: 'text-yellow-400' },
    { name: 'REST APIs', icon: <FaTerminal />, color: 'text-emerald-400' },
    { name: 'MySQL', icon: <SiMysql />, color: 'text-blue-400' },
    { name: 'MongoDB', icon: <SiMongodb />, color: 'text-green-400' },
  ];

  const toolsSkills = [
    { name: 'Git', icon: <FaGit />, color: 'text-orange-500' },
    { name: 'GitHub', icon: <FaGithub />, color: 'text-gray-200' },
    { name: 'Docker', icon: <FaDocker />, color: 'text-blue-400' },
    { name: 'AWS', icon: <FaAws />, color: 'text-yellow-500' },
    { name: 'Postman', icon: <SiPostman />, color: 'text-orange-400' },
    { name: 'Figma', icon: <FaFigma />, color: 'text-purple-400' },
    { name: 'IntelliJ', icon: <SiIntellijidea />, color: 'text-pink-400' },
    { name: 'Vercel', icon: <SiVercel />, color: 'text-gray-200' },
    { name: 'TensorFlow', icon: <SiTensorflow />, color: 'text-orange-400' },
  ];

  const stats = [
    { label: 'Years Coding', value: '5+', icon: '🚀' },
    { label: 'Projects Built', value: '30+', icon: '💻' },
    { label: 'Technologies', value: '20+', icon: '🔧' },
    { label: 'BSc CS', value: 'First Class', icon: '🎓' },
  ];

  return (
    <section
      id="skills"
      className="py-20 bg-gradient-to-b from-dark to-gray-900 relative overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            Expertise
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            The tools and technologies I use to build modern, scalable full-stack
            applications — from UI to database.
          </p>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-4xl mx-auto"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-5 text-center border border-gray-700/50 hover:border-primary/50 transition-all duration-300 group"
            >
              <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <div className="text-2xl font-bold text-white mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-gray-400 uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Marquee Rows */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="space-y-4 max-w-6xl mx-auto"
        >
          <div>
            <p className="text-xs uppercase tracking-widest text-gray-500 mb-2 pl-1">
              Frontend
            </p>
            <MarqueeRow items={frontendSkills} direction="left" speed={35} />
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-gray-500 mb-2 pl-1">
              Backend & Databases
            </p>
            <MarqueeRow items={backendSkills} direction="right" speed={40} />
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-gray-500 mb-2 pl-1">
              Tools & Cloud
            </p>
            <MarqueeRow items={toolsSkills} direction="left" speed={45} />
          </div>
        </motion.div>

        {/* Closing Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center text-gray-500 text-sm mt-12 max-w-xl mx-auto"
        >
          {/* Always learning — currently exploring{' '}
          <span className="text-secondary font-medium">MLOps</span> and{' '}
          <span className="text-primary font-medium">distributed systems</span>. */}
        </motion.p>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes marquee-left {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0); }
        }
        .marquee-left  { animation: marquee-left  linear infinite; }
        .marquee-right { animation: marquee-right linear infinite; }

        .group:hover .marquee-left,
        .group:hover .marquee-right {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .marquee-left, .marquee-right { animation: none; }
        }
      `}</style>
    </section>
  );
};

export default Skills;