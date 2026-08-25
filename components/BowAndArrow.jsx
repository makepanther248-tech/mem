'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useMotionValue, useTransform, AnimatePresence, useSpring } from 'framer-motion';

// ─── Particle System for Arrow Trail ───
function ParticleField({ active, originX, originY }) {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const rafRef = useRef(null);

  useEffect(() => {
    if (!active || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const createParticle = (x, y) => ({
      x, y,
      vx: (Math.random() - 0.5) * 2,
      vy: Math.random() * -3 - 1,
      life: 1,
      decay: Math.random() * 0.02 + 0.01,
      size: Math.random() * 3 + 1,
      hue: Math.random() * 40 + 330,
    });

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particlesRef.current = particlesRef.current.filter(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;
        p.vy += 0.05; // gravity
        
        if (p.life <= 0) return false;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 90%, 70%, ${p.life})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = `hsla(${p.hue}, 90%, 60%, ${p.life})`;
        ctx.fill();
        ctx.shadowBlur = 0;
        
        return true;
      });

      if (particlesRef.current.length > 0) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    // Spawn particles along arrow path
    let frame = 0;
    const spawnInterval = setInterval(() => {
      if (frame > 30) {
        clearInterval(spawnInterval);
        return;
      }
      const progress = frame / 30;
      const x = originX;
      const y = originY - progress * 400;
      for (let i = 0; i < 3; i++) {
        particlesRef.current.push(createParticle(x + (Math.random() - 0.5) * 20, y));
      }
      if (frame === 0) animate();
      frame++;
    }, 15);

    return () => {
      clearInterval(spawnInterval);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [active, originX, originY]);

  if (!active) return null;
  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-40" />;
}

// ─── Ambient Floating Orbs ───
function AmbientOrbs() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-3xl opacity-20"
          style={{
            width: Math.random() * 400 + 200,
            height: Math.random() * 400 + 200,
            background: `radial-gradient(circle, hsl(${330 + i * 15}, 80%, 75%), transparent 70%)`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            x: [0, Math.random() * 100 - 50, 0],
            y: [0, Math.random() * 100 - 50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: Math.random() * 10 + 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

// ─── Modern Heart Target with Pulse Rings ───
function HeartTarget({ isShot }) {
  return (
    <div className="relative flex items-center justify-center">
      {/* Pulse rings */}
      <AnimatePresence>
        {!isShot && (
          <>
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="absolute rounded-full border border-rose-300/30"
                initial={{ width: 200, height: 200, opacity: 0.6 }}
                animate={{
                  width: [200, 350, 200],
                  height: [200, 350, 200],
                  opacity: [0.6, 0, 0.6],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  delay: i * 1,
                  ease: "easeInOut",
                }}
              />
            ))}
          </>
        )}
      </AnimatePresence>

      {/* Glow backdrop */}
      <motion.div
        animate={isShot ? { scale: [1, 2.5, 0], opacity: [0.4, 0.6, 0] } : { scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: isShot ? 0.8 : 3, repeat: isShot ? 0 : Infinity, ease: "easeInOut" }}
        className="absolute w-64 h-64 rounded-full bg-gradient-to-br from-rose-400/40 to-purple-500/40 blur-3xl"
      />

      {/* Heart SVG */}
      <motion.div
        animate={isShot ? { scale: [1, 1.6, 0], rotate: [0, 10, -10, 0], opacity: [1, 1, 0] } : { scale: [1, 1.05, 1] }}
        transition={{ duration: isShot ? 0.7 : 2.5, repeat: isShot ? 0 : Infinity, ease: "easeInOut" }}
        className="relative z-10 drop-shadow-2xl"
      >
        <svg viewBox="0 0 24 24" className="w-48 h-48 md:w-56 md:h-56">
          <defs>
            <linearGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff6b9d" />
              <stop offset="50%" stopColor="#e6007e" />
              <stop offset="100%" stopColor="#c41e7f" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          <path
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            fill="url(#heartGrad)"
            filter="url(#glow)"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="0.3"
          />
        </svg>
      </motion.div>

      {/* Floating particles around heart */}
      {!isShot && [...Array(8)].map((_, i) => (
        <motion.div
          key={`p-${i}`}
          className="absolute w-1.5 h-1.5 rounded-full bg-rose-300/60"
          animate={{
            x: [0, Math.cos(i * 0.8) * 80],
            y: [0, Math.sin(i * 0.8) * 80],
            opacity: [0, 1, 0],
            scale: [0, 1.5, 0],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.4,
            ease: "easeOut",
          }}
          style={{ left: '50%', top: '50%' }}
        />
      ))}
    </div>
  );
}

// ─── Modern Bow & String ───
function BowAssembly({ pullY, isShot }) {
  const stringD = useTransform(pullY, (y) => {
    const bend = Math.max(0, y / 1.2);
    return `M 20,50 Q 100,${50 + bend} 180,50`;
  });

  const springPull = useSpring(pullY, { stiffness: 300, damping: 25 });

  return (
    <div className="relative w-80 h-56 flex items-center justify-center">
      <svg viewBox="0 0 200 120" className="w-full h-full overflow-visible drop-shadow-xl">
        <defs>
          <linearGradient id="bowGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8B5E3C" />
            <stop offset="50%" stopColor="#5C2E0B" />
            <stop offset="100%" stopColor="#3d1f08" />
          </linearGradient>
          <linearGradient id="stringGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#e2e8f0" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>
        </defs>

        {/* Bow body */}
        <path
          d="M 20,50 Q 100,-15 180,50"
          fill="none"
          stroke="url(#bowGrad)"
          strokeWidth="7"
          strokeLinecap="round"
          filter="drop-shadow(0 4px 6px rgba(0,0,0,0.3))"
        />

        {/* Bow tips */}
        <circle cx="20" cy="50" r="5" fill="#2d1b0e" />
        <circle cx="180" cy="50" r="5" fill="#2d1b0e" />

        {/* String */}
        <motion.path
          d={stringD}
          fill="none"
          stroke="url(#stringGrad)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

// ─── Arrow with Glow ───
function Arrow({ pullY, isShot, onDragEnd }) {
  const arrowY = useTransform(pullY, (y) => Math.max(0, y));

  if (isShot) {
    return (
      <motion.div
        initial={{ y: 0, opacity: 1, filter: 'brightness(1)' }}
        animate={{ y: -500, opacity: 0, filter: 'brightness(2)' }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="absolute z-20 flex flex-col items-center"
      >
        <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[20px] border-b-rose-400 drop-shadow-[0_0_10px_rgba(255,100,150,0.8)]" />
        <div className="w-[3px] h-28 bg-gradient-to-b from-amber-700 to-amber-900" />
        <div className="w-3.5 h-3.5 bg-rose-400 rotate-45 -mt-1.5 shadow-[0_0_8px_rgba(255,100,150,0.6)]" />
      </motion.div>
    );
  }

  return (
    <motion.div
      drag="y"
      dragConstraints={{ top: 0, bottom: 90 }}
      dragElastic={0.08}
      dragSnapToOrigin
      style={{ y: arrowY }}
      onDragEnd={onDragEnd}
      whileHover={{ cursor: 'grab' }}
      whileDrag={{ cursor: 'grabbing', scale: 1.05 }}
      className="absolute z-20 flex flex-col items-center touch-none"
    >
      {/* Arrow glow */}
      <motion.div
        className="absolute inset-0 blur-xl bg-rose-400/30 rounded-full"
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <div className="w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[20px] border-b-rose-400 relative z-10" />
      <div className="w-[3px] h-28 bg-gradient-to-b from-amber-600 to-amber-800 relative z-10" />
      <div className="w-3.5 h-3.5 bg-gradient-to-br from-rose-300 to-rose-500 rotate-45 -mt-1.5 relative z-10 shadow-lg" />
    </motion.div>
  );
}

// ─── Flash Screen ───
function FlashScreen({ show, onComplete }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden"
        >
          {/* Animated gradient background */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-rose-600 via-fuchsia-700 to-violet-800"
            animate={{
              background: [
                'linear-gradient(135deg, #e6007e 0%, #9333ea 50%, #4c1d95 100%)',
                'linear-gradient(225deg, #be185d 0%, #7c3aed 50%, #312e81 100%)',
                'linear-gradient(135deg, #e6007e 0%, #9333ea 50%, #4c1d95 100%)',
              ],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          />

          {/* Floating particles */}
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-white/40"
              initial={{
                x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 800),
              }}
              animate={{
                y: [null, -100],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}

          <div className="relative z-10 text-center px-6 max-w-2xl">
            <motion.p
              initial={{ y: 30, opacity: 0, letterSpacing: '0.2em' }}
              animate={{ y: 0, opacity: 1, letterSpacing: '0.4em' }}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-sm md:text-lg font-light text-rose-200 uppercase tracking-[0.4em] mb-6"
            >
              Dear Bestu
            </motion.p>

            <motion.h1
              initial={{ scale: 0.8, opacity: 0, filter: 'blur(10px)' }}
              animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
              transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl md:text-7xl font-bold text-white leading-tight mb-8"
              style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}
            >
              The adventure ends here…
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-200 to-purple-200">
                but the memories don't.
              </span>
              <span className="inline-block ml-2 animate-pulse">❤️</span>
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="h-px w-32 mx-auto bg-gradient-to-r from-transparent via-rose-300 to-transparent mb-6"
            />

            <motion.p
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 0.85 }}
              transition={{ delay: 1.1, duration: 0.8 }}
              className="text-sm md:text-base text-rose-100/80 font-light tracking-widest uppercase"
            >
              Thank You, for being with me all these years.
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ─── Modern Heart Tree Canvas ───
function HeartTreeCanvas({ show }) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!show || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    
    // Set canvas size with DPR for crisp rendering
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const W = rect.width;
    const H = rect.height;
    const centerX = W / 2;
    const baseY = H - 40;

    let animationFrameId;
    let trunkHeight = 0;
    const maxTrunkHeight = H * 0.55;
    const hearts = [];
    const fallingPetals = [];
    let time = 0;

    // Generate hearts in parametric heart shape
    for (let i = 0; i < 200; i++) {
      const t = Math.PI * 2 * Math.random();
      const heartX = 16 * Math.pow(Math.sin(t), 3);
      const heartY = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
      
      hearts.push({
        x: centerX + heartX * (W / 28) + (Math.random() - 0.5) * 30,
        y: baseY - maxTrunkHeight + heartY * (W / 28) + (Math.random() - 0.5) * 30,
        size: 0,
        maxSize: Math.random() * 8 + 3,
        targetSize: Math.random() * 8 + 3,
        color: `hsl(${Math.random() * 40 + 325}, ${Math.random() * 20 + 75}%, ${Math.random() * 15 + 55}%)`,
        glow: Math.random() * 15 + 5,
        delay: Math.random() * 60,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.02,
      });
    }

    const drawHeart = (x, y, size, color, rotation, glow) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.fillStyle = color;
      ctx.shadowBlur = glow;
      ctx.shadowColor = color;
      ctx.beginPath();
      ctx.moveTo(0, -size / 2);
      ctx.bezierCurveTo(-size / 2, -size, -size, -size / 3, 0, size / 2);
      ctx.bezierCurveTo(size, -size / 3, size / 2, -size, 0, -size / 2);
      ctx.fill();
      ctx.restore();
    };

    const drawTrunk = (height) => {
      const gradient = ctx.createLinearGradient(centerX - 20, baseY, centerX + 20, baseY - height);
      gradient.addColorStop(0, '#2d1b0e');
      gradient.addColorStop(0.5, '#5C2E0B');
      gradient.addColorStop(1, '#8B5E3C');

      ctx.fillStyle = gradient;
      ctx.shadowBlur = 0;

      // Main trunk
      ctx.beginPath();
      ctx.moveTo(centerX - 8, baseY);
      ctx.quadraticCurveTo(centerX - 12, baseY - height / 2, centerX - 6, baseY - height);
      ctx.lineTo(centerX + 6, baseY - height);
      ctx.quadraticCurveTo(centerX + 12, baseY - height / 2, centerX + 8, baseY);
      ctx.closePath();
      ctx.fill();

      // Branches
      if (height > maxTrunkHeight * 0.4) {
        const branchProgress = (height - maxTrunkHeight * 0.4) / (maxTrunkHeight * 0.6);
        
        // Left branch
        ctx.beginPath();
        ctx.moveTo(centerX - 4, baseY - height * 0.6);
        ctx.quadraticCurveTo(
          centerX - 30 * branchProgress, 
          baseY - height * 0.75, 
          centerX - 45 * branchProgress, 
          baseY - height * 0.85
        );
        ctx.lineTo(centerX - 40 * branchProgress, baseY - height * 0.83);
        ctx.quadraticCurveTo(
          centerX - 25 * branchProgress,
          baseY - height * 0.73,
          centerX - 2,
          baseY - height * 0.58
        );
        ctx.fill();

        // Right branch
        ctx.beginPath();
        ctx.moveTo(centerX + 4, baseY - height * 0.55);
        ctx.quadraticCurveTo(
          centerX + 35 * branchProgress,
          baseY - height * 0.7,
          centerX + 50 * branchProgress,
          baseY - height * 0.8
        );
        ctx.lineTo(centerX + 45 * branchProgress, baseY - height * 0.78);
        ctx.quadraticCurveTo(
          centerX + 30 * branchProgress,
          baseY - height * 0.68,
          centerX + 2,
          baseY - height * 0.53
        );
        ctx.fill();
      }
    };

    const spawnPetal = () => {
      if (Math.random() > 0.92 && trunkHeight >= maxTrunkHeight) {
        const heart = hearts[Math.floor(Math.random() * hearts.length)];
        fallingPetals.push({
          x: heart.x + (Math.random() - 0.5) * 40,
          y: heart.y + (Math.random() - 0.5) * 40,
          size: Math.random() * 4 + 2,
          vx: (Math.random() - 0.5) * 1.5,
          vy: Math.random() * 0.5 + 0.3,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.05,
          color: `hsl(${Math.random() * 30 + 330}, 80%, ${Math.random() * 20 + 60}%)`,
          opacity: 1,
        });
      }
    };

    const render = () => {
      ctx.clearRect(0, 0, W, H);
      time++;

      // Draw trunk
      drawTrunk(trunkHeight);

      // Grow trunk
      if (trunkHeight < maxTrunkHeight) {
        trunkHeight += 3;
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      // Bloom hearts
      let blooming = false;
      hearts.forEach((h) => {
        if (time > h.delay && h.size < h.targetSize) {
          h.size += (h.targetSize - h.size) * 0.08;
          blooming = true;
        }
        h.rotation += h.rotSpeed;
        drawHeart(h.x, h.y, h.size, h.color, h.rotation, h.glow);
      });

      // Falling petals
      spawnPetal();
      for (let i = fallingPetals.length - 1; i >= 0; i--) {
        const p = fallingPetals[i];
        p.x += p.vx + Math.sin(time * 0.02 + i) * 0.5;
        p.y += p.vy;
        p.rotation += p.rotSpeed;
        p.opacity -= 0.003;

        if (p.opacity <= 0 || p.y > baseY) {
          fallingPetals.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, -p.size / 2);
        ctx.bezierCurveTo(-p.size / 2, -p.size, -p.size, -p.size / 3, 0, p.size / 2);
        ctx.bezierCurveTo(p.size, -p.size / 3, p.size / 2, -p.size, 0, -p.size / 2);
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [show]);

  if (!show) return null;

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-[320px] h-[420px] md:w-[400px] md:h-[520px] rounded-3xl overflow-hidden shadow-2xl shadow-rose-900/20 border border-white/10 bg-gradient-to-b from-slate-900/50 to-slate-800/50 backdrop-blur-sm"
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ width: '100%', height: '100%' }}
      />
      {/* Glass overlay shine */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent pointer-events-none" />
    </motion.div>
  );
}

// ─── Main Component ───
export default function BowAndArrow({ onHit }) {
  const [isShot, setIsShot] = useState(false);
  const [showFlash, setShowFlash] = useState(false);
  const [showFinalScene, setShowFinalScene] = useState(false);
  const [showParticles, setShowParticles] = useState(false);

  const pullY = useMotionValue(0);
  const bowRef = useRef(null);

  const handleDragEnd = useCallback((_, info) => {
    if (info.offset.y > 40) {
      setIsShot(true);
      setShowParticles(true);

      setTimeout(() => {
        setShowFlash(true);
      }, 400);

      setTimeout(() => {
        setShowFlash(false);
        setShowFinalScene(true);
        setShowParticles(false);
        if (onHit) onHit();
      }, 3500);
    }
  }, [onHit]);

  return (
    <div className="relative flex flex-col items-center justify-between min-h-screen bg-[#0f0a0f] text-white select-none overflow-hidden font-sans">
      <AmbientOrbs />
      <ParticleField active={showParticles} originX={typeof window !== 'undefined' ? window.innerWidth / 2 : 400} originY={typeof window !== 'undefined' ? window.innerHeight / 2 : 400} />

      {/* Flash Screen */}
      <FlashScreen show={showFlash} />

      {/* Final Scene */}
      <AnimatePresence mode="wait">
        {showFinalScene ? (
          <motion.div
            key="final"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="relative z-20 flex flex-col md:flex-row items-center justify-center gap-12 w-full max-w-5xl my-auto px-6 py-12"
          >
            {/* Text Content */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-center md:text-left max-w-md"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="h-px w-16 bg-gradient-to-r from-rose-400 to-purple-400 mb-6 origin-left"
              />
              
              <p className="text-sm tracking-[0.3em] text-rose-300/70 uppercase font-medium mb-4">
                ... make it count
              </p>
              
              <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-fuchsia-300 to-purple-300">
                  The adventure ends here…
                </span>
                <br />
                <span className="text-white/90">but the memories don't.</span>
                <span className="inline-block ml-2 text-rose-400">❤️</span>
              </h1>
              
              <p className="text-sm tracking-wider text-white/40 font-light uppercase leading-relaxed">
                Thank You, for being with me all these years.
              </p>

              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="h-px w-24 bg-gradient-to-r from-purple-400 to-transparent mt-8 origin-left"
              />
            </motion.div>

            {/* Tree Canvas */}
            <HeartTreeCanvas show={showFinalScene} />
          </motion.div>
        ) : (
          /* Bow & Arrow Game */
          <motion.div
            key="game"
            className="relative z-10 flex flex-col items-center justify-between min-h-screen w-full py-8 md:py-12"
          >
            {/* Header */}
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1 }}
              className="text-center mt-4 md:mt-8"
            >
              <p className="text-[10px] md:text-xs tracking-[0.4em] text-rose-300/50 uppercase font-medium mb-2">
                A Little Something For You
              </p>
              <div className="h-px w-12 mx-auto bg-gradient-to-r from-transparent via-rose-400/30 to-transparent" />
            </motion.div>

            {/* Target */}
            <div className="flex-1 flex items-center justify-center my-8">
              <HeartTarget isShot={isShot} />
            </div>

            {/* Bow & Arrow */}
            <div className="relative mb-8 md:mb-12" ref={bowRef}>
              <BowAssembly pullY={pullY} isShot={isShot} />
              <div className="absolute inset-0 flex items-center justify-center">
                <Arrow pullY={pullY} isShot={isShot} onDragEnd={handleDragEnd} />
              </div>
            </div>

            {/* Instruction */}
            <motion.div
              animate={isShot ? { opacity: 0, y: 20 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center mb-6 md:mb-8"
            >
              <div className="flex items-center gap-3 justify-center mb-3">
                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                  className="w-5 h-5 rounded-full border-2 border-rose-400/40 flex items-center justify-center"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-rose-400/60" />
                </motion.div>
              </div>
              <p className="text-[10px] tracking-[0.3em] text-white/30 font-mono uppercase">
                Pull Down & Release
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom gradient fade */}
      <div className="fixed bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0f0a0f] to-transparent pointer-events-none z-30" />
    </div>
  );
}