import './App.css'

const skills = [
  { title: 'Programming', items: ['C', 'C++', 'Java', 'Python', 'JavaScript'] },
  { title: 'Frontend', items: ['HTML', 'CSS', 'React', 'Flutter', 'Dart'] },
  { title: 'Backend & Database', items: ['PHP', 'Laravel', 'MySQL', 'SQLite', 'REST APIs'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'VS Code'] },
]

const projects = [
  {
    name: 'CampusConnect',
    role: 'Backend Development',
    status: 'COMPLETED',
    description:
      'A completed project where I contributed to backend development and worked on server-side functionality.',
    tech: [],
    links: [
      { label: 'View Source Code', url: 'https://github.com/missasra012-sudo/e.g.-campus-connect' },
    ],
  },
  {
    name: 'AlumniTrack',
    role: 'Frontend & Backend Development',
    status: 'COMPLETED',
    description:
      'A completed website project where I contributed to both frontend and backend development.',
    tech: [],
  },
  {
    name: 'SymbioCare',
    role: 'Human + Pet Healthcare',
    status: 'IN DEVELOPMENT',
    description:
      'A healthcare application designed to bring human and pet healthcare services together in one platform. The project is currently under development.',
    tech: ['Flutter', 'PHP / Laravel', 'MySQL'],
    links: [
      { label: 'Frontend Repository', url: 'https://github.com/missasra012-sudo/major_project' },
      { label: 'Backend Repository', url: 'https://github.com/missasra012-sudo/symbiocare-backend' },
    ],
  },
]

function App() {
  return (
    <>
      <header className="navbar">
        <a className="brand" href="#home">Asra<span>.</span></a>
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact" className="nav-contact">Contact ↗</a>
        </nav>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot"></span>
              COMPUTER SCIENCE DIPLOMA STUDENT
            </div>

            <p className="eyebrow">HELLO, I'M</p>
            <h1>Asra<span>.</span></h1>
            <h2>Fresher</h2>
            <p className="hero-description">
              I build digital experiences and explore technology through
              frontend development, mobile applications and backend systems.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">Explore Projects ↗</a>
              <a href="#contact" className="btn btn-outline">Get in Touch</a>
            </div>

            <div className="hero-socials">
              <a href="https://github.com/missasra012-sudo" target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              <span>•</span>
              <a href="https://www.linkedin.com/in/asra-596909393/" target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
              <span>•</span>
              <a href="mailto:missasra012@gmail.com">Email ↗</a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow"></div>
            <div className="code-card">
              <div className="code-top">
                <span></span><span></span><span></span>
                <small>developer.js</small>
              </div>
              <div className="code-content">
                <p><span className="code-purple">const</span> developer = {'{'}</p>
                <p className="indent"><span className="code-blue">name</span>: <span className="code-green">'Asra'</span>,</p>
                <p className="indent"><span className="code-blue">role</span>: <span className="code-green">'Developer'</span>,</p>
                <p className="indent"><span className="code-blue">learning</span>: <span className="code-green">'Always'</span>,</p>
                <p className="indent"><span className="code-blue">building</span>: <span className="code-green">'Ideas'</span></p>
                <p>{'}'}</p>
                <br />
                <p><span className="code-purple">console</span>.log(<span className="code-green">'Hello World!'</span>)</p>
                <div className="code-cursor"></div>
              </div>
              <div className="code-footer">
                <span>●</span> Open to learning & opportunities
              </div>
            </div>
            <div className="floating-tag tag-one">React</div>
            <div className="floating-tag tag-two">Flutter</div>
            <div className="floating-tag tag-three">Laravel</div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="section-heading">
            <p className="eyebrow">GET TO KNOW ME</p>
            <h2>About <span>Me</span></h2>
          </div>
          <div className="about-card">
            <div className="about-mark">AS<span>.</span></div>
            <div>
              <h3>Curious mind. Creative builder.</h3>
              <p>
                I'm a Computer Science diploma student interested in software
                development. I enjoy learning programming, developing
                applications and solving problems through technology.
              </p>
              <p>
                I have worked on projects including CampusConnect and
                AlumniTrack, and I'm currently developing SymbioCare,
                a healthcare project for both humans and pets.
              </p>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="section-heading">
            <p className="eyebrow">WHAT I WORK WITH</p>
            <h2>My <span>Skills</span></h2>
            <p className="section-description">
              Technologies and tools I have learned and used in my projects.
            </p>
          </div>
          <div className="skills-grid">
            {skills.map((group) => (
              <article className="skill-card" key={group.title}>
                <h3>{group.title}</h3>
                <div className="skill-tags">
                  {group.items.map((item) => <span key={item}>{item}</span>)}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="projects">
          <div className="section-heading">
            <p className="eyebrow">MY DEVELOPMENT WORK</p>
            <h2>Featured <span>Projects</span></h2>
            <p className="section-description">
              Projects I have contributed to, with my role and current project status.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.name}>
                <div className="project-visual">
                  <div className="project-symbol">
                    {index === 0 ? 'CC' : index === 1 ? 'AT' : '∞'}
                  </div>
                  <p>{project.name.toUpperCase()}</p>
                  <span>{project.role}</span>
                </div>
                <div className="project-info">
                  <div className={`project-status ${project.status === 'COMPLETED' ? 'completed' : ''}`}>
                    {project.status}
                  </div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  {project.tech.length > 0 && (
                    <div className="project-tech">
                      {project.tech.map((item) => <span key={item}>{item}</span>)}
                    </div>
                  )}
                  {project.links?.length > 0 && (
                    <div className="project-links">
                      {project.links.map((link) => (
                        <a
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          key={link.label}
                        >
                          {link.label} ↗
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="education">
          <div className="section-heading">
            <p className="eyebrow">MY ACADEMIC JOURNEY</p>
            <h2><span>Education</span></h2>
          </div>
          <div className="education-card">
            <div className="education-year">2024 — 2027</div>
            <div>
              <h3>Diploma in Computer Science</h3>
              <p>Government Polytechnic College, Kota</p>
              <p className="education-detail">
                Currently in 5th Semester · Expected completion: 2027
              </p>
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="section-heading">
            <p className="eyebrow">LET'S CONNECT</p>
            <h2>Have an idea? <span>Let's talk.</span></h2>
            <p className="section-description">
              I'm interested in learning, collaborating and exploring
              opportunities in software development.
            </p>
          </div>
          <a className="btn btn-primary" href="mailto:missasra012@gmail.com">
            Say Hello ↗
          </a>
          <div className="contact-links">
            <a href="mailto:missasra012@gmail.com">missasra012@gmail.com</a>
            <a href="https://github.com/missasra012-sudo" target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href="https://www.linkedin.com/in/asra-596909393/" target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand" href="#home">Asra<span>.</span></a>
        <p>Designed & built by Asra · 2026</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  )
}

export default App




