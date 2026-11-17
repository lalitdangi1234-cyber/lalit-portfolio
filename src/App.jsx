
import { useEffect, useState } from "react";
import "./App.css";

const skills = [
  { name: "Python", level: "Programming", icon: "🐍" },
  { name: "Statistics", level: "Mathematics", icon: "📊" },
  { name: "Machine Learning", level: "AI / ML", icon: "🤖" },
  { name: "Deep Learning", level: "Neural Networks", icon: "🧠" },
  { name: "NumPy", level: "Data Science", icon: "🔢" },
  { name: "Pandas", level: "Data Analysis", icon: "🐼" },
  { name: "TensorFlow", level: "Deep Learning", icon: "🔥" },
  { name: "React", level: "Frontend", icon: "⚛️" },
  { name: "HTML & CSS", level: "Web Development", icon: "🎨" },
  { name: "Git & GitHub", level: "Version Control", icon: "💻" },
];

const roles = [
  "AI & Machine Learning Developer",
  "Python Developer",
  "Deep Learning Enthusiast",
  "Computer Vision Developer",
];

const projects = [
  {
    number: "01",
    title: "AgriVision 360",
    category: "Deep Learning / Computer Vision",
    description:
      "An AI-powered agriculture application designed to detect plant leaf diseases using Convolutional Neural Networks (CNN).",
    technologies: ["Python", "TensorFlow", "CNN", "React", "FastAPI"],
    status: "In Development",
    icon: "🌱",
  },
  {
    number: "02",
    title: "Machine Learning Prediction",
    category: "Machine Learning / Classification",
    description:
      "A machine learning project focused on analyzing datasets, training classification models and making predictions.",
    technologies: ["Python", "Pandas", "NumPy", "Scikit-learn"],
    status: "Learning Project",
    icon: "🤖",
  },
  {
    number: "03",
    title: "Data Analysis Project",
    category: "Data Science / Analytics",
    description:
      "A data analysis project using Python libraries to explore datasets, identify patterns and understand useful insights.",
    technologies: ["Python", "NumPy", "Pandas", "Matplotlib"],
    status: "Learning Project",
    icon: "📊",
  },
];

const education = [
  {
    course: "B.Tech - Computer Science",
    institute: "LNCT&S",
    year: "Passing year to be added",
    description:
      "Studying computer science with an interest in Artificial Intelligence, Machine Learning and software development.",
  },
];

const certifications = [];

function App() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const email = "YOUR_EMAIL@example.com";
  const github = "https://github.com/lalitdangi1234-cyber";
  const linkedin = "https://www.linkedin.com/in/lalit-dangi-48395a248/";

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((previousIndex) => (previousIndex + 1) % roles.length);
    }, 2500);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll(".section");

    if (!("IntersectionObserver" in window)) {
      sections.forEach((section) =>
        section.classList.add("reveal-visible")
      );
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("reveal-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="portfolio">
      <nav className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          Lalit<span>.</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? "✕" : "☰"}</span>
        </button>

        <div
          className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}
          id="primary-navigation"
        >
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#education" onClick={closeMenu}>Education</a>
          <a href="#certifications" onClick={closeMenu}>Certificates</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#projects" onClick={closeMenu}>Projects</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk
        </a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="welcome">
            <span className="status-dot"></span>
            AVAILABLE FOR OPPORTUNITIES
          </p>

          <h1>
            Hi, I'm <span>Lalit</span>
          </h1>

          <h2 className="typing-text">{roles[roleIndex]}</h2>

          <p className="description">
            I am passionate about Artificial Intelligence,
            Machine Learning and Python development.
            I enjoy building intelligent applications
            that solve real-world problems.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn primary">
              Explore My Work ↗
            </a>
            <a href="#contact" className="btn secondary">
              Contact Me
            </a>
          </div>

          <div className="hero-buttons resume-buttons">
            <a
              href="/resume.pdf"
              download="Lalit_Resume.pdf"
              className="btn secondary"
            >
              Download Resume ↓
            </a>
          </div>

          <div className="social-links">
            <a href={github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href={linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="hero-image">
          <div className="profile-circle">
            <img
              src="/profile.jpg"
              alt="Lalit"
            />
          </div>

          <div className="floating-card">
            <span>🤖</span>
            <div>
              <strong>AI Developer</strong>
              <p>Building intelligent solutions</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section about-section" id="about">
        <div className="section-heading">
          <p className="section-label">GET TO KNOW ME</p>
          <h2>About <span>Me</span></h2>
        </div>

        <div className="about-content">
          <div className="about-card">
            <span className="about-icon">👨‍💻</span>
            <h3>My Journey</h3>
            <p>
              I am an aspiring AI and Machine Learning Developer
              with an interest in Python programming, statistics,
              data science and intelligent applications.
            </p>
            <p>
              I am continuously learning and building practical
              projects to improve my development skills.
            </p>
          </div>

          <div className="about-card">
            <span className="about-icon">🎯</span>
            <h3>My Goal</h3>
            <p>
              My goal is to become a skilled AI and Machine
              Learning professional and develop useful
              technology-based solutions for real-world problems.
            </p>
            <p>
              I believe in learning by building projects
              and understanding concepts step by step.
            </p>
          </div>
        </div>
      </section>

      <section className="section education-section" id="education">
        <div className="section-heading">
          <p className="section-label">MY ACADEMIC BACKGROUND</p>
          <h2>My <span>Education</span></h2>
        </div>

        <div className="education-list">
          {education.map((item, index) => (
            <div className="education-card" key={index}>
              <div className="education-icon">🎓</div>
              <div>
                <h3>{item.course}</h3>
                <h4>{item.institute}</h4>
                <span className="education-year">{item.year}</span>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        className="section certification-section"
        id="certifications"
      >
        <div className="section-heading">
          <p className="section-label">MY LEARNING JOURNEY</p>
          <h2>My <span>Certifications</span></h2>
        </div>

        <div className="certification-grid">
          {certifications.length > 0 ? (
            certifications.map((certificate, index) => (
              <div className="certification-card" key={index}>
                <span>{certificate.icon}</span>
                <h3>{certificate.title}</h3>
                <p>{certificate.provider}</p>
              </div>
            ))
          ) : (
            <p>
              Certifications coming soon. I am continuously
              learning and improving my skills.
            </p>
          )}
        </div>
      </section>

      <section className="section skills-section" id="skills">
        <div className="section-heading">
          <p className="section-label">MY TECHNICAL EXPERTISE</p>
          <h2>My <span>Skills</span></h2>
          <p className="section-description">
            Technologies and tools I am learning and using
            to build applications.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill.name}>
              <span className="skill-icon">{skill.icon}</span>
              <h3>{skill.name}</h3>
              <p>{skill.level}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="section-heading">
          <p className="section-label">WHAT I HAVE BEEN BUILDING</p>
          <h2>My <span>Projects</span></h2>
          <p className="section-description">
            Practical projects where I apply programming,
            data science and artificial intelligence.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.number}>
              <div className="project-top">
                <span className="project-icon">{project.icon}</span>
                <span className="project-number">{project.number}</span>
              </div>

              <span className="project-category">{project.category}</span>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>

              <div className="technology-list">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-bottom">
                <span className="project-status">● {project.status}</span>
                <a href="#contact" className="project-link">
                  Know More ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section contact-section" id="contact">
        <div className="section-heading">
          <p className="section-label">LET'S CONNECT</p>
          <h2>Contact <span>Me</span></h2>
          <p className="section-description">
            Have a project or opportunity? Let's connect.
          </p>
        </div>

        <div className="contact-container">
          <div className="contact-info">
            <h3>Let's work together!</h3>
            <p>
              I am interested in AI, Machine Learning
              and Python development opportunities.
            </p>

            <div className="contact-detail">
              <span>📧</span>
              <div>
                <small>Email</small>
                <a href={`mailto:${email}`}>{email}</a>
              </div>
            </div>

            <div className="contact-detail">
              <span>💻</span>
              <div>
                <small>GitHub</small>
                <a href={github} target="_blank" rel="noreferrer">
                  Visit My GitHub
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <span>🔗</span>
              <div>
                <small>LinkedIn</small>
                <a href={linkedin} target="_blank" rel="noreferrer">
                  Visit My LinkedIn
                </a>
              </div>
            </div>
          </div>

          <form
            className="contact-form"
            action={`mailto:${email}`}
            method="post"
            encType="text/plain"
          >
            <label>Your Name</label>
            <input
              type="text"
              name="Name"
              placeholder="Enter your name"
              required
            />

            <label>Your Email</label>
            <input
              type="email"
              name="Email"
              placeholder="Enter your email"
              required
            />

            <label>Subject</label>
            <input
              type="text"
              name="Subject"
              placeholder="Enter subject"
              required
            />

            <label>Your Message</label>
            <textarea
              name="Message"
              placeholder="Write your message..."
              rows="5"
              required
            />

            <button type="submit" className="btn primary">
              Send Message ↗
            </button>
          </form>
        </div>
      </section>

      <footer className="site-footer">
        <p>© 2026 Lalit. Built with React and CSS.</p>
      </footer>
    </div>
  );
}

export default App;
