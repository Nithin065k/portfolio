import { useEffect, useRef, useState } from "react"
import { Mail, Phone, Linkedin, Github, MapPin, Send, CheckCircle } from "lucide-react"
import "./Contact.css"

export default function Contact() {
  const ref = useRef(null)
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: "", email: "", message: "" })

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) ref.current?.classList.add("visible") },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const mailto = `mailto:nnithin065k@gmail.com?subject=Portfolio Contact from ${form.name}&body=${encodeURIComponent(form.message + "\n\nFrom: " + form.email)}`
    window.location.href = mailto
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <p className="section-label">Say Hello</p>
        <h2 className="section-title">Get In <span>Touch</span></h2>

        <div className="contact-grid" ref={ref}>
          <div className="contact-info">
            <p className="contact-intro">
              I am actively looking for opportunities in software development and data engineering.
              Whether you have a project, a question, or just want to say hi — my inbox is always open!
            </p>

            <div className="contact-links">
              <a href="mailto:nnithin065k@gmail.com" className="contact-link">
                <div className="cl-icon"><Mail size={18} /></div>
                <div>
                  <p className="cl-label">Email</p>
                  <p className="cl-value">nnithin065k@gmail.com</p>
                </div>
              </a>
              <a href="tel:+916362188065" className="contact-link">
                <div className="cl-icon"><Phone size={18} /></div>
                <div>
                  <p className="cl-label">Phone</p>
                  <p className="cl-value">+91 63621 88065</p>
                </div>
              </a>
              <div className="contact-link">
                <div className="cl-icon"><MapPin size={18} /></div>
                <div>
                  <p className="cl-label">Location</p>
                  <p className="cl-value">Mangalore, Karnataka, India</p>
                </div>
              </div>
            </div>

            <div className="social-row">
              <a href="https://github.com/Nithin065k" target="_blank" rel="noreferrer" className="social-btn">
                <Github size={18} /> GitHub
              </a>
              <a href="https://linkedin.com/in/nithin-gowda-14ba24225" target="_blank" rel="noreferrer" className="social-btn">
                <Linkedin size={18} /> LinkedIn
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                name="name"
                placeholder="Your name"
                required
                value={form.name}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                placeholder="your@email.com"
                required
                value={form.email}
                onChange={handleChange}
              />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea
                name="message"
                rows="5"
                placeholder="Tell me about your project or opportunity..."
                required
                value={form.message}
                onChange={handleChange}
              />
            </div>
            <button type="submit" className={`submit-btn ${sent ? "sent" : ""}`}>
              {sent ? (
                <><CheckCircle size={16} /> Message Sent!</>
              ) : (
                <><Send size={16} /> Send Message</>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
