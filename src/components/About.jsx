import { motion } from 'framer-motion'
import { education } from '../constants'
import { fadeIn, staggerContainer } from '../utils/motion'

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="max-w-container mx-auto"
      >
        <motion.p variants={fadeIn()} className="text-accent text-sm font-medium mb-2">
          Who I am
        </motion.p>
        <motion.h2 variants={fadeIn('up', 0.1)} className="text-3xl md:text-4xl font-bold text-white mb-8">
          About<span className="text-accent">.</span>
        </motion.h2>

        <motion.p
          variants={fadeIn('up', 0.15)}
          className="text-muted text-base md:text-lg leading-relaxed max-w-2xl mb-16"
        >
          I'm a software engineer with an M.S. in Computer Science from Brown University, where I focused
          on machine learning, deep learning, and natural language processing. I also hold a B.A. in Computer
          Science and Economics from Colgate University. I'm passionate about building intelligent systems
          that bridge research and production — from training neural networks to deploying scalable
          full-stack applications.
        </motion.p>

        <motion.h3
          variants={fadeIn('up', 0.2)}
          className="text-xl font-semibold text-white mb-8"
        >
          Education
        </motion.h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {education.map((edu, index) => (
            <motion.div
              key={edu.school}
              variants={fadeIn('up', 0.2 + index * 0.1)}
              className="bg-surface rounded-xl p-6 border border-border"
            >
              <h4 className="text-lg font-semibold text-white mb-1">{edu.school}</h4>
              <p className="text-accent text-sm font-medium mb-1">{edu.degree}</p>
              <p className="text-muted text-xs mb-4">{edu.date}</p>

              <div className="flex flex-wrap gap-2">
                {edu.courses.map((course) => (
                  <span
                    key={course}
                    className="text-xs px-2.5 py-1 rounded-md bg-surface-light text-muted border border-border"
                  >
                    {course}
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
