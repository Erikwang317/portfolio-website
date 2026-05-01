import { motion } from 'framer-motion'
import { experiences } from '../constants'
import { fadeIn, staggerContainer } from '../utils/motion'

function ExperienceCard({ experience, index }) {
  return (
    <motion.div
      variants={fadeIn('up', index * 0.1)}
      className="relative pl-8 md:pl-12 pb-12 last:pb-0 group"
    >
      <div className="absolute left-0 top-2 w-3 h-3 rounded-full bg-accent border-2 border-primary z-10" />
      <div className="absolute left-[5px] top-5 bottom-0 w-px bg-border group-last:hidden" />

      <div className="bg-surface rounded-xl p-6 border border-border hover:border-accent/30 transition-colors">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-4">
          <div>
            <h3 className="text-lg font-semibold text-white">{experience.title}</h3>
            <p className="text-accent text-sm font-medium">{experience.company}</p>
          </div>
          <span className="text-muted text-xs shrink-0">{experience.date}</span>
        </div>

        <ul className="space-y-2">
          {experience.points.map((point, i) => (
            <li key={i} className="text-muted text-sm leading-relaxed flex gap-2">
              <span className="text-accent/60 mt-1.5 shrink-0">▸</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="max-w-container mx-auto"
      >
        <motion.p variants={fadeIn()} className="text-accent text-sm font-medium mb-2">
          Where I've worked
        </motion.p>
        <motion.h2 variants={fadeIn('up', 0.1)} className="text-3xl md:text-4xl font-bold text-white mb-12">
          Experience<span className="text-accent">.</span>
        </motion.h2>

        <div>
          {experiences.map((exp, index) => (
            <ExperienceCard key={exp.company} experience={exp} index={index} />
          ))}
        </div>
      </motion.div>
    </section>
  )
}
