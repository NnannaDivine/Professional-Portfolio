import React from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const projects = [
  {
    number: '01',
    title: 'Primeor Solutions Analytics',
    category: 'Data analytics',
    description: 'An end-to-end Excel, SQL Server and Power BI internship project turning raw operational data into clear business reporting.',
    stack: ['Excel', 'SQL Server', 'Power BI'],
    link: 'https://github.com/NnannaDivine/Primeor-Solutions-Internship-Project',
  },
  {
    number: '02',
    title: 'Retail Sales Analysis',
    category: 'Business intelligence',
    description: 'A portfolio-ready sales analysis project focused on structured exploration, useful metrics and decision-support insights.',
    stack: ['Python', 'Pandas', 'Power BI'],
    link: 'https://github.com/NnannaDivine/Retail-Sales-Analysis',
  },
  {
    number: '03',
    title: 'Market Basket Analysis',
    category: 'Machine learning',
    description: 'A Python and Streamlit application for discovering product relationships and visualizing market basket patterns.',
    stack: ['Python', 'Streamlit', 'ML'],
    link: 'https://github.com/NnannaDivine/Market-Basket-Analysis',
  },
]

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

function App() {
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
              <p className="section-label">02 / Selected work</p>
              <h2>Projects with purpose.</h2>
            </div>
            <a className="outline-button" href="https://github.com/NnannaDivine" target="_blank" rel="noreferrer">
              View GitHub <ArrowIcon />
            </a>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <a className="project" href={project.link} target="_blank" rel="noreferrer" key={project.title}>
                <span className="project-number">{project.number}</span>
                <div className="project-main">
                  <p>{project.category}</p>
                  <h3>{project.title}</h3>
                  <span className="project-description">{project.description}</span>
                  <div className="tags">
                    {project.stack.map((item) => <span key={item}>{item}</span>)}
                  </div>
                </div>
                <span className="project-arrow"><ArrowIcon /></span>
              </a>
            ))}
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
        <p>© 2026 Nnanna Divine</p>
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
