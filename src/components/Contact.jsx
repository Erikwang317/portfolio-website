import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiSend } from 'react-icons/fi'
import emailjs from '@emailjs/browser'
import { fadeIn, staggerContainer } from '../utils/motion'

const EMAILJS_SERVICE_ID = 'service_4qptxui'
const EMAILJS_TEMPLATE_ID = 'template_6ce2vko'
const EMAILJS_PUBLIC_KEY = 'rO2mQxG-CZxOM-0mr'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState(null)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSending(true)
    setStatus(null)

    emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        name: form.name,
        email: form.email,
        time: new Date().toLocaleString(),
        message: form.message,
      },
      EMAILJS_PUBLIC_KEY
    )
      .then(() => {
        setSending(false)
        setForm({ name: '', email: '', message: '' })
        setStatus('success')
      })
      .catch(() => {
        setSending(false)
        setStatus('error')
      })
  }

  return (
    <section id="contact" className="py-24 px-6">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="max-w-container mx-auto"
      >
        <motion.p variants={fadeIn()} className="text-accent text-sm font-medium mb-2">
          Get in touch
        </motion.p>
        <motion.h2 variants={fadeIn('up', 0.1)} className="text-3xl md:text-4xl font-bold text-white mb-4">
          Contact<span className="text-accent">.</span>
        </motion.h2>
        <motion.p variants={fadeIn('up', 0.15)} className="text-muted text-base max-w-xl mb-12">
          Have an opportunity or just want to say hello? I'd love to hear from you.
        </motion.p>

        <motion.form
          variants={fadeIn('up', 0.2)}
          onSubmit={handleSubmit}
          className="max-w-lg space-y-6"
        >
          <div>
            <label htmlFor="name" className="block text-sm text-secondary mb-2">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-surface border border-border text-white placeholder-muted/50 focus:outline-none focus:border-accent/50 transition-colors"
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm text-secondary mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-surface border border-border text-white placeholder-muted/50 focus:outline-none focus:border-accent/50 transition-colors"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm text-secondary mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              value={form.message}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg bg-surface border border-border text-white placeholder-muted/50 focus:outline-none focus:border-accent/50 transition-colors resize-none"
              placeholder="What's on your mind?"
            />
          </div>

          <button
            type="submit"
            disabled={sending}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-accent text-white font-medium hover:bg-accent-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {sending ? 'Sending...' : (
              <>
                <FiSend size={16} />
                Send Message
              </>
            )}
          </button>

          {status === 'success' && (
            <p className="text-green-400 text-sm mt-3">Message sent! Thank you for reaching out.</p>
          )}
          {status === 'error' && (
            <p className="text-red-400 text-sm mt-3">Something went wrong. Please try again or email me directly.</p>
          )}
        </motion.form>
      </motion.div>
    </section>
  )
}
