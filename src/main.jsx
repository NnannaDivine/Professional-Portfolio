import React, { useCallback, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const GITHUB_USERNAME = 'NnannaDivine'
const PORTFOLIO_REPOSITORY = 'Professional-Portfolio'

const skills = [
  ['Data & BI', 'Python, SQL, Excel, Power BI, Pandas, NumPy'],
  ['Machine Learning', 'Scikit-learn, PyTorch, TensorFlow, MLflow'],
  ['Backend & Apps', 'FastAPI, Streamlit, HTML, CSS, JavaScript'],
  ['Workflow', 'Git, Linux, VS Code, SQL Server, Google Colab'],
]

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M5 15 15 5M7 5h8v8" />
    </svg>
  )
}

function formatDate(date) {
  return new Intl.DateTimeFormat(undefined, { year: 'numeric', month: 'short', day: 'numeric' }).format(new Date(date))
}

function App() {
  const [projects, setProjects] = useState([])
  const [projectsState, setProjectsState] = useState('loading')
  const [refreshedAt, setRefreshedAt] = useState(null)

  const loadProjects = useCallback(async (signal) => {
    setProjectsState('loading')

    try {
      const response = await fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?type=owner&sort=updated&per_page=100`,
        { headers: { Accept: 'application/vnd.github+json' }, signal },
      )

      if (!response.ok) {
        throw new Error(`GitHub returned ${response.status}`)
      }

      const repositories = await response.json()
      const latestProjects = repositories
        .filter((repository) => !repository.fork && !repository.archived && repository.name !== PORTFOLIO_REPOSITORY)
        .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
        .slice(0, 6)

      setProjects(latestProjects)
      setRefreshedAt(new Date())
      setProjectsState(latestProjects.length ? 'ready' : 'empty')
    } catch (error) {
      if (error.name !== 'AbortError') {
        setProjectsState('error')
      }
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    loadProjects(controller.signal)
    return () => controller.abort()
  }, [loadProjects])

  return (
    <>
      <header className="nav-wrap">
        <nav className="nav" aria-label="Main navigation">
          <a className="brand" href="#top" aria-label="Nnanna Divine home">
            <span>ND</span>
          </a>
          <button className="menu-button" aria-label="Open navigation" onClick={() => document.querySelector('.nav-links')?.classList.toggle('open')}>
            <span></span><span></span>
          </button>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#work">Work</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </div>
          <a className="nav-cta" href="#contact">Let&apos;s talk <ArrowIcon /></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-grid" aria-hidden="true"></div>
          <div className="hero-copy">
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
          <div className="hero-panel" aria-label="Professional overview">
            <div className="panel-top">
              <span>PROFILE / 2026</span>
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

        <section className="about section" id="about">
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

        <section className="work section" id="work">
          <div className="section-heading">
            <div>
              <p className="section-label">02 / Latest public projects</p>
              <h2>Projects with purpose.</h2>
            </div>
            <div className="project-controls">
              <button
                className="outline-button refresh-button"
                onClick={() => loadProjects()}
                disabled={projectsState === 'loading'}
              >
                {projectsState === 'loading' ? 'Updating…' : 'Refresh projects'}
              </button>
              <a className="outline-button github-button" href={`https://github.com/${GITHUB_USERNAME}`} target="_blank" rel="noreferrer">
                View GitHub <ArrowIcon />
              </a>
            </div>
          </div>
          {refreshedAt && (
            <p className="project-updated" aria-live="polite">
              Synced with GitHub at {refreshedAt.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
            </p>
          )}
          <div className="project-list" aria-live="polite" aria-busy={projectsState === 'loading'}>
            {projectsState === 'loading' && <p className="project-message">Loading your latest projects from GitHub…</p>}
            {projectsState === 'error' && (
              <div className="project-message">
                <p>Couldn&apos;t load projects from GitHub. Check your connection and try again.</p>
                <button className="retry-button" onClick={() => loadProjects()}>Try again</button>
              </div>
            )}
            {projectsState === 'empty' && (
              <p className="project-message">No public projects found yet. New public repositories will appear here automatically.</p>
            )}
            {projectsState === 'ready' && projects.map((project, index) => {
              const tags = [...new Set([project.language, ...(project.topics || [])].filter(Boolean))].slice(0, 3)
              return (
                <a className="project" href={project.html_url} target="_blank" rel="noreferrer" key={project.id}>
                  <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
                  <div className="project-main">
                    <p>{project.language || 'GitHub project'} <span className="project-date">· Updated {formatDate(project.updated_at)}</span></p>
                    <h3>{project.name.replaceAll('-', ' ')}</h3>
                    <span className="project-description">{project.description || 'A public project by Nnanna Divine. Visit the repository for details.'}</span>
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

        <section className="skills section" id="skills">
          <div>
            <p className="section-label">03 / Capabilities</p>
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

        <section className="contact section" id="contact">
          <p className="section-label">04 / Contact</p>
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
