import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Sparkles } from 'lucide-react';

interface Particle {
  id: number;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  type: 'heart' | 'sparkle';
}

export function CursorTrail() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const lastTime = useRef(0);
  const idCounter = useRef(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now();
      // Throttle to ~60fps (16ms) or slower for style. 
      // 50ms = 20fps generation rate, which is good for a "trail" of distinct items.
      if (now - lastTime.current > 40) { 
        lastTime.current = now;
        const id = idCounter.current++;
        
        const newParticle: Particle = {
          id,
          x: e.clientX,
          y: e.clientY,
          rotation: Math.random() * 360,
          scale: 0.4 + Math.random() * 0.4, // Random size
          type: Math.random() > 0.7 ? 'sparkle' : 'heart', // Mostly hearts
        };

        setParticles(prev => [...prev, newParticle]);

        // Cleanup this specific particle after its animation is done
        setTimeout(() => {
          setParticles(prev => prev.filter(p => p.id !== id));
        }, 1000);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
      <AnimatePresence>
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            initial={{ 
              opacity: 0.8, 
              scale: 0, 
              x: particle.x - 8, // Center offset
              y: particle.y - 8 
            }}
            animate={{ 
              opacity: 0, 
              scale: particle.scale, 
              y: particle.y + 30, // Fall down slightly
              x: particle.x + (Math.random() * 20 - 10) // Drift L/R
            }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`absolute ${particle.type === 'heart' ? 'text-rose-400' : 'text-amber-300'}`}
            style={{ rotate: particle.rotation }}
          >
            {particle.type === 'heart' ? (
              <Heart size={16} fill="currentColor" />
            ) : (
              <Sparkles size={16} />
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
