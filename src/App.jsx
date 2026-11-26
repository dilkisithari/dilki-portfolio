import React from "react";
import {
  ArrowUpRight, Github, Linkedin, Mail, Code2, Database,
  MonitorSmartphone, Server, GraduationCap, BriefcaseBusiness, Sparkles,
  Menu, X, ExternalLink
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
  photo: "/profile.jpg", // Put your photo in public/profile.jpg
};

const skills = [
  { title: "Programming", icon: Code2, items: ["Java", "Python", "C#", "JavaScript", "PHP"] },
  { title: "Frontend", icon: MonitorSmartphone, items: ["HTML", "CSS", "React", "Bootstrap"] },
  { title: "Backend", icon: Server, items: ["Spring Boot", "REST APIs", "Swagger"] },
  { title: "Database & Tools", icon: Database, items: ["MySQL", "Git", "GitHub", "VS Code", "IntelliJ IDEA"] },
];

const projects = [
  {
    name: "PhotoConnect",
    category: "Full-stack team project",
    description: "A photography booking platform. Worked on backend user profile and photographer profile features, including profile management and related REST API endpoints.",
    stack: ["Java", "Spring Boot", "MySQL", "REST API", "Swagger"],
    status: "Team project",
    link: "https://github.com/", // Replace with your project repository URL
  },
  {
    name: "University ERP System",
    category: "Web application",
    description: "An academic ERP project focused on managing university-related information and workflows using a Spring Boot-based application.",
    stack: ["Java", "Spring Boot", "MySQL", "Thymeleaf"],
    status: "Academic project",
    link: "https://github.com/dilkisithari/university-erp",
  },
  {
    name: "Sri Lanka Railway Website Redesign",
    category: "UI/UX redesign",
    description: "A redesign concept for the Sri Lanka Railways website, with a focus on clearer navigation, train information and a more user-friendly interface.",
    stack: ["Figma", "UI/UX", "Web Design"],
    status: "Design project",
    link: "#contact",
  },
  {
    name: "NSBM Student Hub",
    category: "Academic project",
    description: "A student management application concept covering student details, academic information, pagination and role-based access.",
    stack: ["Java", "Spring Boot", "REST API"],
    status: "Academic project",
    link: "#contact",
  },
];

const learning = [
  ["01", "Learning", "Building a strong foundation in software engineering and application development."],
  ["02", "Building", "Applying classroom knowledge through practical and team-based projects."],
  ["03", "Growing", "Improving problem-solving, communication and professional skills."],
];

function SectionTitle({ eyebrow, title, accent }) {
  return <div className="section-title"><span className="eyebrow">{eyebrow}</span><h2>{title} <em>{accent}</em></h2></div>;
}

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const nav = ["About", "Skills", "Projects", "Journey", "Contact"];
  const close = () => setMenuOpen(false);

  return (
    <>
      <header className="topbar">
        <a className="brand" href="#home" onClick={close}><span className="brand-mark">D</span><span>Dilki Bhanusha</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={close}>{item}</a>)}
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
            <div className="floating-note note-two">Software Engineering<br/><b>Undergraduate</b></div>
          </div>
          <div className="hero-copy">
            <span className="eyebrow">HELLO! WELCOME TO MY PORTFOLIO</span>
            <h1>Hi, I'm <span>Dilki<br className="desktop-break"/> Bhanusha.</span></h1>
            <h3>{profile.role}</h3>
            <p className="hero-lead">I enjoy learning how technology works and turning ideas into useful digital experiences.</p>
            <p className="muted">I’m currently developing my skills in software development, working on academic projects and exploring new technologies. I’m always ready to learn, collaborate and take on new challenges.</p>
            <div className="pills"><span>Java</span><span>Python</span><span>React</span><span>Spring Boot</span></div>
            <div className="hero-actions">
              <a className="button primary" href="#projects">View my work <ArrowUpRight size={17}/></a>
            </div>
            <div className="socials">
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a>
              <a href={`mailto:${profile.email}`} aria-label="Email"><Mail/></a>
            </div>
          </div>
        </section>

        <section className="about section-wrap" id="about">
          <div className="about-copy">
            <SectionTitle eyebrow="A LITTLE ABOUT ME" title="More about" accent="me."/>
            <p>I’m a Software Engineering undergraduate at <b>{profile.university}</b>, Sri Lanka. I’m interested in building software, understanding how systems work and continuously improving my technical skills.</p>
            <p>Through university coursework and group projects, I’m gaining experience in programming, backend development, databases and user interface design.</p>
            <p>My current goal is to strengthen my practical experience and grow into a capable software engineer.</p>
            <a className="text-link" href="#contact">Let's connect <ArrowUpRight size={15}/></a>
          </div>
          <div className="about-cards">
            <article><Code2/><h3>Software Development</h3><p>Learning to build structured, maintainable applications.</p></article>
            <article><MonitorSmartphone/><h3>Web Technologies</h3><p>Exploring responsive interfaces and user-friendly design.</p></article>
            <article><Database/><h3>Problem Solving</h3><p>Practising logical thinking and database fundamentals.</p></article>
            <article><Sparkles/><h3>Continuous Learning</h3><p>Building knowledge through practice and new challenges.</p></article>
          </div>
        </section>

        <section className="skills-section section-wrap" id="skills">
          <SectionTitle eyebrow="MY TOOLKIT" title="Technologies I use to" accent="build ideas."/>
          <p className="section-sub">A growing set of tools and technologies I have studied or used in projects.</p>
          <div className="skill-grid">
            {skills.map(({title, icon: Icon, items}) => <article className="skill-card" key={title}><div className="icon-box"><Icon/></div><h3>{title}</h3><div className="tag-list">{items.map(x=><span key={x}>{x}</span>)}</div></article>)}
          </div>
          <p className="small-note">Skills reflect my current learning and project experience.</p>
        </section>

        <section className="projects-section section-wrap" id="projects">
          <SectionTitle eyebrow="SELECTED WORK" title="Things I've" accent="built."/>
          <p className="section-sub">Academic and personal work that represents my learning journey.</p>
          <div className="project-grid">
            {projects.map((project, i) => <article className="project-card" key={project.name}>
              <div className={`project-visual visual-${i+1}`}><span className="visual-label">{project.category}</span><div className="visual-symbol">{["PC","ERP","UI","SH"][i]}</div></div>
              <div className="project-content"><span className="project-status">{project.status}</span><h3>{project.name}</h3><p>{project.description}</p><div className="tag-list">{project.stack.map(x=><span key={x}>{x}</span>)}</div><a className="text-link" href={project.link} target={project.link.startsWith("http") ? "_blank" : undefined} rel="noreferrer">View project <ArrowUpRight size={15}/></a></div>
            </article>)}
          </div>
          <p className="project-footnote">Project links marked as placeholders should be replaced with the correct repository or live demo before publishing.</p>
        </section>

        <section className="journey section-wrap" id="journey">
          <SectionTitle eyebrow="MY JOURNEY" title="Learning. Building." accent="Growing."/>
          <div className="journey-grid">
            {learning.map(([number, title, desc])=><article key={number}><span>{number}</span><h3>{title}</h3><p>{desc}</p></article>)}
          </div>
          <div className="education-card"><div className="icon-box"><GraduationCap/></div><div><span className="eyebrow">EDUCATION</span><h3>BSc (Hons) in Software Engineering</h3><p>{profile.university} · Sri Lanka</p><p className="muted">Currently pursuing my undergraduate degree.</p></div></div>
        </section>

        <section className="contact section-wrap" id="contact">
          <div className="contact-card">
            <span className="eyebrow">HAVE A PROJECT OR OPPORTUNITY?</span>
            <h2>Have an idea?<br/><em>Let's connect.</em></h2>
            <p>I’m open to learning opportunities, collaborations and conversations about software engineering.</p>
            <div className="hero-actions centered">
              <a className="button primary" href={`mailto:${profile.email}`}><Mail size={16}/> Email me</a>
              <a className="button secondary" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a>
            </div>
          </div>
        </section>
      </main>

      <footer><span>© {new Date().getFullYear()} {profile.name}</span><span>Designed & built with care.</span><a href="#home">Back to top ↑</a></footer>
    </>
  );
}

export default App;