import React from "react";
import {
  ArrowUpRight, Github, Linkedin, Mail, Code2, Database, Smartphone,
  MonitorSmartphone, Server, GraduationCap, Sparkles, Menu, X, Download,
  Award, Languages, Users, User, Wrench, Bot, MapPin
} from "lucide-react";

// EDIT YOUR PERSONAL DETAILS AND LINKS HERE.
const profile = {
  name: "Dilki Bhanusha",
  role: "Software Engineering Undergraduate",
  university: "NSBM Green University",
  location: "Sri Lanka",
  email: "dilkibhanusha@gmail.com",
  github: "https://github.com/dilkisithari",
  linkedin: "https://www.linkedin.com/in/dilki-bhanusha-734332423/",
  photo: "/profile.jpg", // public/profile.jpg
  cv: "/Dilki_Bhanusha_CV.pdf", // public/Dilki_Bhanusha_CV.pdf
};

const skills = [
  { title: "Languages", icon: Code2, items: ["Java", "C#", "Python", "PHP", "JavaScript", "Dart"] },
  { title: "Backend", icon: Server, items: ["Spring Boot", "ASP.NET Core MVC", "REST APIs", "Spring Security"] },
  { title: "Frontend & Mobile", icon: MonitorSmartphone, items: ["Android (Java)", "React.js", "Flutter", "HTML5", "CSS3", "Bootstrap"] },
  { title: "Databases", icon: Database, items: ["MySQL", "PostgreSQL", "SQLite", "Azure Database"] },
  { title: "AI", icon: Bot, items: ["LLM-based features", "OCR"] },
  { title: "Tools", icon: Wrench, items: ["Git/GitHub", "Swagger", "Postman", "Figma", "IntelliJ IDEA", "VS Code", "XAMPP"] },
];

// Add a `repo` URL to any project to show a "View code" link on its card.
const projects = [
  {
    name: "NOVA Health",
    subtitle: "AI Personal Health Assistant",
    type: "Mobile",
    mode: "Team",
    symbol: "NH",
    points: [
      "Mobile app combining medical, wearable, nutrition, sleep and weather data into one health context.",
      "Includes prescription and report scanning (OCR), food image analysis, medication reminders and daily health reports.",
    ],
    stack: ["Flutter", "Python", "LLM-based AI", "OCR"],
  },
  {
    name: "Recruitment & Talent Management Platform",
    subtitle: "Full-stack platform",
    type: "Full-stack",
    mode: "Team",
    symbol: "RT",
    points: [
      "Built backend REST APIs with C# and ASP.NET Core for a full-stack platform.",
      "Documented and tested the APIs with Swagger, worked with PostgreSQL and collaborated through GitHub.",
    ],
    stack: ["C#", "ASP.NET Core", "React.js", "PostgreSQL", "Swagger"],
  },
  {
    name: "AutoTrack",
    subtitle: "Garage Management System",
    type: "Full-stack",
    mode: "Team",
    symbol: "AT",
    points: [
      "Database-driven system for D Tech Motors and Modification (Pvt) Ltd, built for the Advanced DBMS module (CS304.3).",
      "Covers quotations, job cards, inventory, payroll and invoicing.",
    ],
    stack: ["C#", "ASP.NET Core MVC"],
  },
  {
    name: "AgriTrade",
    subtitle: "Agricultural E-commerce Platform",
    type: "Full-stack",
    mode: "Individual",
    symbol: "AG",
    points: [
      "Marketplace connecting suppliers, buyers, logistics partners and admins, with separate pages for each role.",
      "Product search, cart and checkout, payment slip upload, order approval, delivery tracking and market price management.",
    ],
    stack: ["PHP", "MySQL", "JavaScript"],
  },
  {
    name: "Cycler",
    subtitle: "Bicycle Rental Android App",
    type: "Mobile",
    mode: "Individual",
    symbol: "CY",
    points: [
      "Android app for renting bicycles from shops around Kandy, with shop search, map view and hourly rentals.",
      "Tracks ongoing rentals and cost, handles online payment (PayHere sandbox), and keeps rental and payment history.",
    ],
    stack: ["Java", "Android", "SQLite", "Google Maps"],
  },
  {
    name: "University ERP System",
    subtitle: "University management backend",
    type: "Backend",
    mode: "Individual",
    symbol: "ERP",
    points: [
      "Built the backend and REST APIs for a university management system.",
      "Applied CRUD operations and object-oriented design with an Azure cloud database.",
    ],
    stack: ["Java", "Spring Boot", "Azure Database"],
    repo: "https://github.com/dilkisithari/university-erp",
  },
  {
    name: "StudentHub",
    subtitle: "Student Management System",
    type: "Backend",
    mode: "Individual",
    symbol: "SH",
    points: [
      "Built CRUD REST APIs with pagination and sorting, tested in Postman.",
      "Added role-based authentication and secure password handling with Spring Security.",
    ],
    stack: ["Spring Boot", "MySQL", "Spring Security", "Postman"],
  },
  {
    name: "PhotoConnect",
    subtitle: "Photographer Management System",
    type: "Backend",
    mode: "Team",
    symbol: "PC",
    points: [
      "Built CRUD backend services for client and photographer profiles.",
      "Handled photographer packages, availability and location details.",
    ],
    stack: ["Spring Boot", "MySQL"],
  },
  {
    name: "Sri Lanka Railway Website Redesign",
    subtitle: "UI/UX redesign",
    type: "Design",
    mode: "Team",
    symbol: "UI",
    points: [
      "Redesigned the website interface in Figma with a focus on usability.",
      "Designed clear layouts and navigation using UI/UX principles.",
    ],
    stack: ["Figma", "UI/UX Design"],
  },
];

const filters = ["All", "Backend", "Full-stack", "Mobile", "Design"];

const certifications = [
  { title: "Python Programming", org: "Centre for Open & Distance Learning, University of Moratuwa" },
  { title: "Python for Beginners", org: "Centre for Open & Distance Learning, University of Moratuwa", date: "November 2026" },
];

const strengths = ["Teamwork", "Problem Solving", "Communication", "Fast Learning"];

function SectionTitle({ eyebrow, title, accent }) {
  return <div className="section-title"><span className="eyebrow">{eyebrow}</span><h2>{title} <em>{accent}</em></h2></div>;
}

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [filter, setFilter] = React.useState("All");
  const nav = ["About", "Skills", "Projects", "Education", "Contact"];
  const close = () => setMenuOpen(false);
  const shown = filter === "All" ? projects : projects.filter(p => p.type === filter);

  return (
    <>
      <header className="topbar">
        <a className="brand" href="#home" onClick={close}><span className="brand-mark">D</span><span>Dilki Bhanusha</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={close}>{item}</a>)}
          <a className="nav-cta" href={profile.cv} target="_blank" rel="noreferrer" onClick={close}><Download size={14}/> CV</a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-photo-wrap">
            <div className="photo-glow"></div>
            <div className="hero-photo">
              <img src={profile.photo} alt="Dilki Bhanusha" onError={e => { e.currentTarget.style.display = "none"; e.currentTarget.parentElement.classList.add("photo-placeholder"); }} />
              <div className="photo-initials">DB</div>
            </div>
            <div className="floating-note note-one"><Sparkles size={15}/> Curious mind. Creative builder.</div>
            <div className="floating-note note-two">Year 3 · NSBM<br/><b>Software Engineering</b></div>
          </div>
          <div className="hero-copy">
            <span className="availability"><i></i> Seeking an internship</span>
            <h1>Hi, I'm <span>Dilki<br className="desktop-break"/> Bhanusha.</span></h1>
            <h3>{profile.role}</h3>
            <p className="hero-lead">I build database-driven web applications and REST APIs with Java/Spring Boot, C#/ASP.NET Core and PHP.</p>
            <p className="muted">Backed by MySQL and PostgreSQL, and developed in teams on Git/GitHub. I document and test my APIs with Swagger and Postman, and I enjoy adding AI features like OCR and LLMs to real products.</p>
            <div className="pills"><span>Spring Boot</span><span>ASP.NET Core</span><span>React.js</span><span>Flutter</span></div>
            <div className="hero-actions">
              <a className="button primary" href="#projects">View my work <ArrowUpRight size={17}/></a>
              <a className="button secondary" href={profile.cv} target="_blank" rel="noreferrer"><Download size={16}/> Download CV</a>
            </div>
            <div className="socials">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a>
              <a href={`mailto:${profile.email}`} aria-label="Email"><Mail/></a>
            </div>
          </div>
        </section>

        <section className="stats section-wrap" aria-label="At a glance">
          <div><b>9</b><span>Projects built</span></div>
          <div><b>3</b><span>Backend stacks</span></div>
          <div><b>5</b><span>Team projects</span></div>
          <div><b>Year 3</b><span>BSc (Hons) SE</span></div>
        </section>

        <section className="about section-wrap" id="about">
          <div className="about-copy">
            <SectionTitle eyebrow="A LITTLE ABOUT ME" title="More about" accent="me."/>
            <p>I’m a Year 3 Software Engineering undergraduate at <b>{profile.university}</b>, Sri Lanka, looking for an internship where I can contribute to real software.</p>
            <p>I work across Java/Spring Boot, C#/ASP.NET Core and PHP, with MySQL and PostgreSQL behind them. My projects range from REST APIs and e-commerce platforms to an Android app and an AI health assistant.</p>
            <p>I’m comfortable working in teams on Git/GitHub, and I make a habit of documenting and testing APIs with Swagger and Postman.</p>
            <div className="about-langs"><Languages size={16}/> Sinhala (Native) · English (Fluent)</div>
            <a className="text-link" href="#contact">Let's connect <ArrowUpRight size={15}/></a>
          </div>
          <div className="about-cards">
            <article><Server/><h3>Backend & APIs</h3><p>Spring Boot and ASP.NET Core REST APIs with Spring Security, Swagger and Postman.</p></article>
            <article><Database/><h3>Databases</h3><p>MySQL, PostgreSQL, SQLite and Azure Database in database-driven systems.</p></article>
            <article><Smartphone/><h3>Web & Mobile</h3><p>React.js, Flutter and Android (Java) interfaces connected to real backends.</p></article>
            <article><Bot/><h3>AI Features</h3><p>OCR and LLM-based features for scanning, analysis and health insights.</p></article>
          </div>
        </section>

        <section className="skills-section section-wrap" id="skills">
          <SectionTitle eyebrow="MY TOOLKIT" title="Technologies I use to" accent="build ideas."/>
          <p className="section-sub">The languages, frameworks and tools I use across my projects.</p>
          <div className="skill-grid">
            {skills.map(({title, icon: Icon, items}) => <article className="skill-card" key={title}><div className="icon-box"><Icon/></div><h3>{title}</h3><div className="tag-list">{items.map(x=><span key={x}>{x}</span>)}</div></article>)}
          </div>
        </section>

        <section className="projects-section section-wrap" id="projects">
          <SectionTitle eyebrow="SELECTED WORK" title="Things I've" accent="built."/>
          <p className="section-sub">Nine projects across backend, full-stack, mobile and design, both individual and team-based.</p>
          <div className="filter-bar" role="tablist" aria-label="Filter projects">
            {filters.map(f => <button key={f} role="tab" aria-selected={filter === f} className={filter === f ? "filter active" : "filter"} onClick={() => setFilter(f)}>{f}</button>)}
          </div>
          <div className="project-grid">
            {shown.map(project => <article className={`project-card tone-${projects.indexOf(project) % 6}`} key={project.name}>
              <div className="project-visual"><span className="visual-label">{project.type}</span><div className="visual-symbol">{project.symbol}</div></div>
              <div className="project-content">
                <span className="project-status">{project.mode === "Team" ? <Users size={12}/> : <User size={12}/>} {project.mode} project</span>
                <h3>{project.name}</h3>
                <span className="project-sub">{project.subtitle}</span>
                <ul>{project.points.map(p => <li key={p}>{p}</li>)}</ul>
                <div className="tag-list">{project.stack.map(x=><span key={x}>{x}</span>)}</div>
                {project.repo && <a className="text-link" href={project.repo} target="_blank" rel="noreferrer">View code <ArrowUpRight size={15}/></a>}
              </div>
            </article>)}
          </div>
          <a className="button secondary more-repos" href={profile.github} target="_blank" rel="noreferrer"><Github size={16}/> More on GitHub</a>
        </section>

        <section className="journey section-wrap" id="education">
          <SectionTitle eyebrow="EDUCATION & LEARNING" title="Always" accent="learning."/>
          <div className="education-card"><div className="icon-box"><GraduationCap/></div><div><span className="eyebrow">EDUCATION</span><h3>BSc (Hons) Software Engineering</h3><p>{profile.university} · <MapPin size={11}/> {profile.location}</p><p className="muted">Currently in Year 3.</p></div></div>
          <div className="cert-grid">
            {certifications.map(c => <article key={c.title}><div className="icon-box"><Award/></div><div><h3>{c.title}</h3><p>{c.org}</p>{c.date && <span className="cert-date">{c.date}</span>}</div></article>)}
          </div>
          <div className="strengths"><span className="eyebrow">STRENGTHS</span><div className="tag-list centered-tags">{strengths.map(s => <span key={s}>{s}</span>)}</div></div>
        </section>

        <section className="contact section-wrap" id="contact">
          <div className="contact-card">
            <span className="eyebrow">OPEN TO INTERNSHIPS</span>
            <h2>Looking for an intern?<br/><em>Let's connect.</em></h2>
            <p>I’m a Year 3 Software Engineering undergraduate seeking an internship in backend or full-stack development. I’d love to hear from you.</p>
            <div className="hero-actions centered">
              <a className="button primary" href={`mailto:${profile.email}`}><Mail size={16}/> Email me</a>
              <a className="button secondary" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a>
              <a className="button secondary" href={profile.cv} target="_blank" rel="noreferrer"><Download size={16}/> CV (PDF)</a>
            </div>
          </div>
        </section>
      </main>

      <footer><span>© {new Date().getFullYear()} {profile.name}</span><span>{profile.email}</span><a href="#home">Back to top ↑</a></footer>
    </>
  );
}

export default App;
