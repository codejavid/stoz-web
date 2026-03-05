import { motion } from 'framer-motion'
import Navbar from './Navbar'
import Particles from './Particles'

const container = {
  hidden: { opacity: 0 },
  visible: (i = 1) => ({
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  }),
}

const item = {
  hidden: { y: 28, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Hero() {
  return (
    <div className="min-h-screen bg-[#0a0a0b] relative">
      {/* Dark grid background */}
      <div
        className="absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(124, 58, 237, 0.12) 1px, transparent 1px),
            linear-gradient(90deg, rgba(124, 58, 237, 0.12) 1px, transparent 1px)
          `,
          backgroundSize: '64px 64px',
        }}
      />

      {/* Purple glow - animated */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
      >
        <motion.div
          className="w-[120%] max-w-[900px] aspect-square rounded-full bg-[#7c3aed] blur-[120px]"
          animate={{
            opacity: [0.35, 0.5, 0.35],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          style={{ filter: 'blur(120px)' }}
        />
      </motion.div>

      <Particles />

      <Navbar />

      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 pt-24 pb-20 text-center">
        <motion.div
          className="max-w-4xl mx-auto"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          {/* Tagline pill */}
          <motion.div variants={item} className="flex justify-center mb-6">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#7c3aed]/20 text-[#a78bfa] text-xs font-medium uppercase tracking-widest">
              • The ultimate developer training ground
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={item}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-6"
          >
            Enter the STOZ
            <br />
            <span className="bg-gradient-to-r from-[#a78bfa] to-[#7c3aed] bg-clip-text text-transparent">
              War Room
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            variants={item}
            className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            Live developer training with real-world projects and mentor guidance. Accelerate your career from junior to senior-ready in weeks.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={item}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.a
              href="#join"
              whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(124, 58, 237, 0.4)' }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#7c3aed] text-white font-semibold text-base shadow-lg shadow-[#7c3aed]/30 hover:bg-[#6d28d9] transition-colors"
            >
              Join The War Room
            </motion.a>
            <motion.a
              href="#watch"
              whileHover={{ scale: 1.04, backgroundColor: 'rgba(255,255,255,0.08)' }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-white/20 text-white font-medium text-base bg-white/5 hover:bg-white/10 transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
                <path d="M8 5v14l11-7L8 5z" />
              </svg>
              Watch How It Works
            </motion.a>
          </motion.div>
        </motion.div>
      </main>
    </div>
  )
}
