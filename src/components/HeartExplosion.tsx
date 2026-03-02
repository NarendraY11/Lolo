import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  angle: number;
  distance: number;
  delay: number;
  scale: number;
  color: string;
}

export function HeartExplosion() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Generate particles
    const particleCount = 30;
    const newParticles: Particle[] = [];
    const colors = ['text-rose-400', 'text-pink-500', 'text-red-400', 'text-rose-300'];

    for (let i = 0; i < particleCount; i++) {
      newParticles.push({
        id: i,
        angle: Math.random() * 360,
        distance: 100 + Math.random() * 200, // Distance from center in pixels
        delay: Math.random() * 0.2,
        scale: 0.5 + Math.random() * 1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
    setParticles(newParticles);

    // Hide component after animation to prevent blocking clicks
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] flex items-center justify-center overflow-hidden">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className={`absolute ${particle.color}`}
          initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
          animate={{
            x: Math.cos((particle.angle * Math.PI) / 180) * particle.distance,
            y: Math.sin((particle.angle * Math.PI) / 180) * particle.distance,
            scale: particle.scale,
            opacity: [0, 1, 0], // Fade in then out
          }}
          transition={{
            duration: 1.5 + Math.random(),
            ease: "easeOut",
            delay: particle.delay,
          }}
        >
          <Heart fill="currentColor" size={20} />
        </motion.div>
      ))}
    </div>
  );
}
