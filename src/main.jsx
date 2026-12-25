import React, { useCallback, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const GITHUB_USERNAME = 'NnannaDivine'
const PORTFOLIO_REPOSITORY = 'Professional-Portfolio'
const LINKEDIN_URL = 'https://www.linkedin.com/in/divinennanna-ai'
const CV_URL = `${import.meta.env.BASE_URL}resume.pdf`
const CV_VIEW_URL = `${import.meta.env.BASE_URL}resume.html`

const FEATURED_PROJECTS = [
  {
    id: 'Primeor-Solutions-Internship-Project',
    name: 'Primeor Solutions',
    description: 'An end-to-end analytics project using Excel for preparation, SQL Server for querying, and Power BI for reporting and dashboarding.',
    language: 'Power BI',
    topics: ['Excel', 'SQL Server'],
    html_url: 'https://github.com/NnannaDivine/Primeor-Solutions-Internship-Project',
  },
  {
    id: 'Retail-Sales-Analysis',
    name: 'Retail Sales Analysis',
    description: 'A SQL case study exploring retail operations and sales data with queries and a supporting business analysis report.',
    language: 'SQL',
    topics: ['T-SQL', 'Retail Analytics'],
    html_url: 'https://github.com/NnannaDivine/Retail-Sales-Analysis',
  },
  {
    id: 'Market-Basket-Analysis',
    name: 'Market Basket Analysis',
    description: 'A Python recommendation workflow that trains Apriori association rules and serves product-pairing insights through a FastAPI service and Streamlit dashboard.',
    language: 'Python',
    topics: ['Pandas', 'Streamlit'],
    html_url: 'https://github.com/NnannaDivine/Market-Basket-Analysis',
  },
]

const SKILL_GROUPS = [
  {
    title: 'Data & BI',
    skills: [
      ['Python', 'python'],
      ['SQL', 'database'],
      ['SQL Server', 'server'],
      ['Excel', 'spreadsheet'],
      ['Power BI', 'chart'],
      ['Pandas', 'table'],
      ['NumPy', 'matrix'],
    ],
  },
  {
    title: 'Machine Learning',
    skills: [
      ['Scikit-learn', 'nodes'],
      ['PyTorch', 'flame'],
      ['TensorFlow', 'network'],
      ['MLflow', 'flow'],
    ],
  },
  {
    title: 'Backend & Web',
    skills: [
      ['FastAPI', 'code'],
      ['Streamlit', 'window'],
    ],
  },
  {
    title: 'Tooling',
    skills: [
      ['Git', 'branch'],
      ['Linux', 'terminal'],
    ],
  },
]

const MILESTONES = [
  ['3MTT Fellowship', 'Fellow · 2026'],
  ['RAD5 Tech Hub', 'Data analytics training · In progress'],
  ['freeCodeCamp', 'Python certification · 5 projects completed'],
  ['Abia State Leadership Academy', 'ASLA Certified Leader'],
]

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M5 15 15 5M7 5h8v8" />
    </svg>
  )
}

function NavIcon({ name }) {
  const shared = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }

  switch (name) {
    case 'top':
      return <svg viewBox="0 0 24 24" {...shared}><path d="m3 11 9-7 9 7M5.5 10v10h5v-6h3v6h5V10" /></svg>
    case 'about':
      return <svg viewBox="0 0 24 24" {...shared}><circle cx="12" cy="8" r="3.2" /><path d="M5.5 20a6.5 6.5 0 0 1 13 0M19 5.5h2.5M20.25 4.25v2.5" /></svg>
    case 'work':
      return <svg viewBox="0 0 24 24" {...shared}><rect x="3.5" y="7" width="17" height="13" rx="2" /><path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7M3.5 12h17M10 12v2h4v-2" /></svg>
    case 'career':
      return <svg viewBox="0 0 24 24" {...shared}><path d="M4 19.5h16M6.5 16l4-4 3 2 5-6" /><path d="M15.5 8H19v3.5" /><circle cx="6.5" cy="16" r=".7" fill="currentColor" /><circle cx="10.5" cy="12" r=".7" fill="currentColor" /></svg>
    case 'skills':
      return <svg viewBox="0 0 24 24" {...shared}><circle cx="12" cy="5" r="2" /><circle cx="6" cy="17.5" r="2" /><circle cx="18" cy="17.5" r="2" /><path d="m11 7-4 8.5m6-8.5 4 8.5M8 17.5h8" /></svg>
    case 'contact':
      return <svg viewBox="0 0 24 24" {...shared}><rect x="3.5" y="5.5" width="17" height="13" rx="2" /><path d="m4.5 7 7.5 6 7.5-6" /></svg>
    case 'cv':
      return <svg viewBox="0 0 24 24" {...shared}><path d="M7 3.5h7l4 4V14M7 3.5v17h6M14 3.5v4h4M10 11h5M10 14h3" /><path d="M17 15v6m-2.5-2.5L17 21l2.5-2.5" /></svg>
    default:
      return null
  }
}

function SkillIcon({ type }) {
  const shared = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' }

  switch (type) {
    case 'python':
      return <svg viewBox="0 0 32 32" aria-hidden="true" {...shared}><path d="M16 4c-6 0-6 3-6 6v3h8v2H8c-3 0-5 2-5 6s2 6 5 6h3v-4c0-3 2-5 5-5h7c2 0 4-2 4-4v-4c0-4-3-6-11-6Z" /><path d="M11 4v5m10 14v5" /><circle cx="13" cy="8" r=".7" fill="currentColor" /><circle cx="20" cy="25" r=".7" fill="currentColor" /></svg>
    case 'database':
      return <svg viewBox="0 0 32 32" aria-hidden="true" {...shared}><ellipse cx="16" cy="7" rx="10" ry="4" /><path d="M6 7v17c0 2 4 4 10 4s10-2 10-4V7M6 15c0 2 4 4 10 4s10-2 10-4" /></svg>
    case 'server':
      return <svg viewBox="0 0 32 32" aria-hidden="true" {...shared}><rect x="5" y="5" width="22" height="9" rx="2" /><rect x="5" y="18" width="22" height="9" rx="2" /><path d="M9 9.5h.1M9 22.5h.1M14 9.5h9M14 22.5h9" /></svg>
    case 'spreadsheet':
    case 'table':
      return <svg viewBox="0 0 32 32" aria-hidden="true" {...shared}><rect x="5" y="5" width="22" height="22" rx="2" /><path d="M5 12h22M5 19h22M13 5v22M20 5v22" /></svg>
    case 'chart':
      return <svg viewBox="0 0 32 32" aria-hidden="true" {...shared}><path d="M5 27V5m0 22h23M10 22v-6h5v6m3 0V9h5v13m3 0v-9h2" /></svg>
    case 'matrix':
      return <svg viewBox="0 0 32 32" aria-hidden="true" {...shared}><path d="M11 5H7v22h4M21 5h4v22h-4M14 11h4m-4 5h4m-4 5h4" /><circle cx="16" cy="7" r="1" fill="currentColor" /><circle cx="16" cy="25" r="1" fill="currentColor" /></svg>
    case 'nodes':
    case 'network':
      return <svg viewBox="0 0 32 32" aria-hidden="true" {...shared}><circle cx="7" cy="16" r="3" /><circle cx="24" cy="8" r="3" /><circle cx="24" cy="24" r="3" /><path d="m10 15 11-6M10 17l11 6" /></svg>
    case 'flame':
      return <svg viewBox="0 0 32 32" aria-hidden="true" {...shared}><path d="M17 4c2 6-4 7-2 12 1-2 3-3 5-4 4 5 6 8 4 13-2 5-7 6-12 4-5-2-7-8-4-13 1-2 3-4 5-6 0 4 1 5 2 6 2-4 0-8 2-12Z" /></svg>
    case 'flow':
      return <svg viewBox="0 0 32 32" aria-hidden="true" {...shared}><path d="M6 24h6l4-8h5l5-8" /><circle cx="6" cy="24" r="2" /><circle cx="16" cy="16" r="2" /><circle cx="26" cy="8" r="2" /><path d="M6 7v8h6" /></svg>
    case 'code':
      return <svg viewBox="0 0 32 32" aria-hidden="true" {...shared}><path d="m11 9-7 7 7 7m10-14 7 7-7 7m-3-19-4 24" /></svg>
    case 'window':
      return <svg viewBox="0 0 32 32" aria-hidden="true" {...shared}><rect x="4" y="6" width="24" height="20" rx="2" /><path d="M4 11h24M9 8.5h.1m3 0h.1M10 16l-3 2 3 2m4 0h7" /></svg>
    case 'branch':
      return <svg viewBox="0 0 32 32" aria-hidden="true" {...shared}><circle cx="8" cy="7" r="3" /><circle cx="8" cy="25" r="3" /><circle cx="24" cy="7" r="3" /><path d="M8 10v12m3-6h5a8 8 0 0 0 8-8" /></svg>
    default:
      return <svg viewBox="0 0 32 32" aria-hidden="true" {...shared}><rect x="4" y="6" width="24" height="20" rx="2" /><path d="m9 13 4 3-4 3m7 0h7" /></svg>
  }
}

function formatDate(date) {
  return new Intl.DateTimeFormat(undefined, { year: 'numeric', month: 'short', day: 'numeric' }).format(new Date(date))
}

function App() {
  const [projects, setProjects] = useState(FEATURED_PROJECTS)
  const [projectsState, setProjectsState] = useState('loading')
  const [refreshedAt, setRefreshedAt] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('top')

  const loadProjects = useCallback(async (signal) => {
    setProjectsState('loading')

    try {
      const response = await fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?type=owner&sort=updated&per_page=100`,
        { headers: { Accept: 'application/vnd.github+json' }, signal },
      )

      if (!response.ok) throw new Error(`GitHub returned ${response.status}`)
      const repositories = await response.json()
      const featuredIds = new Set(FEATURED_PROJECTS.map((project) => project.id.toLowerCase()))
      const additionalProjects = repositories
        .filter((repository) => !repository.fork && !repository.archived && repository.name !== PORTFOLIO_REPOSITORY && !featuredIds.has(repository.name.toLowerCase()))
        .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
        .slice(0, 3)

      setProjects([...FEATURED_PROJECTS, ...additionalProjects])
      setRefreshedAt(new Date())
      setProjectsState('ready')
    } catch (error) {
      if (error.name !== 'AbortError') {
        setProjects(FEATURED_PROJECTS)
        setProjectsState('stale')
      }
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    loadProjects(controller.signal)
    return () => controller.abort()
  }, [loadProjects])

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined

    document.body.classList.add('motion-ready')
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    document.querySelectorAll('[data-reveal]').forEach((element) => revealObserver.observe(element))

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id)
      })
    }, { rootMargin: '-25% 0px -65% 0px' })
    document.querySelectorAll('main section[id]').forEach((section) => sectionObserver.observe(section))

    return () => {
      revealObserver.disconnect()
      sectionObserver.disconnect()
      document.body.classList.remove('motion-ready')
    }
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="nav-wrap">
        <nav className="nav" aria-label="Main navigation">
          <a className="brand" href="#top" aria-label="Nnanna Divine home"><span>ND</span></a>
          <button className="menu-button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <span></span><span></span>
          </button>
          <div className={`nav-links${menuOpen ? ' open' : ''}`}>
            {[
              ['top', 'Home'],
              ['about', 'About'],
              ['work', 'Work'],
              ['career', 'Career focus'],
              ['skills', 'Skills'],
              ['contact', 'Contact'],
            ].map(([id, label]) => (
              <a href={`#${id}`} key={id} className={activeSection === id ? 'active' : ''} aria-current={activeSection === id ? 'location' : undefined} onClick={closeMenu}>
                <NavIcon name={id} />
                <span>{label}</span>
              </a>
            ))}
            <a className="mobile-cv-link" href={CV_VIEW_URL} onClick={closeMenu}><NavIcon name="cv" /><span>View CV</span></a>
          </div>
          <a className="nav-cta" href={CV_URL} download="Nnanna-Divine-CV.pdf"><NavIcon name="cv" /><span>Download CV</span><ArrowIcon /></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-grid" aria-hidden="true"></div>
          <div className="hero-copy" data-reveal>
            <p className="eyebrow"><span></span> Aba, Nigeria <b>/</b> Open to remote</p>
            <h1>Data that moves ideas <em>into action.</em></h1>
            <p className="hero-role">Data Analyst <span>·</span> Applied Machine Learning <span>·</span> Python Backend</p>
            <p className="hero-lede">I turn SQL and Power BI reporting, machine learning pipelines, and lightweight Python apps into clear, useful tools for better decisions.</p>
            <div className="hero-actions">
              <a className="primary-button" href="#work">Explore selected work <ArrowIcon /></a>
              <a className="text-button" href={CV_URL} download="Nnanna-Divine-CV.pdf">Download CV ↓</a>
              <a className="text-button" href={CV_VIEW_URL}>View printable CV</a>
            </div>
          </div>
          <div className="hero-panel" aria-label="Professional overview" data-reveal>
            <div className="panel-top">
              <span>DATA / MODELS / SOFTWARE</span>
              <span className="status-dot">Available</span>
            </div>
            <div className="profile-mark">
              <div className="orbit orbit-one"></div>
              <div className="orbit orbit-two"></div>
              <div className="profile-core">ND</div>
            </div>
            <div className="panel-stats">
              <div><strong>SQL</strong><span>Insights & reporting</span></div>
              <div><strong>ML</strong><span>Practical pipelines</span></div>
            </div>
          </div>
        </section>

        <section className="ticker" aria-label="Areas of expertise">
          <div><span>Data & BI</span><i></i><span>Machine Learning</span><i></i><span>Python Backend</span><i></i><span>Applied Analytics</span></div>
        </section>

        <section className="about section" id="about" data-reveal>
          <div><p className="section-label">01 / Profile</p></div>
          <div className="about-copy">
            <h2>Engineering a clearer path from <span>data to decisions.</span></h2>
            <div className="about-columns">
              <p>I build SQL and Power BI reporting, shape data into practical machine learning pipelines, and create FastAPI and Streamlit apps that make analysis easier to use.</p>
              <p>A 3MTT Fellow with ongoing training at RAD5 Tech Hub, I am based in Aba, Nigeria and open to remote opportunities in analytics, applied ML, and Python backend development.</p>
            </div>
          </div>
        </section>

        <section className="work section" id="work" data-reveal>
          <div className="section-heading">
            <div><p className="section-label">02 / Selected projects</p><h2>Work built to be useful.</h2></div>
            <div className="project-controls">
              <button className="outline-button refresh-button" onClick={() => loadProjects()} disabled={projectsState === 'loading'}>
                {projectsState === 'loading' ? 'Syncing…' : 'Refresh projects'}
              </button>
              <a className="outline-button github-button" href={`https://github.com/${GITHUB_USERNAME}`} target="_blank" rel="noreferrer">View GitHub <ArrowIcon /></a>
            </div>
          </div>
          {refreshedAt && <p className="project-updated" aria-live="polite">Synced with GitHub at {refreshedAt.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</p>}
          {projectsState === 'stale' && <p className="project-updated" role="status">GitHub is temporarily unavailable; showing the saved featured projects.</p>}
          <div className="project-list" aria-live="polite" aria-busy={projectsState === 'loading'}>
            {projects.map((project, index) => {
              const tags = [...new Set([project.language, ...(project.topics || [])].filter(Boolean))].slice(0, 3)
              return (
                <a className="project" href={project.html_url} target="_blank" rel="noreferrer" key={project.id}>
                  <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
                  <div className="project-main">
                    <p>{project.language || 'Project'} <span className="project-date">{project.updated_at ? `· Updated ${formatDate(project.updated_at)}` : '· Selected project'}</span></p>
                    <h3>{project.name.replaceAll('-', ' ')}</h3>
                    <span className="project-description">{project.description || 'A public project by Nnanna Divine. Visit the repository for details.'}</span>
                    <div className="tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  </div>
                  <span className="project-arrow"><ArrowIcon /></span>
                </a>
              )
            })}
          </div>
        </section>

        <section className="career-focus section" id="career" data-reveal>
          <div><p className="section-label">03 / Career focus</p></div>
          <div className="career-focus-content">
            <h2>Ready to grow through <span>hands-on work.</span></h2>
            <div className="career-focus-note">
              <article>
                <span className="career-focus-mark" aria-hidden="true">01</span>
                <div>
                  <h3>Seeking a first professional opportunity</h3>
                  <p>Open to entry-level roles in data analytics, applied machine learning, and Python backend development. Selected projects and ongoing training demonstrate my practical work.</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="milestones section" id="background" data-reveal>
          <div><p className="section-label">04 / Training</p></div>
          <div>
            <h2>Learning that <span>keeps moving.</span></h2>
            <div className="milestone-list">
              {MILESTONES.map(([title, detail], index) => (
                <article key={title}><span>{String(index + 1).padStart(2, '0')}</span><h3>{title}</h3><p>{detail}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section className="skills section" id="skills" data-reveal>
          <div><p className="section-label">05 / Stack</p></div>
          <div className="skills-content">
            <h2>A considered toolkit for <span>the full data lifecycle.</span></h2>
            <div className="skill-groups">
              {SKILL_GROUPS.map(({ title, skills }) => (
                <section className="skill-group" key={title} aria-label={title}>
                  <div className="skill-group-heading"><h3>{title}</h3><span>{String(skills.length).padStart(2, '0')} tools</span></div>
                  <div className="skill-grid">
                    {skills.map(([label, icon]) => (
                      <article className="skill-tile" key={label}>
                        <SkillIcon type={icon} />
                        <span>{label}</span>
                      </article>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </section>

        <section className="contact section" id="contact" data-reveal>
          <p className="section-label">06 / Contact</p>
          <div className="contact-inner">
            <p>Have an opportunity or idea?</p>
            <h2>Let&apos;s make the next step <span>meaningful.</span></h2>
            <a className="contact-button" href="mailto:Nnannadivinechibueze1@outlook.com">Nnannadivinechibueze1@outlook.com <ArrowIcon /></a>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#top"><span>ND</span></a>
        <p>© {new Date().getFullYear()} Nnanna Divine · Aba, Nigeria</p>
        <div>
          <a href="https://github.com/NnannaDivine" target="_blank" rel="noreferrer">GitHub</a>
          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="mailto:Nnannadivinechibueze1@outlook.com">Email</a>
        </div>
      </footer>
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
