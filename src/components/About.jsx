// src/components/About.jsx
import React from 'react';
import { FaCode, FaBrain, FaCloud, FaUniversity } from 'react-icons/fa';

const areas = [
  {
    title: 'Full-Stack Development',
    icon: <FaCode />,
    proof: 'Booking, sales and finance systems for real business needs.',
    skills: ['React', 'Spring Boot', 'Java', 'Node.js', 'Express', 'MySQL', 'MongoDB'],
  },
  {
    title: 'AI & Machine Learning',
    icon: <FaBrain />,
    proof: 'Built loan scoring and member churn prediction in ManPower.',
    skills: ['Python', 'TensorFlow', 'NLP'],
  },
  {
    title: 'DevOps & Cloud',
    icon: <FaCloud />,
    proof: 'Deploying and running web applications.',
    skills: ['Docker', 'AWS', 'CI/CD'],
  },
];

const achievements = [
  { text: 'First Class Honors' },
  { text: 'Specialized in Machine Learning & AI' },
  { text: "Thesis: 'AI-Powered Web Applications'", hideOnDesktop: true },
];

const card = 'rounded-2xl border border-gray-700/50 bg-gray-800/40 p-6';

const About = () => (
  <section id="about" className="py-20 bg-gradient-to-b from-gray-900 to-dark">
    <div className="container mx-auto px-6 max-w-5xl">
      <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
        About <span className="gradient-text">Me</span>
      </h2>
      <p className="text-gray-400 text-lg text-center max-w-2xl mx-auto mb-12">
        I’m a Computer Science graduate in Nairobi. I build full-stack web apps and backend
        systems, and add machine learning where it solves a real problem.
      </p>

      <div className="grid lg:grid-cols-5 gap-5">
        <div className={`${card} lg:col-span-2 flex flex-col`}>
          <FaUniversity className="text-primary text-3xl mb-4" />
          <h3 className="text-2xl font-bold text-white">BSc in Computer Science</h3>
          <p className="text-primary font-semibold mb-6">University of Nairobi</p>
          <ul className="space-y-3">
            {achievements.map(({ text, hideOnDesktop }) => (
              <li key={text} className={`flex gap-3 text-gray-300 ${hideOnDesktop ? 'lg:hidden' : ''}`}>
                <span className="mt-2 w-1.5 h-1.5 shrink-0 rounded-full bg-secondary" />
                {text}
              </li>
            ))}
          </ul>

          {/* Photo fills the rest of the card on desktop */}
          <div className="hidden lg:block relative flex-1 min-h-[18rem] mt-6">
            <img
              src="/images/profile.png"
              alt="Abib Ahmed"
              className="absolute inset-0 w-full h-full rounded-xl object-cover object-top"
            />
          </div>
        </div>

        <div className="lg:col-span-3 space-y-5">
          {areas.map((area) => (
            <div key={area.title} className={card}>
              <h3 className="flex items-center gap-3 text-lg font-bold text-white">
                <span className="text-primary">{area.icon}</span>
                {area.title}
              </h3>
              <p className="text-gray-400 text-sm mt-2 mb-3">{area.proof}</p>
              <div className="flex flex-wrap gap-2">
                {area.skills.map((s) => (
                  <span key={s} className="rounded-md bg-gray-700/50 px-2.5 py-1 text-xs text-gray-300">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default About;
