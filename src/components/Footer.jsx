import { Github, Linkedin, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-shell footer-card glass-card">
        <div>
          <p className="footer-kicker">Aditi Gupta</p>
          <p className="footer-copy">
            Full stack developer portfolio featuring MERN apps, AI tools, e-commerce projects, and Java system builds.
          </p>
        </div>
        <div className="footer-actions">
          <Link to="/contact" className="cta-button cta-button-primary">
            Let&apos;s talk
          </Link>
          <div className="footer-socials">
            <a href="https://github.com/Aditi3128" target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={18} />
            </a>
            <a href="https://www.linkedin.com/in/aditi-gupta-730428316/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href="mailto:aditigupta3128@gmail.com" aria-label="Email">
              <Mail size={18} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
