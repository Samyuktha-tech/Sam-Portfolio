import { useState } from "react";

import {
  Code2,
  Mail,
  Menu,
  X,
  ArrowUpRight,
  ExternalLink,
  Download,
  MapPin,
  Server,
  Database,
  Terminal,
  Layers,
  Smartphone,
  Sparkles,
  BriefcaseBusiness,
  GraduationCap,
  Globe,
  Send,
  Phone,
} from "lucide-react";

import "./App.css";

const skills = [
  {
    title: "Frontend Development",
    icon: Code2,
    items: ["React.js", "React Native", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS"]
  },
  {
    title: "Backend Development",
    icon: Server,
    items: ["Node.js", "Express.js", "Python", "FastAPI", "REST APIs", "JWT Authentication"]
  },
  {
    title: "Database & State",
    icon: Database,
    items: ["PostgreSQL", "MongoDB", "MySQL", "SQL", "Redux", "Context API"]
  },
  {
    title: "Tools & Deployment",
    icon: Terminal,
    items: ["Git", "Code2", "Postman", "Render", "Vercel", "Neon", "Firebase"]
  }
];

const projects = [
  {
    number: "01",
    name: "Sweety",
    subtitle: "Blood Glucose Tracking Application",
    description:
      "A full-stack application for managing blood glucose readings, secure user accounts and insightful health reports.",
    stack: ["React", "Node.js", "Express", "PostgreSQL", "JWT"],
    features: [
      "Secure registration and login with JWT authentication",
      "Glucose reading management with validation",
      "Daily and monthly reporting with statistics",
      "Responsive dashboard and data visualization"
    ],
    live: "https://sweety-blood-glucose-tracker-rho.vercel.app",
    github: "https://github.com/Samyuktha-tech/Sweety-Blood-Glucose-Tracker",
    style: "project-purple",
    icon: "S"
  },
  {
    number: "02",
    name: "TiffinDesk",
    subtitle: "Restaurant Management Application",
    description:
      "A restaurant management application that brings menu management, order workflows and dashboard statistics together.",
    stack: ["React", "Python", "FastAPI", "PostgreSQL", "Neon"],
    features: [
      "Interactive restaurant dashboard",
      "Menu creation, editing and deletion",
      "Order management and status updates",
      "11 REST API endpoints with database integration"
    ],
    live: "https://prac-proj-sigma.vercel.app",
    github: "https://github.com/Samyuktha-tech/Prac_proj",
    style: "project-cyan",
    icon: "T"
  },
  {
    number: "03",
    name: "Cross-Platform Mobile App",
    subtitle: "Android & iOS Application Development",
    description:
      "Cross-platform mobile application development experience focused on reusable interfaces, API integration and Firebase services.",
    stack: ["React Native", "JavaScript", "TypeScript", "Firebase"],
    features: [
      "Reusable mobile UI components",
      "REST API integration",
      "Firebase authentication and OTP verification",
      "Push notifications using Firebase Cloud Messaging"
    ],
    live: null,
    github: null,
    style: "project-pink",
    icon: "M"
  }
];

const experience = [
  "Developed responsive web application features using React, JavaScript and TypeScript.",
  "Created reusable components and implemented React Hooks and state management.",
  "Built backend services and REST APIs using Node.js, Express.js and Python FastAPI.",
  "Worked with PostgreSQL, SQL, authentication, API validation and CRUD operations.",
  "Developed cross-platform mobile features using React Native for Android and iOS.",
  "Integrated Firebase Authentication, OTP verification and push notifications."
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navItems = [
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Experience", "#experience"],
    ["Projects", "#projects"],
    ["Contact", "#contact"]
  ];

  return (
    <>
      <header className="navbar">
        <div className="nav-inner">
          <a className="brand" href="#home" onClick={closeMenu}>
            Samyuktha<span>.</span>
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>

          <nav className={menuOpen ? "nav-links open" : "nav-links"}>
            {navItems.map(([label, href]) => (
              <a key={label} href={href} onClick={closeMenu}>
                {label}
              </a>
            ))}
            <a className="nav-contact" href="#contact" onClick={closeMenu}>
              Let's Talk <ArrowUpRight size={16} />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero-section section-container" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="availability-dot" />
              Available for opportunities
            </div>

            <p className="eyebrow intro-typing">
  HELLO, I'M SAMYUKTHA GV
</p>

            <h1>
              I build things
              <br />
              for the <span className="gradient-text">digital world.</span>
            </h1>

            <h2 className="hero-role">
              Full Stack Developer <span>·</span> MERN Stack <span>·</span> React Native
            </h2>

            <p className="hero-description">
              Software developer with 6+ months of professional experience
              building responsive web applications, backend services and
              cross-platform mobile experiences. I enjoy turning ideas into
              practical, user-focused software.
            </p>

            <div className="hero-actions">
              <a className="btn btn-primary explore-btn" href="#projects">
  Explore My Work <ArrowUpRight size={18} />
</a>
             <a
  className="btn btn-outline"
  href="/Samyuktha_Resume.pdf"
  download="Samyuktha-GV-Resume.pdf"
>
  Download Resume <Download size={17} />
</a>
            </div>

            <div className="social-links">
              <a href="https://github.com/Samyuktha-tech" target="_blank" rel="noreferrer" aria-label="Code2">
                <Code2 />
              </a>
              <a
  href="https://www.linkedin.com/in/samyuktha-g-v-25085a343/"
  target="_blank"
  rel="noreferrer"
  aria-label="LinkedIn"
>
  <span className="linkedin-icon">in</span>
</a>
              <a href="mailto:samyuvenkat.2005@gmail.com" aria-label="Email">
                <Mail />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="hero-glow" />
            <div className="code-card">
              <div className="code-top">
                <div className="window-dots"><i /><i /><i /></div>
                <span>developer.js</span>
              </div>
              <div className="code-body">
                <p><span className="code-purple">const</span> developer = {"{"}</p>
                <p className="indent"><span className="code-blue">name</span>: <span className="code-green">"Samyuktha"</span>,</p>
                <p className="indent"><span className="code-blue">role</span>: <span className="code-green">"Full Stack Developer"</span>,</p>
                <p className="indent"><span className="code-blue">passion</span>: <span className="code-green">"Building solutions"</span>,</p>
                <p className="indent"><span className="code-blue">focus</span>: [</p>
                <p className="indent more"><span className="code-orange">"Web Development"</span>,</p>
                <p className="indent more"><span className="code-orange">"Mobile Applications"</span></p>
                <p className="indent">]</p>
                <p>{"};"}</p>
                <p className="code-comment">// Always learning. Always building.</p>
              </div>
              <div className="code-footer">
                <span><span className="availability-dot" /> Open to work</span>
                <span>India · 2026</span>
              </div>
            </div>
            <div className="floating-chip chip-react"><Code2 size={17} /> React Developer</div>
            <div className="floating-chip chip-api"><Layers size={17} /> Full Stack</div>
            <div className="floating-chip chip-mobile"><Smartphone size={17} /> Mobile Apps</div>
          </div>
          <a className="scroll-indicator" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
        </section>

        <section className="section-container about-section" id="about">
          <div className="section-heading">
            <p className="eyebrow"><Sparkles size={15} /> GET TO KNOW ME</p>
            <h2>A little about <span className="gradient-text">my journey.</span></h2>
            <p>Curiosity, continuous learning and building meaningful software.</p>
          </div>

          <div className="about-grid">
            <div className="about-copy">
              <h3>From ideas to <span className="text-accent">working applications.</span></h3>
              <p>
                I'm a Full Stack Developer with professional experience at
                Onruyl Private Limited, where I worked on web and mobile
                application development.
              </p>
              <p>
                My experience includes building reusable React interfaces,
                integrating REST APIs, developing backend functionality and
                working with relational databases. I have also contributed to
                React Native application development for Android and iOS.
              </p>
              <p>
                I enjoy understanding how different parts of an application
                work together and creating reliable, responsive experiences
                for users.
              </p>
              <a className="text-link" href="#contact">Let's connect <ArrowUpRight size={17} /></a>
            </div>

            <div className="about-stats">
              <div className="stat-card">
                <span className="stat-number">6+</span>
                <span className="stat-label">Months professional experience</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">02</span>
                <span className="stat-label">Live full-stack projects</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">03</span>
                <span className="stat-label">Featured development projects</span>
              </div>
              <div className="stat-card">
                <span className="stat-number">Web +</span>
                <span className="stat-label">Cross-platform mobile development</span>
              </div>
            </div>
          </div>
        </section>

        <section className="skills-section" id="skills">
          <div className="section-container">
            <div className="section-heading">
              <p className="eyebrow"><Code2 size={15} /> MY TOOLKIT</p>
              <h2>Technologies I <span className="gradient-text">work with.</span></h2>
              <p>Tools and technologies I've used across my development work.</p>
            </div>

            <div className="skills-grid">
              {skills.map((group) => {
                const Icon = group.icon;
                return (
                  <article className="skill-card" key={group.title}>
                    <div className="skill-icon"><Icon size={23} /></div>
                    <h3>{group.title}</h3>
                    <div className="skill-tags">
                      {group.items.map((item) => <span key={item}>{item}</span>)}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section-container experience-section" id="experience">
          <div className="section-heading">
            <p className="eyebrow"><BriefcaseBusiness size={15} /> PROFESSIONAL JOURNEY</p>
            <h2>Experience that <span className="gradient-text">shaped me.</span></h2>
            <p>My professional development experience.</p>
          </div>

          <article className="experience-card">
            <div className="experience-marker"><BriefcaseBusiness size={22} /></div>
            <div className="experience-main">
              <div className="experience-top">
                <div>
                  <h3>Software Developer</h3>
                  <p className="company-name">Onruyl Private Limited</p>
                </div>
                <span className="experience-date">March 2026 – September 2026</span>
              </div>
              <p className="experience-summary">
                Full Stack & Mobile Application Development
              </p>
              <ul className="experience-list">
                {experience.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <div className="skill-tags">
                {["React.js", "React Native", "Node.js", "Express.js", "Python", "FastAPI", "PostgreSQL", "Firebase"].map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          </article>

          <article className="education-card">
            <div className="education-icon"><GraduationCap size={23} /></div>
            <div>
              <p className="eyebrow">EDUCATION</p>
              <h3>Bachelor of Technology – Artificial Intelligence and Data Science</h3>
              <p>Mepco Schlenk Engineering College, Sivakasi</p>
              <span className="education-meta">Graduation: 2026 <span>·</span> CGPA: 7.4/10</span>
            </div>
          </article>
        </section>

        <section className="projects-section" id="projects">
          <div className="section-container">
            <div className="section-heading">
              <p className="eyebrow"><Globe size={15} /> SELECTED WORK</p>
              <h2>Projects I've <span className="gradient-text">brought to life.</span></h2>
              <p>Practical applications built through hands-on development.</p>
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <article className={`project-card ${project.style}`} key={project.number}>
                  <div className="project-visual">
                    <span className="project-number">{project.number} / PROJECT</span>
                    <div className="project-monogram">{project.icon}</div>
                    <div className="project-visual-caption">{project.name}</div>
                  </div>
                  <div className="project-content">
                    <p className="project-subtitle">{project.subtitle}</p>
                    <h3>{project.name}</h3>
                    <p className="project-description">{project.description}</p>
                    <ul className="project-features">
                      {project.features.map((feature) => <li key={feature}>{feature}</li>)}
                    </ul>
                    <div className="skill-tags project-tags">
                      {project.stack.map((item) => <span key={item}>{item}</span>)}
                    </div>
                    <div className="project-links">
                      {project.live && (
                        <a href={project.live} target="_blank" rel="noreferrer" className="btn btn-primary">
                          Live Demo <ExternalLink size={16} />
                        </a>
                      )}
                      {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-outline">
                          Source Code <Code2 size={16} />
                        </a>
                      )}
                      {!project.live && (
                        <span className="project-private-note">Professional experience project</span>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-container contact-section" id="contact">
          <div className="contact-card">
            <div className="contact-orb" />
            <p className="eyebrow"><Send size={15} /> HAVE A PROJECT IN MIND?</p>
            <h2>Let's build something <span className="gradient-text">great together.</span></h2>
            <p className="contact-description">
              I'm interested in opportunities where I can contribute,
              collaborate and continue growing as a developer.
              Feel free to reach out!
            </p>
            <a className="btn btn-primary contact-cta" href="mailto:samyuvenkat.2005@gmail.com">
              Say Hello <ArrowUpRight size={18} />
            </a>

            <div className="contact-details">
              <a href="mailto:samyuvenkat.2005@gmail.com"><Mail size={18} /> samyuvenkat.2005@gmail.com</a>
              <a href="tel:+919025290765"><Phone size={18} /> +91 90252 90765</a>
<a
  href="https://www.linkedin.com/in/samyuktha-g-v-25085a343/"
  target="_blank"
  rel="noreferrer"
>
  <span className="linkedin-icon">in</span> LinkedIn Profile
</a>
              <a href="https://github.com/Samyuktha-tech" target="_blank" rel="noreferrer"><Code2 size={18} /> GitHub Profile</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#home">Samyuktha<span>.</span></a>
        <p>Designed & built with React. © 2026 Samyuktha GV.</p>
        <a href="#home" className="back-top">Back to top ↑</a>
      </footer>
    </>
  );
}

export default App;
