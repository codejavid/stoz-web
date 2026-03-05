import { motion } from 'framer-motion'

const navLinks = [
  { label: 'Home', href: '#' },
  { label: 'War Room', href: '#war-room' },
  { label: 'Request a Call Back', href: '#callback' },
]

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-4"
    >
      <nav className="flex items-center justify-between w-full max-w-6xl h-14 px-6 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 shrink-0">
          <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#7c3aed]">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-white" aria-hidden>
              <path d="M4 4h8v8H4V4zm8 8h8v8h-8v-8z" fill="currentColor" />
            </svg>
          </span>
          <span className="text-white font-semibold tracking-tight text-lg">STOZ</span>
        </a>

        {/* Center links - hidden on small, visible md+ */}
        <div className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-white/80 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <motion.a
          href="#join"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="shrink-0 px-5 py-2.5 rounded-full bg-[#7c3aed] text-white text-sm font-semibold hover:bg-[#6d28d9] transition-colors shadow-lg shadow-[#7c3aed]/25"
        >
          Join War Room
        </motion.a>
      </nav>
    </motion.header>
  )
}
