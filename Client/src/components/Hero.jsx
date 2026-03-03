import React, { useState } from 'react';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import Button from '../components/Button';
import heroVideo from '../assets/Krishna_Cosmic_Animation_Generation.mp4';

const FloatingParticles = () => {
  const [particles1] = useState(() => [...Array(15)].map(() => ({
    x: `${Math.random() * 100}vw`,
    y1: `${Math.random() * 100}vh`,
    opacity1: Math.random() * 0.1 + 0.05,
    scale: Math.random() * 1.5 + 0.5,
    y2: `${Math.random() * 100}vh`,
    y3: `${Math.random() * 100 - 10}vh`,
    duration: Math.random() * 15 + 15, // slower
  })));

  const [particles2] = useState(() => [...Array(15)].map(() => ({
    x: `${Math.random() * 100}vw`,
    y: `${Math.random() * 100}vh`,
    duration: Math.random() * 6 + 4,
    delay: Math.random() * 4
  })));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles1.map((p, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-[var(--color-saffron-muted)] rounded-full shadow-[0_0_8px_rgba(196,113,59,0.2)]"
          initial={{
            x: p.x,
            y: p.y1,
            opacity: p.opacity1,
            scale: p.scale
          }}
          animate={{
            y: [p.y2, p.y3],
            opacity: [0.05, 0.2, 0.05],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      ))}
      {particles2.map((p, i) => (
        <motion.div
          key={`star-${i}`}
          className="absolute w-[2px] h-[2px] bg-white rounded-full"
          style={{
            x: p.x,
            y: p.y,
          }}
          animate={{
            opacity: [0.05, 0.2, 0.05],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: p.delay
          }}
        />
      ))}
    </div>
  );
};

const Hero = () => {
  const [videoLoaded, setVideoLoaded] = useState(false);

  return (
    <section className="relative w-full min-h-screen pt-24 pb-12 flex items-center overflow-hidden bg-[var(--color-sacred-dark)]">
      {/* Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[var(--color-spirit-blue)] rounded-full mix-blend-screen filter blur-[150px] opacity-[0.05] z-0 animate-[pulse_8s_ease-in-out_infinite]"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-[var(--color-saffron-muted)] rounded-full mix-blend-screen filter blur-[200px] opacity-[0.05] z-0 animate-[pulse_10s_ease-in-out_infinite]"></div>

      <FloatingParticles />

      <div className="container mx-auto px-6 lg:px-12 relative z-10 flex flex-col lg:flex-row items-center justify-between h-full gap-12">

        {/* Left Column - 55% */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="w-full lg:w-[55%] flex flex-col items-start"
        >
          {/* Ancient Mythological Book */}
          <div className="relative w-full max-w-xl aspect-[16/9] mb-8 group perspective-1000">
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-[#1A1726] to-[var(--color-sacred-dark-sec)] rounded-xl border border-[var(--color-saffron-muted)] border-opacity-20 shadow-[0_0_20px_rgba(196,113,59,0.05)] overflow-hidden flex items-center justify-center p-8 transition-transform duration-1000 preserve-3d"
              whileHover={{ rotateY: 2, rotateX: 2, scale: 1.01 }}
            >
              {/* Aged Paper Texture Overlay */}
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/old-wall.png')] opacity-30 mix-blend-overlay"></div>

              {/* Golden Ornate Borders */}
              <div className="absolute inset-4 border border-[var(--color-brass-antique)] border-opacity-20 rounded-lg pointer-events-none"></div>
              <div className="absolute inset-6 border border-[var(--color-brass-antique)] border-opacity-10 rounded-md pointer-events-none"></div>

              {/* Corner Ornaments */}
              <div className="absolute top-2 left-2 text-[var(--color-brass-antique)] opacity-40 text-xl font-heading">✧</div>
              <div className="absolute top-2 right-2 text-[var(--color-brass-antique)] opacity-40 text-xl font-heading">✧</div>
              <div className="absolute bottom-2 left-2 text-[var(--color-brass-antique)] opacity-40 text-xl font-heading">✧</div>
              <div className="absolute bottom-2 right-2 text-[var(--color-brass-antique)] opacity-40 text-xl font-heading">✧</div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 1.5, ease: "easeOut" }}
                className="relative z-10 text-center"
              >
                <p className="sanskrit-text text-3xl md:text-5xl font-bold text-[#1a1510] leading-tight drop-shadow-sm">
                  कर्मण्येवाधिकारस्ते<br />मा फलेषु कदाचन।
                </p>
                <p className="text-[var(--color-saffron-muted)] opacity-70 text-sm mt-4 font-ui tracking-widest uppercase font-medium">Bhagavad Gita 2.47</p>
              </motion.div>
            </motion.div>
          </div>

          <div className="space-y-6 max-w-xl">
            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-[var(--color-text-sanskrit)]">
              Ancient Wisdom, Modern Vibes ✨
            </h2>
            <p className="text-[var(--color-text-secondary)] text-lg leading-relaxed font-light">
              Decode the ultimate life manual. Navigate your career, relationships, and inner conflicts through the cosmic lens of Krishna's timeless dialogue, tailored for today's generation.
            </p>

            <motion.div
              className="mt-4 flex"
            >
              <Button variant="primary">
                Start Your Journey 🚀
              </Button>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Column - 45% */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: "easeOut" }}
          className="w-full lg:w-[45%] h-[50vh] lg:h-[80vh] relative flex items-center justify-center p-4 lg:p-0"
        >
          <div className="relative w-full h-full max-w-lg mx-auto flex items-center justify-center">
            {/* The Video Container with Rectangular Edge Fade */}
            <div className="relative w-full aspect-square md:aspect-[4/5] video-fade-mask overflow-hidden rounded-xl border border-[var(--color-saffron-muted)] border-opacity-10">
              {/* Behind video glow for mystical effect */}
              <div className="absolute inset-0 bg-[#C4713B] opacity-5 filter blur-[60px] animate-[pulse_8s_ease-in-out_infinite] z-0"></div>

              <video
                autoPlay
                loop
                muted
                playsInline
                onLoadedData={() => setVideoLoaded(true)}
                className={`relative z-10 w-full h-full object-cover object-center mix-blend-screen transition-opacity duration-1000 border-none outline-none ${videoLoaded ? 'opacity-100' : 'opacity-0'}`}
              >
                <source src={heroVideo} type="video/mp4" />
              </video>
            </div>

            {/* Fallback glow if video hasn't loaded */}
            {!videoLoaded && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-64 h-64 bg-[var(--color-saffron-muted)] rounded-full filter blur-[80px] opacity-[0.05] animate-pulse"></div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
