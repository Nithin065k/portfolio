import { Github, Linkedin, Mail } from "lucide-react"
import "./Footer.css"

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-logo">
            <span className="logo-bracket">&lt;</span>
            <span>N</span>
            <span className="logo-dot">.</span>
            <span className="logo-bracket">/&gt;</span>
          </div>
          <p className="footer-credit">
            Designed & Built by <span>Nithin Gowda</span> · {new Date().getFullYear()}
          </p>
          <div className="footer-socials">
            <a href="https://github.com/Nithin065k" target="_blank" rel="noreferrer"><Github size={16} /></a>
            <a href="https://linkedin.com/in/nithin-gowda-14ba24225" target="_blank" rel="noreferrer"><Linkedin size={16} /></a>
            <a href="mailto:nnithin065k@gmail.com"><Mail size={16} /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}
