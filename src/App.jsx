import { useEffect, useState } from "react";
import "./App.css";

const github = "https://github.com/lalitdangi1234-cyber";
const linkedin = "https://www.linkedin.com/in/lalit-dangi-48395a248/";

const roles = [
  "AI & Machine Learning Developer",
  "Python Developer",
  "Data Science Enthusiast",
  "Full-Stack ML Developer",
  "Deep Learning Enthusiast",
];

const skills = [
  { name: "Python", category: "Programming", icon: "🐍" },
  { name: "Machine Learning", category: "Artificial Intelligence", icon: "🤖" },
  { name: "Deep Learning", category: "Neural Networks", icon: "🧠" },
  { name: "Statistics", category: "Mathematics", icon: "📊" },
  { name: "Scikit-learn", category: "Machine Learning", icon: "⚙️" },
  { name: "TensorFlow", category: "Deep Learning", icon: "🔥" },
  { name: "NumPy", category: "Numerical Computing", icon: "🔢" },
  { name: "Pandas", category: "Data Analysis", icon: "🐼" },
  { name: "Matplotlib", category: "Visualization", icon: "📈" },
  { name: "Seaborn", category: "Visualization", icon: "📉" },
  { name: "Power BI", category: "Business Intelligence", icon: "📊" },
  { name: "FastAPI", category: "Backend Development", icon: "⚡" },
  { name: "Flask", category: "Backend Development", icon: "🌐" },
  { name: "React", category: "Frontend Development", icon: "⚛️" },
  { name: "JavaScript", category: "Programming", icon: "💻" },
  { name: "HTML & CSS", category: "Web Development", icon: "🎨" },
  { name: "Git & GitHub", category: "Version Control", icon: "🔧" },
  { name: "Jupyter Notebook", category: "Data Science", icon: "📓" },
  { name: "Render", category: "Cloud Deployment", icon: "☁️" },
  { name: "Vercel", category: "Frontend Deployment", icon: "🚀" },
];

const projects = [
  {
    id: "aqi",
    number: "01",
    title: "Air Quality Index",
    version: "V2.0",
    category: "Machine Learning / Environmental Analytics",
    status: "Deployed",
    icon: "🌍",
    description:
      "An end-to-end machine learning application for next-day Air Quality Index prediction using a tuned Extra Trees Regressor, historical air quality data and an interactive analytics dashboard.",
    model: "Extra Trees Regressor",
    metrics: [
      { label: "Test R²", value: "0.8664" },
      { label: "MAE", value: "19.67" },
      { label: "RMSE", value: "38.32" },
    ],
    highlights: [
      "29,531 original historical records",
      "24,343 training-ready records",
      "13 model input features",
      "Chronological train-validation-test split",
      "14.85% MAE improvement over baseline",
      "9 analytical visualizations",
      "Interactive location-based air quality dashboard",
    ],
    technologies: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Flask",
      "JavaScript",
      "Chart.js",
      "Leaflet",
      "Render",
    ],
    screenshots: [
      { src: "/projects/aqi-dashboard.png", label: "Dashboard" },
      { src: "/projects/aqi-prediction.png", label: "AQI Prediction" },
      { src: "/projects/aqi-analytics.png", label: "Analytics" },
      { src: "/projects/aqi-features.png", label: "Feature Importance" },
    ],
    github: `${github}/Air-Quality-Index`,
    live: "https://air-quality-index-lsaz.onrender.com/",
    note:
      "Metrics are based on historical held-out test data. Live air quality information and historical model predictions are separate features.",
  },
  {
    id: "food",
    number: "02",
    title: "Food Delivery Time Prediction",
    version: "V3.0",
    category: "Machine Learning / Predictive Analytics",
    status: "Deployed",
    icon: "🛵",
    description:
      "A full-stack machine learning application that estimates food delivery time using a tuned Gradient Boosting Regressor, reproducible synthetic data, FastAPI and an interactive React dashboard.",
    model: "Gradient Boosting Regressor",
    metrics: [
      { label: "Test R²", value: "0.9280" },
      { label: "MAE", value: "4.67 min" },
      { label: "RMSE", value: "6.11 min" },
    ],
    highlights: [
      "10,000 reproducible synthetic records",
      "11 model input features",
      "9 algorithms including baseline",
      "300 hyperparameter search fits",
      "Approximately 72% MAE reduction over baseline",
      "56 out of 56 local API tests passed",
      "28 EDA and model evaluation graphs",
      "Interactive prediction and model analytics",
    ],
    technologies: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "FastAPI",
      "React",
      "Vite",
      "Render",
    ],
    screenshots: [
      { src: "/projects/food-delivery-dashboard.png", label: "Dashboard" },
      { src: "/projects/food-delivery-prediction.png", label: "Prediction" },
      { src: "/projects/food-delivery-models.png", label: "Model Comparison" },
      { src: "/projects/food-delivery-features.png", label: "Feature Importance" },
    ],
    github: `${github}/Food-Delivery-Time-Prediction-V3`,
    live: "https://food-delivery-time-prediction-v3.onrender.com/",
    api: "https://food-delivery-time-prediction-v3-api.onrender.com/docs",
    note:
      "The dataset is generated using a reproducible Python simulation. Reported metrics are from synthetic test data and do not establish real-world delivery accuracy.",
  },
  {
    id: "cnn",
    number: "03",
    title: "PotatoCare AI",
    version: "V2.0",
    category: "Deep Learning / Computer Vision / Explainable AI",
    status: "Research Completed",
    icon: "\u{1F331}",
    description:
      "An end-to-end deep learning research platform for potato leaf disease classification using tuned EfficientNetB0, Grad-CAM explainability, FastAPI and an interactive React dashboard.",
    model: "Tuned EfficientNetB0",
    metrics: [
      { label: "Test Accuracy", value: "96.59%" },
      { label: "Macro F1", value: "93.48%" },
      { label: "Backend Coverage", value: "100%" },
    ],
    highlights: [
      "2,152 potato leaf images across 3 classes",
      "Group-aware training, validation and test splitting",
      "5 initial model configurations compared",
      "12 completed hyperparameter tuning trials",
      "99.07% validation accuracy",
      "96.59% independent test accuracy",
      "97.56% test balanced accuracy",
      "Grad-CAM explainable AI integration",
      "3 random seed stability experiments",
      "55 documented API paths",
      "593 out of 593 backend tests passed locally",
      "100% measured statement and branch coverage",
      "170 local research visualizations",
      "9-section interactive research dashboard",
      "Public source-code repository",
    ],
    technologies: [
      "Python",
      "TensorFlow",
      "Keras",
      "EfficientNetB0",
      "CNN",
      "Transfer Learning",
      "Grad-CAM",
      "Computer Vision",
      "FastAPI",
      "React",
      "Vite",
      "Pytest",
      "NumPy",
      "Pandas",
      "Scikit-learn",
      "Matplotlib",
    ],
    screenshots: [
      {
        src: "/projects/cnn-dashboard.png",
        label: "Testing Dashboard",
      },
      {
        src: "/projects/cnn-tests.png",
        label: "Automated Tests",
      },
      {
        src: "/projects/cnn-coverage.png",
        label: "Code Coverage",
      },
      {
        src: "/projects/cnn-modules.png",
        label: "Module Coverage",
      },
    ],
    github: `${github}/CNN-Plant-Disease-Classification-V2`,
    note:
      "Results are based on 323 held-out dataset images. Real-world field accuracy is unverified. The public repository contains source code and selected testing graphs. Dataset and model artifacts are excluded pending rights verification. Live deployment is pending.",
  },
];

const workflow = [
  { number: "01", icon: "🎯", title: "Problem Definition", text: "Understand the objective and define success metrics." },
  { number: "02", icon: "📂", title: "Data Collection", text: "Collect and validate relevant datasets." },
  { number: "03", icon: "✂️", title: "Data Splitting", text: "Separate training, validation and test datasets." },
  { number: "04", icon: "📊", title: "EDA & Preprocessing", text: "Explore training data and fit preprocessing without data leakage." },
  { number: "05", icon: "🤖", title: "Model Training", text: "Train and compare machine learning algorithms." },
  { number: "06", icon: "⚙️", title: "Model Tuning", text: "Optimize hyperparameters using development data." },
  { number: "07", icon: "📈", title: "Final Evaluation", text: "Evaluate the selected model on held-out test data." },
  { number: "08", icon: "🚀", title: "Deployment", text: "Build APIs, frontend interfaces and deploy applications." },
];

function ExternalLink({ href, children, className = "" }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}

function SectionHeading({ label, title, accent, description }) {
  return (
    <div className="section-heading">
      <p className="section-label">{label}</p>
      <h2>{title} <span>{accent}</span></h2>
      {description && (
        <p className="section-description">{description}</p>
      )}
    </div>
  );
}

function ProjectCard({ project, onPreview }) {
  const [activeImage, setActiveImage] = useState(0);

  const currentImage = project.screenshots[activeImage];

  return (
    <article className="project-card">
      {currentImage ? (
        <div className="project-gallery">
          <button
            type="button"
            className="project-image-button"
            onClick={() => onPreview(currentImage)}
            aria-label={`Enlarge ${project.title} screenshot`}
          >
            <img
              src={currentImage.src}
              alt={`${project.title} - ${currentImage.label}`}
              loading="lazy"
            />
            <span className="image-overlay">View Full Image ↗</span>
          </button>

          <div className="gallery-tabs">
            {project.screenshots.map((image, index) => (
              <button
                key={image.src}
                type="button"
                className={activeImage === index ? "active" : ""}
                onClick={() => setActiveImage(index)}
                aria-pressed={activeImage === index}
              >
                {image.label}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="project-placeholder">
          <span>{project.icon}</span>
          <p>Deep Learning Project</p>
          <small>Development in progress</small>
        </div>
      )}

      <div className="project-content">
        <div className="project-top">
          <span className="project-icon">{project.icon}</span>
          <span
            className={`project-status ${
              project.status === "Deployed" ? "deployed" : "development"
            }`}
          >
            ● {project.status}
          </span>
        </div>

        <p className="project-category">{project.category}</p>

        <h3>
          {project.title}
          {project.version && (
            <span className="version-tag">{project.version}</span>
          )}
        </h3>

        <p className="project-description">{project.description}</p>

        <div className="model-name">
          <small>MODEL</small>
          <strong>{project.model}</strong>
        </div>

        {project.metrics.length > 0 && (
          <div className="metrics-grid">
            {project.metrics.map((metric) => (
              <div className="metric-card" key={metric.label}>
                <strong>{metric.value}</strong>
                <span>{metric.label}</span>
              </div>
            ))}
          </div>
        )}

        <h4 className="highlights-title">Project Highlights</h4>

        <ul className="project-highlights">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        <div className="technology-list">
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        <p className="project-note">{project.note}</p>

        <div className="project-actions">
          {project.live && (
            <ExternalLink href={project.live} className="btn primary">
              Live Demo ↗
            </ExternalLink>
          )}

          <ExternalLink href={project.github} className="btn secondary">
            GitHub ↗
          </ExternalLink>

          {project.api && (
            <ExternalLink href={project.api} className="btn secondary">
              API Docs ↗
            </ExternalLink>
          )}
        </div>
      </div>
    </article>
  );
}

function App() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [preview, setPreview] = useState(null);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((previous) => (previous + 1) % roles.length);
    }, 2800);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!preview) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") setPreview(null);
    };

    document.addEventListener("keydown", handleEscape);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [preview]);

  const navigation = [
    ["Home", "home"],
    ["About", "about"],
    ["Skills", "skills"],
    ["Projects", "projects"],
    ["Education", "education"],
    ["Training", "training"],
    ["Contact", "contact"],
  ];

  const visibleProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.status === filter);

  return (
    <div className="portfolio">
      <header className="navbar">
        <a href="#home" className="logo" onClick={() => setMenuOpen(false)}>
          Lalit<span>.</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav
          id="primary-navigation"
          className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}
        >
          {navigation.map(([label, id]) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>

        <a href="#contact" className="nav-button">Let's Talk</a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="welcome">
              <span className="status-dot" />
              AVAILABLE FOR OPPORTUNITIES
            </p>

            <p className="hero-intro">HELLO, MY NAME IS</p>

            <h1>Lalit <span>Dangi</span></h1>

            <h2 className="typing-text" key={roleIndex}>
              {roles[roleIndex]}
            </h2>

            <p className="description">
              Passionate about Artificial Intelligence, Machine Learning,
              Python and Data Science. I build end-to-end ML applications,
              from data preprocessing and model training to API development,
              interactive dashboards and cloud deployment.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="btn primary">
                Explore My Projects ↗
              </a>
              <a href="#contact" className="btn secondary">
                Contact Me
              </a>
            </div>

            <div className="hero-buttons resume-buttons">
              <a
                href="/Lalit_Dangi_ATS_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn secondary"
              >
                View Resume ↗
              </a>
              <a
                href="/Lalit_Dangi_ATS_Resume.pdf"
                download="Lalit_Dangi_Resume.pdf"
                className="btn secondary"
              >
                Download Resume ↓
              </a>
            </div>

            <div className="social-links">
              <ExternalLink href={github}>GitHub ↗</ExternalLink>
              <ExternalLink href={linkedin}>LinkedIn ↗</ExternalLink>
            </div>
          </div>

          <div className="hero-image">
            <div className="profile-circle">
              <img src="/profile.webp" alt="Lalit Dangi" />
            </div>

            <div className="floating-card">
              <span>🤖</span>
              <div>
                <strong>AI / ML Developer</strong>
                <p>Building intelligent solutions</p>
              </div>
            </div>
          </div>
        </section>

        <div className="achievement-strip">
          {[
            ["2", "Deployed ML Applications"],
            ["3", "Featured AI / ML Projects"],
            ["593/593", "CNN Backend Tests"],
            ["3 Months", "AI / ML Training"],
          ].map(([value, label]) => (
            <div className="achievement-card" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>

        <section className="section about-section" id="about">
          <SectionHeading
            label="GET TO KNOW ME"
            title="About"
            accent="Me"
            description="My journey into artificial intelligence and software development."
          />

          <div className="about-content">
            <article className="about-card">
              <span className="about-icon">👨‍💻</span>
              <h3>Who I Am</h3>
              <p>
                I am an aspiring AI and Machine Learning Developer with
                a computer science background and an interest in Python,
                statistics, data science and intelligent applications.
              </p>
              <p>
                I enjoy transforming data into useful insights and building
                practical machine learning solutions.
              </p>
            </article>

            <article className="about-card">
              <span className="about-icon">🚀</span>
              <h3>What I Build</h3>
              <p>
                I work on regression, classification, data analysis,
                model optimization and full-stack machine learning applications.
              </p>
              <p>
                My projects include deployed air quality and food delivery prediction systems, along with PotatoCare AI, a deep learning research platform for potato leaf disease classification.
              </p>
            </article>

            <article className="about-card">
              <span className="about-icon">🎯</span>
              <h3>Career Objective</h3>
              <p>
                To grow as an AI and Machine Learning professional and
                contribute to meaningful projects involving data,
                intelligent systems and software engineering.
              </p>
            </article>

            <article className="about-card">
              <span className="about-icon">📚</span>
              <h3>Continuous Learning</h3>
              <p>
                I am developing my knowledge of deep learning, computer
                vision, natural language processing and model deployment
                through practical projects and continuous study.
              </p>
            </article>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <SectionHeading
            label="MY TECHNICAL TOOLKIT"
            title="Technical"
            accent="Skills"
            description="Technologies and tools I am learning and using."
          />

          <div className="skills-grid">
            {skills.map((skill) => (
              <article className="skill-card" key={skill.name}>
                <span className="skill-icon">{skill.icon}</span>
                <h3>{skill.name}</h3>
                <p>{skill.category}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <SectionHeading
            label="MY PRACTICAL EXPERIENCE"
            title="Featured"
            accent="Projects"
            description="Machine learning applications, model evaluation, APIs and cloud deployment."
          />

          <div className="project-filters">
            {["All", "Deployed", "Research Completed"].map((item) => (
              <button
                type="button"
                key={item}
                className={filter === item ? "active" : ""}
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {visibleProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onPreview={setPreview}
              />
            ))}
          </div>

          <p className="deployment-note">
            Live applications hosted on free cloud services may take a
            little longer to load after inactivity.
          </p>
        </section>

        <section className="section workflow-section" id="workflow">
          <SectionHeading
            label="FROM DATA TO DEPLOYMENT"
            title="Machine Learning"
            accent="Workflow"
            description="My approach to developing and evaluating machine learning applications."
          />

          <div className="workflow-grid">
            {workflow.map((step) => (
              <article className="workflow-card" key={step.number}>
                <div className="workflow-top">
                  <span>{step.icon}</span>
                  <small>STEP {step.number}</small>
                </div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section education-section" id="education">
          <SectionHeading
            label="MY ACADEMIC BACKGROUND"
            title="My"
            accent="Education"
          />

          <div className="education-list">
            <article className="education-card">
              <span className="education-icon">🎓</span>
              <div>
                <h3>B.Tech - Computer Science</h3>
                <h4>LNCT&S</h4>
                <p>
                  Computer science education with an interest in artificial
                  intelligence, machine learning, programming and software
                  development.
                </p>
              </div>
            </article>
          </div>
        </section>

        <section className="section training-section" id="training">
          <SectionHeading
            label="PROFESSIONAL LEARNING"
            title="Training &"
            accent="Development"
          />

          <div className="education-list">
            <article className="education-card">
              <span className="education-icon">🏅</span>
              <div>
                <h3>Artificial Intelligence & Machine Learning</h3>
                <h4>Grow Tech</h4>
                <span className="duration-tag">3 Months Training</span>
                <p>
                  Training focused on artificial intelligence and machine
                  learning fundamentals, Python programming and practical
                  learning.
                </p>
                <div className="technology-list">
                  <span>Python</span>
                  <span>AI Fundamentals</span>
                  <span>Machine Learning</span>
                  <span>Data Analysis</span>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <SectionHeading
            label="LET'S CONNECT"
            title="Contact"
            accent="Me"
            description="Open to learning, collaboration and AI/ML career opportunities."
          />

          <div className="contact-container">
            <article className="contact-card">
              <span>💻</span>
              <h3>GitHub</h3>
              <p>Explore my projects, repositories and source code.</p>
              <ExternalLink href={github} className="btn primary">
                Visit GitHub ↗
              </ExternalLink>
            </article>

            <article className="contact-card">
              <span>🔗</span>
              <h3>LinkedIn</h3>
              <p>Connect with me for professional opportunities.</p>
              <ExternalLink href={linkedin} className="btn primary">
                Connect on LinkedIn ↗
              </ExternalLink>
            </article>

            <article className="contact-card">
              <span>📄</span>
              <h3>Resume</h3>
              <p>Learn more about my education, training and skills.</p>
              <a
                href="/Lalit_Dangi_ATS_Resume.pdf"
                download="Lalit_Dangi_Resume.pdf"
                className="btn primary"
              >
                Download Resume ↓
              </a>
            </article>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a href="#home" className="logo">Lalit<span>.</span></a>
        <p>
          © {new Date().getFullYear()} Lalit Dangi.
          Built with React, Vite and CSS.
        </p>
        <a href="#home" className="back-top">Back to Top ↑</a>
      </footer>

      {preview && (
        <div
          className="image-modal"
          role="dialog"
          aria-modal="true"
          aria-label={preview.label}
          onClick={() => setPreview(null)}
        >
          <div
            className="modal-content"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <h3>{preview.label}</h3>
              <button
                type="button"
                onClick={() => setPreview(null)}
                aria-label="Close image preview"
                autoFocus
              >
                ✕
              </button>
            </div>

            <img src={preview.src} alt={preview.label} />

            <a href={preview.src} download className="btn secondary">
              Download Image ↓
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;