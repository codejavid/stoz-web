import { motion } from 'framer-motion'

const PARTICLE_COUNT = 24

const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
  id: i,
  x: (Math.random() - 0.5) * 200,
  y: (Math.random() - 0.5) * 200,
  size: 1.5 + Math.random() * 2,
  duration: 10 + Math.random() * 8,
  delay: Math.random() * 4,
  opacity: 0.2 + Math.random() * 0.2,
}))

export default function Particles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-[#a78bfa]"
          style={{
            left: '50%',
            top: '50%',
            width: p.size,
            height: p.size,
            x: p.x,
            y: p.y,
          }}
          animate={{
            x: [p.x, p.x + (Math.random() - 0.5) * 40],
            y: [p.y, p.y + (Math.random() - 0.5) * 40],
            opacity: [p.opacity, p.opacity * 0.5, p.opacity],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        />
      ))}
    </div>
  )
}
