
import React, { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  opacity: number;
  scale: number;
}

interface ParticleEffectProps {
  trigger: boolean;
  position: { x: number; y: number };
}

const ParticleEffect: React.FC<ParticleEffectProps> = ({ trigger, position }) => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (trigger) {
      const newParticles = Array.from({ length: 6 }, (_, i) => ({
        id: Date.now() + i,
        x: position.x + (Math.random() - 0.5) * 20,
        y: position.y + (Math.random() - 0.5) * 20,
        opacity: 1,
        scale: 0.5 + Math.random() * 0.5
      }));

      setParticles(prev => [...prev, ...newParticles]);

      // Remove particles after animation
      setTimeout(() => {
        setParticles(prev => prev.filter(p => !newParticles.some(np => np.id === p.id)));
      }, 800);
    }
  }, [trigger, position]);

  return (
    <div className="fixed pointer-events-none z-40">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="absolute text-green-400 animate-ping"
          style={{
            left: particle.x,
            top: particle.y,
            opacity: particle.opacity,
            transform: `scale(${particle.scale})`,
            animationDuration: '0.8s'
          }}
        >
          ✨
        </div>
      ))}
    </div>
  );
};

export default ParticleEffect;
