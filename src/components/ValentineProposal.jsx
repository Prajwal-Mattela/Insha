import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const ValentineProposal = ({ name }) => {
  const [answered, setAnswered] = useState(false);
  const [answer, setAnswer] = useState(null);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const [hearts, setHearts] = useState([]);

  const createHeart = (e) => {
    const heart = {
      id: Math.random(),
      x: e.clientX || window.innerWidth / 2,
      y: e.clientY || window.innerHeight / 2,
    };
    setHearts((prev) => [...prev, heart]);
    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== heart.id));
    }, 3000);
  };

  const handleYes = (e) => {
    setAnswer('yes');
    setAnswered(true);
    createHeart(e);
    for (let i = 0; i < 10; i++) {
      setTimeout(() => {
        createHeart({
          clientX: Math.random() * window.innerWidth,
          clientY: Math.random() * window.innerHeight,
        });
      }, i * 100);
    }
  };

  const handleNoHover = () => {
    const randomX = Math.random() * (window.innerWidth - 150) - 75;
    const randomY = Math.random() * (window.innerHeight - 60) - 30;
    setNoButtonPosition({ x: randomX, y: randomY });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const heartVariants = {
    hidden: { scale: 0 },
    visible: {
      scale: 1,
      transition: { duration: 0.5 },
    },
  };

  if (answered && answer === 'yes') {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center z-50"
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 0.6, repeat: Infinity }}
          className="mb-8"
        >
          <div className="text-9xl">💖</div>
        </motion.div>

        <motion.h1
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-6xl font-bold bg-gradient-to-r from-pink-300 via-red-300 to-pink-300 bg-clip-text text-transparent mb-4"
        >
          Yes! 💕
        </motion.h1>

        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-3xl text-pink-200 mb-6 font-light"
        >
          You've made me the happiest person ever, {name}!
        </motion.p>

        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-xl text-pink-100/80 mb-8 max-w-xl mx-auto leading-relaxed"
        >
          Every moment with you is magical. You're beautiful inside and out. 
          This Valentine's Day, I promise to cherish every second with you. 
          You complete me in ways I never knew possible. 💝
        </motion.p>

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.8, type: 'spring' }}
          className="glass px-10 py-6 rounded-3xl inline-block"
        >
          <p className="text-2xl text-pink-100 font-semibold">
            See you very soon, my love 🌹
          </p>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <>
      {/* Floating Hearts */}
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ x: heart.x, y: heart.y, scale: 1, opacity: 1 }}
          animate={{ y: heart.y - 300, opacity: 0 }}
          transition={{ duration: 2.5, ease: 'easeOut' }}
          className="fixed pointer-events-none text-4xl"
        >
          ❤️
        </motion.div>
      ))}

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="text-center max-w-2xl mx-auto px-4"
      >
        {/* Decorative Hearts Top */}
        <motion.div variants={itemVariants} className="mb-8 flex justify-center gap-4">
          <motion.span animate={{ y: [0, -10, 0] }} transition={{ duration: 2, repeat: Infinity }} className="text-5xl">
            💝
          </motion.span>
          <motion.span animate={{ y: [0, -15, 0] }} transition={{ duration: 2.5, repeat: Infinity, delay: 0.3 }} className="text-5xl">
            💕
          </motion.span>
          <motion.span animate={{ y: [0, -10, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 0.6 }} className="text-5xl">
            💝
          </motion.span>
        </motion.div>

        {/* Main Question */}
        <motion.h1
          variants={itemVariants}
          className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-pink-300 via-red-300 to-pink-300 bg-clip-text text-transparent drop-shadow-lg"
        >
          {name}... 💗
        </motion.h1>

        <motion.div
          variants={itemVariants}
          className="glass px-8 py-12 mb-8 shadow-2xl"
        >
          <p className="text-3xl md:text-4xl font-light text-white mb-4">
            Will you be my
          </p>
          <p className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-pink-300 to-red-300 bg-clip-text text-transparent mb-4">
            Valentine?
          </p>
          <p className="text-lg text-pink-100/80 mt-6 leading-relaxed">
            You make my heart skip a beat every single day. 
            Your smile, your laugh, your presence... everything about you is perfect. 
            I want to spend this Valentine's Day and every day with you. 💕
          </p>
        </motion.div>

        {/* Decorative Lines */}
        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center gap-4 mb-12"
        >
          <div className="h-1 w-16 bg-gradient-to-r from-transparent to-pink-300/50 rounded-full"></div>
          <span className="text-pink-300">✨</span>
          <div className="h-1 w-16 bg-gradient-to-l from-transparent to-pink-300/50 rounded-full"></div>
        </motion.div>

        {/* Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          {/* Yes Button */}
          <motion.button
            onClick={handleYes}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="glass-button px-12 py-4 text-xl font-bold text-white cursor-pointer relative overflow-hidden group"
          >
            <span className="relative z-10">Yes! 💕</span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-pink-400 to-red-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ borderRadius: '15px' }}
            />
          </motion.button>

          {/* No Button (Runs Away) */}
          <motion.button
            onMouseEnter={handleNoHover}
            onFocus={handleNoHover}
            animate={noButtonPosition.x !== 0 ? { x: noButtonPosition.x, y: noButtonPosition.y } : { x: 0, y: 0 }}
            transition={{ type: 'spring', damping: 15, mass: 0.5 }}
            className="glass-button px-12 py-4 text-xl font-bold text-white cursor-pointer"
          >
            Maybe not... 😊
          </motion.button>
        </motion.div>

        {/* Decorative Hearts Bottom */}
        <motion.div variants={itemVariants} className="mt-12 flex justify-center gap-3">
          <motion.span animate={{ rotate: [0, 15, -15, 0] }} transition={{ duration: 2, repeat: Infinity }} className="text-4xl">
            🌹
          </motion.span>
          <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity, delay: 0.2 }} className="text-4xl">
            💖
          </motion.span>
          <motion.span animate={{ rotate: [0, -15, 15, 0] }} transition={{ duration: 2, repeat: Infinity, delay: 0.4 }} className="text-4xl">
            🌹
          </motion.span>
        </motion.div>

        {/* Footer Message */}
        <motion.p
          variants={itemVariants}
          className="mt-12 text-pink-200/60 text-sm md:text-base"
        >
          Made with all my love for you 💕
        </motion.p>
      </motion.div>
    </>
  );
};

export default ValentineProposal;
