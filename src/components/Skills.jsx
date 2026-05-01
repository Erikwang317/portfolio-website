import { motion } from 'framer-motion'
import { skills } from '../constants'
import { fadeIn, staggerContainer } from '../utils/motion'

export default function Skills() {
  const categories = Object.entries(skills)

  return (
    <section id="skills" className="py-24 px-6">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="max-w-container mx-auto"
      >
        <motion.p variants={fadeIn()} className="text-accent text-sm font-medium mb-2">
          What I work with
        </motion.p>
        <motion.h2 variants={fadeIn('up', 0.1)} className="text-3xl md:text-4xl font-bold text-white mb-12">
          Skills<span className="text-accent">.</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map(([category, items], catIndex) => (
            <motion.div
              key={category}
              variants={fadeIn('up', catIndex * 0.1)}
              className="bg-surface rounded-xl p-6 border border-border"
            >
              <h3 className="text-sm font-semibold text-accent mb-4 uppercase tracking-wider">
                {category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="text-sm px-3 py-1.5 rounded-lg bg-surface-light text-secondary border border-border hover:border-accent/30 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
