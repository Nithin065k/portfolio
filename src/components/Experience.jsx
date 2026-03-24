import { useEffect, useRef } from "react"
import "./Experience.css"

const experiences = [
  {
    role: "AWS & DevOps Intern",
    company: "MicroDegree",
    period: "Dec 2024 – Mar 2025",
    type: "Internship",
    bullets: [
      "Deployed cloud infrastructure using EC2, S3, Lambda, and IAM on AWS, reducing manual setup effort significantly.",
      "Implemented CI/CD pipelines with Git-based workflows, improving deployment reliability.",
      "Configured auto-scaling groups and load balancers to ensure high availability of cloud-hosted services."
    ],
    tech: ["AWS EC2", "S3", "Lambda", "IAM", "CI/CD", "Git"],
    color: "cyan"
  }
]

export default function Experience() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) ref.current?.classList.add("visible") },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section exp-section" id="experience">
      <div className="container">
        <p className="section-label">Where I Worked</p>
        <h2 className="section-title">Work <span>Experience</span></h2>

        <div className="exp-wrapper" ref={ref}>
          <div className="exp-timeline">
            {experiences.map((exp, i) => (
              <div key={i} className={`exp-card exp-card--${exp.color}`}>
                <div className="exp-timeline-dot" />
                <div className="exp-body">
                  <div className="exp-header">
                    <div>
                      <h3 className="exp-role">{exp.role}</h3>
                      <p className="exp-company">{exp.company}</p>
                    </div>
                    <div className="exp-right-meta">
                      <span className="exp-period">{exp.period}</span>
                      <span className="exp-type-badge">{exp.type}</span>
                    </div>
                  </div>
                  <ul className="exp-bullets">
                    {exp.bullets.map((b, j) => (
                      <li key={j}>
                        <span className="bullet-arrow">▸</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="exp-tech">
                    {exp.tech.map((t, j) => (
                      <span key={j} className="tag">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            <div className="exp-open-card">
              <div className="exp-timeline-dot open-dot" />
              <div className="open-body">
                <div className="open-pulse" />
                <p className="open-text">Open to new opportunities</p>
                <p className="open-sub">Currently seeking full-time software developer or data engineer roles</p>
                <a href="mailto:nnithin065k@gmail.com" className="btn btn-primary" style={{marginTop: "16px"}}>
                  Get In Touch
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
