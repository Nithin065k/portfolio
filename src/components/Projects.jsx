import { useEffect, useRef } from "react"
import { Github, ExternalLink } from "lucide-react"
import "./Projects.css"

const projects = [
  {
    id: "01",
    title: "Emergency Response System",
    subtitle: "Real-time Web Application",
    description: "A full-stack emergency reporting platform with real-time incident tracking, a responsive React dashboard, JWT authentication, and role-based access control. Optimized MongoDB schema handles fast geospatial queries.",
    tech: ["MongoDB", "Express.js", "React", "Node.js", "JWT", "REST APIs"],
    github: "https://github.com/Nithin065k",
    featured: true,
    color: "cyan",
    icon: "🚨"
  },
  {
    id: "02",
    title: "Employee Attrition Prediction",
    subtitle: "ML Classification Model",
    description: "Logistic Regression + Random Forest ensemble achieving 89% accuracy and 0.91 AUC-ROC with SMOTE oversampling and recursive feature elimination. Deployed as a Flask web interface for interactive HR risk reports.",
    tech: ["Python", "Scikit-Learn", "Flask", "Pandas", "SMOTE", "Random Forest"],
    github: "https://github.com/Nithin065k",
    featured: true,
    color: "green",
    icon: "📊"
  },
  {
    id: "03",
    title: "Fruit Classification using CNN",
    subtitle: "Deep Learning Vision Model",
    description: "Custom CNN (4 conv layers + batch norm + dropout) trained on 90,000+ images across 30+ categories achieving 96.4% validation accuracy. Features real-time data augmentation to reduce overfitting.",
    tech: ["Python", "TensorFlow", "Keras", "CNN", "Data Augmentation", "NumPy"],
    github: "https://github.com/Nithin065k",
    featured: false,
    color: "purple",
    icon: "🍎"
  },
  {
    id: "04",
    title: "AWS Cloud Infrastructure Setup",
    subtitle: "Cloud & DevOps Project",
    description: "Deployed scalable cloud infrastructure on AWS using EC2, S3, Lambda, and IAM. Implemented CI/CD pipelines with Git-based workflows and configured auto-scaling groups with load balancers for high availability.",
    tech: ["AWS EC2", "S3", "Lambda", "IAM", "CI/CD", "Git"],
    github: "https://github.com/Nithin065k",
    featured: false,
    color: "orange",
    icon: "☁️"
  },
  {
    id: "05",
    title: "MERN Stack Portfolio API",
    subtitle: "Backend REST Service",
    description: "RESTful API backend built with Node.js and Express featuring JWT-based authentication, role-based access control, input validation, and MongoDB integration with optimized schema design.",
    tech: ["Node.js", "Express.js", "MongoDB", "JWT", "REST API", "JavaScript"],
    github: "https://github.com/Nithin065k",
    featured: false,
    color: "cyan",
    icon: "⚡"
  }
]

export default function Projects() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) ref.current?.classList.add("visible") },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section" id="projects">
      <div className="container">
        <p className="section-label">What I Built</p>
        <h2 className="section-title">Featured <span>Projects</span></h2>

        <div className="projects-list" ref={ref}>
          {projects.map((p, i) => (
            <div
              key={i}
              className={`project-card project-card--${p.color} ${p.featured ? "featured" : ""}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="project-left">
                <div className="project-num-wrap">
                  <span className="project-num">{p.id}</span>
                  {p.featured && <span className="featured-badge">Featured</span>}
                </div>
                <div className="project-icon">{p.icon}</div>
                <h3 className="project-title">{p.title}</h3>
                <p className="project-subtitle">{p.subtitle}</p>
                <p className="project-desc">{p.description}</p>
                <div className="project-tech">
                  {p.tech.map((t, j) => (
                    <span key={j} className="tag">{t}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={p.github} target="_blank" rel="noreferrer" className="btn btn-primary">
                    <Github size={15} /> View Code
                  </a>
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noreferrer" className="btn btn-secondary">
                      <ExternalLink size={15} /> Live Demo
                    </a>
                  )}
                </div>
              </div>
              <div className="project-right">
                <div className="project-visual">
                  <div className="pv-header">
                    <span className="dot r" /><span className="dot y" /><span className="dot g" />
                    <span className="pv-filename">project_{p.id}.config</span>
                  </div>
                  <div className="pv-code">
                    <div className="pv-line"><span className="k">const</span> <span className="v">project</span> = {"{"}</div>
                    <div className="pv-line ml">  <span className="k">name</span>: <span className="s">"{p.title}"</span>,</div>
                    <div className="pv-line ml">  <span className="k">type</span>: <span className="s">"{p.subtitle}"</span>,</div>
                    <div className="pv-line ml">  <span className="k">stack</span>: [</div>
                    {p.tech.slice(0, 3).map((t, j) => (
                      <div key={j} className="pv-line ml2">    <span className="s">"{t}"</span>,</div>
                    ))}
                    <div className="pv-line ml">  ],</div>
                    <div className="pv-line">{"}"}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="projects-footer">
          <a href="https://github.com/Nithin065k" target="_blank" rel="noreferrer" className="btn btn-secondary">
            <Github size={16} /> View All on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
