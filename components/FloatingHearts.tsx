import React from 'react';
import { motion } from 'framer-motion';

const FloatingHearts: React.FC = () => {
  // Create an array of 15 items for floating hearts
  const hearts = Array.from({ length: 15 });

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {hearts.map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-pink-300 opacity-30 text-4xl"
          initial={{
            x: Math.random() * window.innerWidth,
            y: window.innerHeight + 100,
            scale: 0.5 + Math.random() * 0.5,
            rotate: 0,
          }}
          animate={{
            y: -100,
            rotate: 360,
            x: (Math.random() - 0.5) * 200 + (Math.random() * window.innerWidth),
          }}
          transition={{
            duration: 10 + Math.random() * 20,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 10,
          }}
        >
          {i % 3 === 0 ? '💖' : i % 3 === 1 ? '✨' : '🌸'}
        </motion.div>
      ))}
    </div>
  );
};

export default FloatingHearts;