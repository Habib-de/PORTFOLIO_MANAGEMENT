import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const roles = [
  'Software Engineer',
  'Full-Stack Developer',
  'Backend Engineer',
  'Applied ML',
  'Forward Deployed Engineer',
];

const RotatingRole = () => {
  const [i, setI] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % roles.length), 2500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="h-10 overflow-hidden text-center">
      <AnimatePresence mode="wait">
        <motion.p
          key={roles[i]}
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -30, opacity: 0 }}
          className="text-xl font-semibold text-secondary"
        >
          {roles[i]}
        </motion.p>
      </AnimatePresence>
    </div>
  );
};

export default RotatingRole;
