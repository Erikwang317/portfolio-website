import { motion } from 'framer-motion'
import { FiExternalLink } from 'react-icons/fi'
import { projects } from '../constants'
import { fadeIn, staggerContainer } from '../utils/motion'

function ProjectCard({ project, index }) {
  return (
    <motion.a
      variants={fadeIn('up', index * 0.1)}
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group block bg-surface rounded-xl border border-border hover:border-accent/30 transition-all duration-300 overflow-hidden"
    >
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-lg font-semibold text-white group-hover:text-accent transition-colors">
            {project.name}
          </h3>
          <FiExternalLink
            size={18}
            className="text-muted group-hover:text-accent transition-colors shrink-0 mt-1"
          />
        </div>

        <p className="text-muted text-sm leading-relaxed mb-6">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-3 py-1 rounded-full bg-accent/10 text-accent border border-accent/20"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.a>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="max-w-container mx-auto"
      >
        <motion.p variants={fadeIn()} className="text-accent text-sm font-medium mb-2">
          What I've built
        </motion.p>
        <motion.h2 variants={fadeIn('up', 0.1)} className="text-3xl md:text-4xl font-bold text-white mb-4">
          Projects<span className="text-accent">.</span>
        </motion.h2>
        <motion.p variants={fadeIn('up', 0.15)} className="text-muted text-base max-w-xl mb-12">
          A selection of projects showcasing my work in machine learning, graphics, and full-stack development.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>
      </motion.div>
    </section>
  )
}
