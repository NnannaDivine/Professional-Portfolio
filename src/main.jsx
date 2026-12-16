import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const GITHUB_USERNAME = 'NnannaDivine'
const projects = [
  {
    id: 'primeor-solutions',
    name: 'Primeor-Solutions-Internship-Project',
    description: 'An end-to-end data analytics project using Excel, SQL Server and Power BI.',
    language: 'Excel · SQL Server · Power BI',
    topics: ['Data analytics', 'Business intelligence'],
    html_url: 'https://github.com/NnannaDivine/Primeor-Solutions-Internship-Project',
  },
  {
    id: 'retail-sales-analysis',
    name: 'Retail-Sales-Analysis',
    description: 'Retail sales analysis using SQL Server to explore sales performance and business trends.',
    language: 'SQL Server',
    topics: ['Data analysis', 'Retail'],
    html_url: 'https://github.com/NnannaDivine/Retail-Sales-Analysis',
  },
  {
    id: 'market-basket-analysis',
    name: 'Market-Basket-Analysis',
    description: 'A machine learning project exploring product associations with an interactive Streamlit app.',
    language: 'Python',
    topics: ['Machine learning', 'Streamlit'],
    html_url: 'https://github.com/NnannaDivine/Market-Basket-Analysis',
  },
]

const skills = [
  ['Data & BI', 'Python, SQL, Excel, Power BI, Pandas, NumPy'],
  ['Machine Learning', 'Scikit-learn, PyTorch, TensorFlow, MLflow'],
  ['Backend & Apps', 'FastAPI, Streamlit, HTML, CSS, JavaScript'],
  ['Workflow', 'Git, Linux, VS Code, SQL Server, Google Colab'],
]

const milestones = [
  ['3 Million Technical Talent (3MTT)', 'Fellow · 2026'],
  ['RAD5 Tech Hub', 'Data Analytics Training · 2026'],
  ['freeCodeCamp', 'Python Certification · 5 projects completed'],
  ['Analytics & ML Internships', 'Healthcare BI reporting and ML workflows'],
]

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M5 15 15 5M7 5h8v8" />
    </svg>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined

    document.body.classList.add('motion-ready')
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          currentObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    const elements = document.querySelectorAll('[data-reveal]')
    elements.forEach((element) => observer.observe(element))

    return () => {
      observer.disconnect()
      document.body.classList.remove('motion-ready')
    }
  }, [])

  return (
    <>
      <header className="nav-wrap">
        <nav className="nav" aria-label="Main navigation">
          <a className="brand" href="#top" aria-label="Nnanna Divine home">
            <span>ND</span>
          </a>
          <button
            className="menu-button"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span></span><span></span>
          </button>
          <div className={`nav-links${menuOpen ? ' open' : ''}`} id="primary-navigation">
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
            <a href="#background" onClick={() => setMenuOpen(false)}>Background</a>
            <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </div>
          <a className="nav-cta" href="#contact">Let&apos;s talk <ArrowIcon /></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-grid" aria-hidden="true"></div>
          <div className="hero-copy" data-reveal>
            <p className="eyebrow"><span></span> Available for opportunities</p>
            <h1>Turning complex data into <em>clear decisions.</em></h1>
            <p className="hero-lede">
              I&apos;m Nnanna Divine—a data analyst, machine learning builder and backend engineer creating practical systems from first principles.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#work">Explore my work <ArrowIcon /></a>
              <a className="text-button" href="mailto:Nnannadivinechibueze1@outlook.com">Get in touch</a>
            </div>
          </div>
          <div className="hero-panel" aria-label="Professional overview" data-reveal>
            <div className="panel-top">
              <span>PROFILE / {new Date().getFullYear()}</span>
              <span className="status-dot">Open to work</span>
            </div>
            <div className="profile-mark">
              <div className="orbit orbit-one"></div>
              <div className="orbit orbit-two"></div>
              <div className="profile-core">ND</div>
            </div>
            <div className="panel-stats">
              <div><strong>3+</strong><span>Core domains</span></div>
              <div><strong>ML</strong><span>Data to decisions</span></div>
            </div>
          </div>
        </section>

        <section className="ticker" aria-label="Areas of expertise">
          <div>
            <span>Data Analytics</span><i></i>
            <span>Machine Learning</span><i></i>
            <span>Backend Engineering</span><i></i>
            <span>Power BI</span><i></i>
          </div>
        </section>

        <section className="about section" id="about" data-reveal>
          <div>
            <p className="section-label">01 / About</p>
          </div>
          <div className="about-copy">
            <h2>Building at the intersection of <span>data, models and software.</span></h2>
            <div className="about-columns">
              <p>I build structured reporting pipelines, predictive models and practical web applications that help people understand information and act on it.</p>
              <p>Based in Aba, Nigeria, I&apos;m open to remote roles, relocation and collaborations across analytics, machine learning and backend engineering.</p>
            </div>
          </div>
        </section>

        <section className="work section" id="work" data-reveal>
          <div className="section-heading">
            <div>
              <p className="section-label">02 / Selected work</p>
              <h2>Projects with purpose.</h2>
            </div>
            <div className="project-controls">
              <a className="outline-button github-button" href={`https://github.com/${GITHUB_USERNAME}`} target="_blank" rel="noreferrer">
                View GitHub <ArrowIcon />
              </a>
            </div>
          </div>
          <div className="project-list">
            {projects.map((project, index) => {
              const tags = [...new Set([project.language, ...(project.topics || [])].filter(Boolean))].slice(0, 3)
              return (
                <a className="project" href={project.html_url} target="_blank" rel="noreferrer" key={project.id}>
                  <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
                  <div className="project-main">
                    <p>{project.language}</p>
                    <h3>{project.name.replaceAll('-', ' ')}</h3>
                    <span className="project-description">{project.description}</span>
                    <div className="tags">
                      {tags.length
                        ? tags.map((tag) => <span key={tag}>{tag}</span>)
                        : <span>Open source</span>}
                    </div>
                  </div>
                  <span className="project-arrow"><ArrowIcon /></span>
                </a>
              )
            })}
          </div>
        </section>

        <section className="milestones section" id="background" data-reveal>
          <div>
            <p className="section-label">03 / Background</p>
          </div>
          <div>
            <h2>Training & <span>milestones.</span></h2>
            <div className="milestone-list">
              {milestones.map(([title, detail], index) => (
                <article key={title}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="skills section" id="skills" data-reveal>
          <div>
            <p className="section-label">04 / Capabilities</p>
          </div>
          <div className="skills-content">
            <h2>Tools for the full <span>data-to-decision path.</span></h2>
            <div className="skill-grid">
              {skills.map(([title, items], index) => (
                <article key={title}>
                  <span>0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{items}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact section" id="contact" data-reveal>
          <p className="section-label">05 / Contact</p>
          <div className="contact-inner">
            <p>Have an opportunity or idea?</p>
            <h2>Let&apos;s build something <span>useful.</span></h2>
            <a className="contact-button" href="mailto:Nnannadivinechibueze1@outlook.com">
              Start a conversation <ArrowIcon />
            </a>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#top"><span>ND</span></a>
        <p>© {new Date().getFullYear()} Nnanna Divine</p>
        <div>
          <a href="https://github.com/NnannaDivine" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/divinennanna-ai" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="mailto:Nnannadivinechibueze1@outlook.com">Email</a>
        </div>
      </footer>
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
