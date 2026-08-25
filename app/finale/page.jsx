'use client';

import { useState, useEffect, useRef } from 'react';
import BowAndArrow from '@/components/BowAndArrow';
import { motion, AnimatePresence } from 'framer-motion';

// ─── Ambient Particle Background ───
function ParticleBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 0.5,
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.5 + 0.1,
      hue: Math.random() * 40 + 320,
    }));

    let animationId;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 80%, 70%, ${p.opacity})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = `hsla(${p.hue}, 80%, 60%, ${p.opacity * 0.5})`;
        ctx.fill();
      });
      
      ctx.shadowBlur = 0;
      animationId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
}

// ─── Floating Orb Accents ───
function FloatingOrbs() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <motion.div
        animate={{ 
          x: [0, 100, 0], 
          y: [0, -50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-rose-600/10 blur-[120px]"
      />
      <motion.div
        animate={{ 
          x: [0, -80, 0], 
          y: [0, 80, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-40 -right-40 w-[500px] h-[500px] rounded-full bg-purple-600/10 blur-[100px]"
      />
      <motion.div
        animate={{ 
          x: [0, 60, 0], 
          y: [0, 40, 0],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-fuchsia-900/5 blur-[150px]"
      />
    </div>
  );
}

// ─── Decorative Divider ───
function AnimatedDivider({ delay = 0 }) {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      animate={{ scaleX: 1, opacity: 1 }}
      transition={{ delay, duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="h-px w-24 mx-auto bg-gradient-to-r from-transparent via-rose-400/50 to-transparent origin-center"
    />
  );
}

// ─── Main Finale Content ───
function FinaleContent() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0, filter: 'blur(10px)' },
    visible: {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      transition: {
        duration: 1,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="relative z-10 flex flex-col items-center justify-center min-h-screen p-6 md:p-12"
    >
      {/* Glass Card Container */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="relative max-w-3xl w-full mx-auto"
      >
        {/* Glassmorphism backdrop */}
        <div className="absolute inset-0 bg-white/[0.03] backdrop-blur-xl rounded-3xl border border-white/[0.08] shadow-2xl shadow-black/50" />
        
        {/* Inner glow */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-rose-500/5 via-transparent to-purple-500/5 pointer-events-none" />
        
        {/* Content */}
        <div className="relative px-8 py-16 md:px-16 md:py-20 text-center">
          
          {/* Top accent line */}
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center gap-4 mb-10"
          >
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-rose-400/40" />
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-2 h-2 rounded-full bg-rose-400/60 shadow-[0_0_10px_rgba(251,113,133,0.5)]"
            />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-rose-400/40" />
          </motion.div>

          {/* Salutation */}
          <motion.p
            variants={itemVariants}
            className="text-sm md:text-base tracking-[0.4em] text-rose-300/70 uppercase font-medium mb-8"
          >
            Dear Bestu
          </motion.p>

          {/* Main Title */}
          <motion.div variants={itemVariants} className="mb-10">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-fuchsia-200 to-purple-200 mb-2">
                The adventure ends here…
              </span>
              <span className="block text-white/90">
                but the memories don't.
              </span>
              <motion.span
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 1.2, duration: 0.8, type: "spring", stiffness: 200 }}
                className="inline-block ml-3 text-rose-400"
              >
                ❤️
              </motion.span>
            </h1>
          </motion.div>

          <AnimatedDivider delay={0.8} />

          {/* Subtitle / Message */}
          <motion.p
            variants={itemVariants}
            className="mt-10 text-sm md:text-lg text-white/40 font-light leading-relaxed tracking-wide max-w-xl mx-auto"
          >
            Thank you for being with me all these years.
            <br />
            <span className="text-rose-300/50 italic">Every moment was a gift.</span>
          </motion.p>

          {/* Bottom decorative elements */}
          <motion.div
            variants={itemVariants}
            className="mt-12 flex items-center justify-center gap-3"
          >
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                animate={{ 
                  scale: [1, 1.5, 1],
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.4,
                }}
                className="w-1.5 h-1.5 rounded-full bg-rose-400/40"
              />
            ))}
          </motion.div>

          {/* Signature area */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1.5 }}
            className="mt-16 pt-8 border-t border-white/5"
          >
            <p className="text-[10px] tracking-[0.5em] text-white/20 uppercase">
              Forever grateful
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Corner accents */}
      <div className="fixed top-8 left-8 w-16 h-16 border-l border-t border-white/5 rounded-tl-2xl pointer-events-none" />
      <div className="fixed top-8 right-8 w-16 h-16 border-r border-t border-white/5 rounded-tr-2xl pointer-events-none" />
      <div className="fixed bottom-8 left-8 w-16 h-16 border-l border-b border-white/5 rounded-bl-2xl pointer-events-none" />
      <div className="fixed bottom-8 right-8 w-16 h-16 border-r border-b border-white/5 rounded-br-2xl pointer-events-none" />
    </motion.div>
  );
}

// ─── Page Component ───
export default function FinalePage() {
  const [revealed, setRevealed] = useState(false);

  return (
    <main className="relative min-h-screen bg-[#0f0a0f] overflow-hidden">
      {/* Persistent background layers */}
      <ParticleBackground />
      <FloatingOrbs />
      
      {/* Bottom gradient for depth */}
      <div className="fixed bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0f0a0f] to-transparent pointer-events-none z-0" />

      <AnimatePresence mode="wait">
        {!revealed ? (
          <motion.div
            key="bow"
            exit={{ opacity: 0, scale: 1.05, filter: 'blur(20px)' }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <BowAndArrow onHit={() => setRevealed(true)} />
          </motion.div>
        ) : (
          <motion.div
            key="finale"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
          >
            <FinaleContent />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}