import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Mail, MapPin, Phone } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { sendContactEmail } from '../utils/emailjs'
import { PageWrapper, FadeUp } from '../AppRouter'

const initialState = { name: '', email: '', message: '' }

export default function Contact() {
  const [formData, setFormData] = useState(initialState)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: 'idle', message: '' })

  const handleChange = ({ target: { name, value } }) => {
    setFormData((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
  }

  const validate = () => {
    const nextErrors = {}

    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.'
    if (!/\S+@\S+\.\S+/.test(formData.email)) nextErrors.email = 'Please enter a valid email address.'
    if (formData.message.trim().length < 20) nextErrors.message = 'Please share a little more about your project or opportunity.'

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus({ type: 'idle', message: '' })

    if (!validate()) return

    setStatus({ type: 'loading', message: 'Sending your message...' })

    try {
      const sent = await sendContactEmail(formData)

      if (!sent) {
        const mailtoUrl = `mailto:aditigupta3128@gmail.com?subject=${encodeURIComponent(`Portfolio enquiry from ${formData.name}`)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`
        window.location.href = mailtoUrl
      }

      setFormData(initialState)
      setStatus({
        type: 'success',
        message: 'Message flow is working. If EmailJS env vars are configured, it sends directly; otherwise it opens your mail client as a ready fallback.',
      })
    } catch {
      setStatus({
        type: 'error',
        message: 'Unable to send right now. Configure EmailJS env vars or connect the form to a backend endpoint.',
      })
    }
  }

  return (
    <PageWrapper>
      <div className="page-transition">
        <section className="section-spacing">
          <div className="page-shell contact-layout">
            <div>
              <SectionHeading
                label="Contact"
                title="A functional contact form with EmailJS support and a backend-ready path."
                subtitle="Set `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` to send directly. Without them, the form still falls back to a ready-to-send email draft."
              />
              <div className="contact-cards">
                <FadeUp delay={0.1}>
                  <a href="mailto:aditigupta3128@gmail.com" className="glass-card contact-card">
                    <Mail size={18} />
                    <div>
                      <strong>Email</strong>
                      <span>aditigupta3128@gmail.com</span>
                    </div>
                  </a>
                </FadeUp>
                <FadeUp delay={0.2}>
                  <a href="tel:+919548622103" className="glass-card contact-card">
                    <Phone size={18} />
                    <div>
                      <strong>Phone</strong>
                      <span>+91 9548622103</span>
                    </div>
                  </a>
                </FadeUp>
                <FadeUp delay={0.3}>
                  <div className="glass-card contact-card">
                    <MapPin size={18} />
                    <div>
                      <strong>Location</strong>
                      <span>Gwalior, Madhya Pradesh, India</span>
                    </div>
                  </div>
                </FadeUp>
              </div>
            </div>

            <FadeUp delay={0.2}>
              <form onSubmit={handleSubmit} className="glass-card contact-form-panel">
                <label>
                  <span>Name</span>
                  <input className="input-field form-input" name="name" value={formData.name} onChange={handleChange} placeholder="Your name" />
                  {errors.name ? <small className="status-error">{errors.name}</small> : null}
                </label>
                <label>
                  <span>Email</span>
                  <input className="input-field form-input" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" />
                  {errors.email ? <small className="status-error">{errors.email}</small> : null}
                </label>
                <label>
                  <span>Project details</span>
                  <textarea className="input-field form-input" rows="7" name="message" value={formData.message} onChange={handleChange} placeholder="Tell me about the role, product, or collaboration you have in mind." />
                  {errors.message ? <small className="status-error">{errors.message}</small> : null}
                </label>
                <div className="contact-form-footer">
                  <motion.button
                    type="submit"
                    className="cta-button cta-button-primary btn-primary"
                    disabled={status.type === 'loading'}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                  >
                    {status.type === 'loading' ? 'Sending...' : 'Send message'}
                  </motion.button>
                  <AnimatePresence mode="wait">
                    {status.type === 'success' ? (
                      <motion.div
                        key="success"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="success-banner"
                      >
                        Message sent successfully!
                      </motion.div>
                    ) : (
                      <motion.p
                        key={status.type}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className={status.type === 'error' ? 'status-error' : status.type === 'success' ? 'status-success' : 'section-subtitle'}
                      >
                        {status.message || 'Production-ready flow with direct EmailJS support and a fallback mailto draft.'}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </form>
            </FadeUp>
          </div>
        </section>
      </div>
    </PageWrapper>
  )
}
