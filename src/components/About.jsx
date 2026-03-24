import { useEffect, useRef } from "react"
import { MapPin, GraduationCap, Award } from "lucide-react"
import "./About.css"

export default function About() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) ref.current?.classList.add("visible") },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section" id="about">
      <div className="container">
        <div className="about-grid" ref={ref}>
          <div className="about-left">
            <p className="section-label">Who I Am</p>
            <h2 className="section-title" style={{marginBottom: "24px"}}>
              About <span>Me</span>
            </h2>
            <p className="about-text">
              I am an MCA graduate from Srinivas Institute of Technology with a CGPA of 9.1, 
              specializing in full-stack development, machine learning, and cloud infrastructure. 
              I love building products that merge intelligent systems with elegant user interfaces.
            </p>
            <p className="about-text">
              From crafting RESTful APIs with JWT authentication to training CNNs with 96% accuracy 
              and deploying AWS cloud infrastructure, I thrive at the intersection of software 
              engineering and data science.
            </p>
            <div className="about-meta">
              <div className="meta-item">
                <MapPin size={16} />
                <span>Mangalore, Karnataka, India</span>
              </div>
              <div className="meta-item">
                <GraduationCap size={16} />
                <span>MCA — Srinivas Institute of Technology</span>
              </div>
              <div className="meta-item">
                <Award size={16} />
                <span>IBM Certified — ML & Deep Learning</span>
              </div>
            </div>
            <div className="about-actions">
              <a href="mailto:nnithin065k@gmail.com" className="btn btn-primary">Contact Me</a>
              <a href="https://github.com/Nithin065k" target="_blank" rel="noreferrer" className="btn btn-secondary">GitHub Profile</a>
            </div>
          </div>

          <div className="about-right">
            <div className="edu-card">
              <div className="edu-card-header">
                <span className="edu-tag">Education</span>
              </div>
              <div className="edu-item">
                <div className="edu-dot cyan" />
                <div>
                  <h4>Master of Computer Applications</h4>
                  <p>Srinivas Institute of Technology, Valachil</p>
                  <div className="edu-meta">
                    <span>2023 – 2025</span>
                    <span className="edu-cgpa">CGPA: 9.1 / 10</span>
                  </div>
                </div>
              </div>
              <div className="edu-item">
                <div className="edu-dot green" />
                <div>
                  <h4>Bachelor of Computer Applications</h4>
                  <p>Vivekananda Degree College, Puttur</p>
                  <div className="edu-meta">
                    <span>2020 – 2023</span>
                    <span className="edu-cgpa">CGPA: 9.5 / 10</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="cert-card">
              <div className="cert-label">Certifications</div>
              <div className="cert-item">
                <div className="cert-icon">IBM</div>
                <div>
                  <p className="cert-name">Machine Learning & Deep Learning with Python</p>
                  <p className="cert-org">IBM — Feb 2025</p>
                </div>
              </div>
              <div className="cert-item">
                <div className="cert-icon">ZT</div>
                <div>
                  <p className="cert-name">MERN Stack Development</p>
                  <p className="cert-org">Zephyr Technologies — May–Jun 2025</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
