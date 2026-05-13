import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiDownload } from 'react-icons/fi'
import { socialLinks } from '../constants'

function GradientMesh() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] rounded-full bg-accent/8 blur-[120px] animate-pulse" />
      <div
        className="absolute bottom-1/4 -right-1/4 w-[500px] h-[500px] rounded-full bg-accent-dark/10 blur-[100px]"
        style={{ animation: 'pulse 4s ease-in-out infinite 1s' }}
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-purple-900/5 blur-[80px]"
        style={{ animation: 'pulse 5s ease-in-out infinite 2s' }}
      />
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6">
      <GradientMesh />

      <div className="relative z-10 max-w-container mx-auto w-full">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-muted text-sm md:text-base tracking-wide mb-4"
        >
          Hi, my name is
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold text-white mb-4"
        >
          Haiyang Wang<span className="text-accent">.</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-2xl md:text-4xl font-semibold text-muted mb-8"
        >
          AI / ML Engineer
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-muted text-base md:text-lg max-w-xl leading-relaxed mb-12"
        >
          Enthusiastic software engineer building intelligent systems and full-stack applications. M.S. in Computer Science from Brown University, specializing in deep learning, NLP, and agents."        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap items-center gap-4"
        >
          <a
            href={`${import.meta.env.BASE_URL}resume.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-accent text-white font-medium hover:bg-accent-light transition-colors"
          >
            <FiDownload size={18} />
            Resume
          </a>

          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-12 h-12 rounded-lg border border-border text-muted hover:text-white hover:border-accent/50 transition-colors"
            aria-label="GitHub"
          >
            <FiGithub size={20} />
          </a>

          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-12 h-12 rounded-lg border border-border text-muted hover:text-white hover:border-accent/50 transition-colors"
            aria-label="LinkedIn"
          >
            <FiLinkedin size={20} />
          </a>

          <a
            href={socialLinks.email}
            className="inline-flex items-center justify-center w-12 h-12 rounded-lg border border-border text-muted hover:text-white hover:border-accent/50 transition-colors"
            aria-label="Email"
          >
            <FiMail size={20} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
