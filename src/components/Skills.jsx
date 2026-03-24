import { useEffect, useRef } from "react"
import "./Skills.css"

const skillGroups = [
  {
    label: "Languages",
    icon: "{}",
    color: "cyan",
    skills: ["Python", "JavaScript", "C"]
  },
  {
    label: "Frontend",
    icon: "</>",
    color: "green",
    skills: ["React.js", "HTML5", "CSS3"]
  },
  {
    label: "Backend",
    icon: "//",
    color: "purple",
    skills: ["Node.js", "Express.js", "REST APIs", "Flask"]
  },
  {
    label: "Databases",
    icon: "[]",
    color: "cyan",
    skills: ["MongoDB", "MySQL"]
  },
  {
    label: "ML / DL",
    icon: "~>",
    color: "green",
    skills: ["Scikit-Learn", "TensorFlow", "Keras", "Pandas", "NumPy"]
  },
  {
    label: "Tools & Cloud",
    icon: ">>",
    color: "purple",
    skills: ["Git", "GitHub", "Docker", "AWS (EC2, S3, Lambda)", "CI/CD"]
  }
]

const bars = [
  { label: "MERN Stack", level: 88 },
  { label: "Python / ML", level: 85 },
  { label: "AWS / DevOps", level: 72 },
  { label: "Data Analysis", level: 80 },
  { label: "REST API Design", level: 86 },
]

export default function Skills() {
  const ref = useRef(null)
  const barsRef = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          ref.current?.classList.add("visible")
          barsRef.current.forEach((bar, i) => {
            setTimeout(() => {
              if (bar) bar.style.width = bar.dataset.level + "%"
            }, i * 120)
          })
        }
      },
      { threshold: 0.15 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <p className="section-label">What I Know</p>
        <h2 className="section-title">Technical <span>Skills</span></h2>

        <div className="skills-wrapper" ref={ref}>
          <div className="skills-grid">
            {skillGroups.map((group, i) => (
              <div
                key={i}
                className={`skill-card skill-card--${group.color}`}
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <div className="skill-card-header">
                  <span className="skill-icon">{group.icon}</span>
                  <span className="skill-label">{group.label}</span>
                </div>
                <div className="skill-tags">
                  {group.skills.map((s, j) => (
                    <span key={j} className="skill-tag">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="proficiency-panel">
            <h3 className="proficiency-title">Proficiency</h3>
            <div className="bars-list">
              {bars.map((bar, i) => (
                <div key={i} className="bar-item">
                  <div className="bar-meta">
                    <span>{bar.label}</span>
                    <span className="bar-pct">{bar.level}%</span>
                  </div>
                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      ref={el => barsRef.current[i] = el}
                      data-level={bar.level}
                      style={{ width: 0 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
