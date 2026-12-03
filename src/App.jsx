import { useState, useEffect } from "react";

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
    image: "/project-images/sweety.png",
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
    image: "/project-images/tiffindesk.png",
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
    image: "/project-images/mobile-app.png",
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
  useEffect(() => {
  const section = document.querySelector(".about-section");

  if (!section) return;

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        section.classList.add("about-visible");

        const counters = section.querySelectorAll("[data-count]");

        counters.forEach((counter) => {
          const target = Number(counter.dataset.count);
          let current = 0;

          const duration = 1200;
          const steps = 40;
          const increment = target / steps;

          const timer = setInterval(() => {
            current += increment;

            if (current >= target) {
              counter.textContent = `${target}${counter.dataset.suffix || ""}`;
              clearInterval(timer);
            } else {
              counter.textContent = `${Math.floor(current)}${counter.dataset.suffix || ""}`;
            }
          }, duration / steps);
        });

        observer.disconnect();
      }
    },
    { threshold: 0.25 }
  );

  observer.observe(section);

  return () => observer.disconnect();
}, []);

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
    <p className="eyebrow">
      <Sparkles size={15} /> GET TO KNOW ME
    </p>

    <h2 className="career-title">
      A little about <span className="gradient-text">my journey.</span>
    </h2>

    <p>
      Curiosity, continuous learning and building meaningful software.
    </p>
  </div>

  <div className="about-grid journey-grid">
    {/* LEFT SIDE — DEVELOPER JOURNEY */}
    <div className="journey-content">
      <span className="journey-label">01 — INTRODUCTION</span>

      <h3>
        Turning ideas into <span className="text-accent">real experiences.</span>
      </h3>

      <div className="journey-timeline">
        <article className="journey-step">
          <span className="journey-step-number">01</span>
          <div>
            <h4>Frontend development</h4>
            <p>Building responsive and reusable interfaces with React.</p>
          </div>
        </article>

        <article className="journey-step">
          <span className="journey-step-number">02</span>
          <div>
            <h4>Full-stack development</h4>
            <p>
              Connecting REST APIs, backend functionality and relational
              databases.
            </p>
          </div>
        </article>

        <article className="journey-step">
          <span className="journey-step-number">03</span>
          <div>
            <h4>Mobile application development</h4>
            <p>
              Working with React Native to build Android and iOS experiences.
            </p>
          </div>
        </article>
      </div>

      <a className="text-link journey-connect" href="#contact">
        Let's connect <ArrowUpRight size={17} />
      </a>
    </div>

    {/* RIGHT SIDE — ACHIEVEMENT CARDS */}
    <div className="about-stats journey-stats">
      <div className="stat-card journey-stat-card">
        <span className="stat-number">
          <span data-count="6">0</span>+
        </span>
        <strong>Months</strong>
        <span className="stat-label">Professional experience</span>
      </div>

      <div className="stat-card journey-stat-card">
        <span className="stat-number">
          <span data-count="2">0</span>
        </span>
        <strong>Live projects</strong>
        <span className="stat-label">Full-stack applications</span>
      </div>

      <div className="stat-card journey-stat-card">
        <span className="stat-number">
          <span data-count="3">0</span>
        </span>
        <strong>Projects</strong>
        <span className="stat-label">Featured development work</span>
      </div>

      <div className="stat-card journey-stat-card web-mobile-card">
        <span className="stat-number">Web +</span>
        <strong>Mobile</strong>
        <span className="stat-label">Cross-platform experience</span>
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

<div className="tech-marquee">

  {/* ROW 1 - Frontend + Deployment */}
  <div className="tech-track track-left">

    <div className="tech-group">
      <img src="/tech-stack/html.png" alt="HTML5" />
      <img src="/tech-stack/css.png" alt="CSS3" />
      <img src="/tech-stack/react.png" alt="React" />
      <img src="/tech-stack/render.png" alt="Render" />
      <img src="/tech-stack/vercel.png" alt="Vercel" />
      <img src="/tech-stack/git.png" alt="Git" />
    </div>

    <div className="tech-group" aria-hidden="true">
      <img src="/tech-stack/html.png" alt="" />
      <img src="/tech-stack/css.png" alt="" />
      <img src="/tech-stack/react.png" alt="" />
      <img src="/tech-stack/render.png" alt="" />
      <img src="/tech-stack/vercel.png" alt="" />
      <img src="/tech-stack/git.png" alt="" />
    </div>

  </div>

  {/* ROW 2 - Backend + Database */}
  <div className="tech-track track-right">

    <div className="tech-group">
      <img src="/tech-stack/jira.png" alt="Jira" />
      <img src="/tech-stack/postman.png" alt="Postman" />
      <img src="/tech-stack/mongodb.png" alt="MongoDB" />
      <img src="/tech-stack/postgresql.png" alt="PostgreSQL" />
      <img src="/tech-stack/python.png" alt="Python" />
      <img src="/tech-stack/nodejs.png" alt="Node.js" />
    </div>

    <div className="tech-group" aria-hidden="true">
      <img src="/tech-stack/jira.png" alt="" />
      <img src="/tech-stack/postman.png" alt="" />
      <img src="/tech-stack/mongodb.png" alt="" />
      <img src="/tech-stack/postgresql.png" alt="" />
      <img src="/tech-stack/python.png" alt="" />
      <img src="/tech-stack/nodejs.png" alt="" />
    </div>

  </div>

</div>

          </div>
        </section>

        
<section className="career-section" id="experience">
  <div className="section-container">

    <div className="section-heading">
      <p className="eyebrow">
        <BriefcaseBusiness size={15} /> MY PROFESSIONAL JOURNEY
      </p>
      <h2 className="career-title">
  Experience & <span className="gradient-text">Education.</span>
</h2>
      <p>A journey of learning, building and growing as a developer.</p>
    </div>

    {/* PROFESSIONAL EXPERIENCE SPOTLIGHT */}
    <article className="experience-spotlight">

      <div className="experience-spotlight-top">
        <div className="experience-company-icon">
          <BriefcaseBusiness size={28} />
        </div>

        <div className="experience-company-details">
          <span className="career-label">PROFESSIONAL EXPERIENCE</span>
          <h3>Software Developer</h3>
          <p>Onruyl Private Limited</p>
        </div>

        <span className="career-period">
          March 2026 – September 2026
        </span>
      </div>

      <div className="experience-divider" />

      <h4>Full Stack & Mobile Application Development</h4>

      <div className="achievement-grid">
        <div className="achievement-item">
          <span className="achievement-number">01</span>
          <p>Developed responsive web application features using React, JavaScript and TypeScript.</p>
        </div>

        <div className="achievement-item">
          <span className="achievement-number">02</span>
          <p>Created reusable components and implemented React Hooks and state management.</p>
        </div>

        <div className="achievement-item">
          <span className="achievement-number">03</span>
          <p>Built backend services and REST APIs using Node.js, Express.js and Python FastAPI.</p>
        </div>

        <div className="achievement-item">
          <span className="achievement-number">04</span>
          <p>Worked with PostgreSQL, SQL, authentication, API validation and CRUD operations.</p>
        </div>

        <div className="achievement-item">
          <span className="achievement-number">05</span>
          <p>Developed cross-platform mobile features using React Native for Android and iOS.</p>
        </div>

        <div className="achievement-item">
          <span className="achievement-number">06</span>
          <p>Integrated Firebase Authentication, OTP verification and push notifications.</p>
        </div>
      </div>

      <div className="experience-divider" />

      <div className="experience-tech">
        <span>TECHNOLOGIES USED</span>
        <div className="skill-tags">
          {["React.js", "React Native", "Node.js", "Express.js", "Python", "FastAPI", "PostgreSQL", "Firebase"].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>

    </article>

    {/* EDUCATION SPOTLIGHT */}
    <article className="education-spotlight">

      <div className="education-main">
        <div className="education-icon-large">
          <GraduationCap size={32} />
        </div>

        <div className="education-details">
          <span className="career-label">EDUCATION</span>
          <h3>Bachelor of Technology</h3>
          <h4>Artificial Intelligence and Data Science</h4>
          <p>Mepco Schlenk Engineering College, Sivakasi</p>
        </div>
      </div>

      <div className="education-divider" />

      <div className="education-highlights">
        <div className="education-highlight">
          <span>GRADUATION</span>
          <strong>2026</strong>
        </div>

        <div className="education-highlight cgpa-highlight">
          <span>CGPA</span>
          <strong>7.4<span>/10</span></strong>
        </div>
      </div>

    </article>

  </div>
</section>


        <section className="projects-section" id="projects">
          <div className="section-container">
            <div className="section-heading">
              <p className="eyebrow"><Globe size={15} /> SELECTED WORK</p>
              <h2 className="career-title">
  Projects I've <span className="gradient-text">brought to life.</span>
</h2>
              <p>Practical applications built through hands-on development.</p>
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <article className={`project-card ${project.style}`} key={project.number}>
                  <div className="project-visual">
                    <span className="project-number">{project.number} / PROJECT</span>
                    <img
  src={project.image}
  alt={project.name}
  className="project-preview-image"
/>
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
