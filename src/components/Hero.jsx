import { useEffect, useRef } from "react"
import { Github, Linkedin, Mail, Phone, Download, ArrowDown } from "lucide-react"
import "./Hero.css"

const roles = ["Full Stack Developer", "MERN Stack Engineer", "ML Enthusiast", "Cloud & DevOps Learner"]

export default function Hero() {
  const roleRef = useRef(null)
  const cursorRef = useRef(null)

  useEffect(() => {
    let roleIdx = 0
    let charIdx = 0
    let deleting = false
    let timeout

    const type = () => {
      const current = roles[roleIdx]
      if (!deleting) {
        if (roleRef.current) roleRef.current.textContent = current.slice(0, charIdx + 1)
        charIdx++
        if (charIdx === current.length) {
          deleting = true
          timeout = setTimeout(type, 1800)
          return
        }
      } else {
        if (roleRef.current) roleRef.current.textContent = current.slice(0, charIdx - 1)
        charIdx--
        if (charIdx === 0) {
          deleting = false
          roleIdx = (roleIdx + 1) % roles.length
        }
      }
      timeout = setTimeout(type, deleting ? 60 : 90)
    }
    timeout = setTimeout(type, 600)
    return () => clearTimeout(timeout)
  }, [])

  return (
    <section className="hero section" id="hero">
      <div className="hero-bg-orb orb1" />
      <div className="hero-bg-orb orb2" />

      <div className="container">
        <div className="hero-content">
          <div className="hero-left">
            <p className="hero-greeting">
              <span className="mono-bracket">// </span>Hello, World! I am
            </p>
            <h1 className="hero-name">
              <span className="name-first">Nithin</span>
            </h1>

            <div className="hero-role-line">
              <span className="role-arrow">&gt; </span>
              <span ref={roleRef} className="hero-role" />
              <span className="cursor-blink">_</span>
            </div>

            <p className="hero-bio">
              MCA graduate passionate about building scalable applications and solving
              real-world problems. Experienced in MERN stack, Python, ML, and cloud infrastructure.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                View Projects
              </a>
              <a href="#contact" className="btn btn-secondary">
                Get In Touch
              </a>
            </div>

            <div className="hero-socials">
              <a href="https://github.com/Nithin065k" target="_blank" rel="noreferrer" title="GitHub">
                <Github size={20} />
              </a>
              <a href="https://linkedin.com/in/nithin-gowda-14ba24225" target="_blank" rel="noreferrer" title="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="mailto:nnithin065k@gmail.com" title="Email">
                <Mail size={20} />
              </a>
              <a href="tel:+916362188065" title="Phone">
                <Phone size={20} />
              </a>
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-avatar-wrap">
              <div className="avatar-ring ring-outer" />
              <div className="avatar-ring ring-inner" />
              <div className="avatar-core">
                <div className="avatar-initials">N</div>
                <div className="avatar-glow" />
              </div>
              <div className="orbit-dot dot1" />
              <div className="orbit-dot dot2" />
              <div className="orbit-dot dot3" />
            </div>

            <div className="hero-stats">
              <div className="stat-card">
                <span className="stat-num">9.1</span>
                <span className="stat-label">MCA CGPA</span>
              </div>
              <div className="stat-card">
                <span className="stat-num">3+</span>
                <span className="stat-label">Projects</span>
              </div>
              <div className="stat-card">
                <span className="stat-num">96%</span>
                <span className="stat-label">CNN Accuracy</span>
              </div>
            </div>
          </div>
        </div>

        <a href="#about" className="scroll-hint">
          <ArrowDown size={18} />
          <span>Scroll Down</span>
        </a>
      </div>
    </section>
  )
}
