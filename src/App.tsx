import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, BriefcaseBusiness,
  Check, ChevronDown, Code2, Download, ExternalLink, FileText, GraduationCap,
  Mail, Menu, Moon, Sun, X,
} from "lucide-react";
import { SiGithub, SiGmail } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import { type ReactNode, useEffect, useState } from "react";

const GITHUB = "https://github.com/sureshThirumalagiri3363";
const RESUME = "/resume/Thirumalagiri_Suresh_Resume_Final.pdf";
const EMAIL = import.meta.env.VITE_CONTACT_EMAIL?.trim() || "thirumalagirisuresh0@gmail.com";
const GMAIL_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}`;
const DEFAULT_LINKEDIN = "https://www.linkedin.com/in/suresh-thirumalagiri-273757277/";
const LINKEDIN_VALUE = import.meta.env.VITE_LINKEDIN_URL?.trim() || DEFAULT_LINKEDIN;
const LINKEDIN = /^https:\/\/(www\.)?linkedin\.com\//i.test(LINKEDIN_VALUE) ? LINKEDIN_VALUE : "";

const navigation = [
  ["About", "about"], ["Education", "education"], ["Journey", "journey"],
  ["Skills", "skills"], ["Projects", "projects"], ["Experience", "experience"],
  ["Certificates", "certificates"], ["Resume", "resume"], ["Contact", "contact"],
];

const skillGroups = [
  { title: "Programming", items: ["Python", "Java", "C++", "JavaScript"] },
  { title: "Web & APIs", items: ["HTML", "CSS", "REST APIs"] },
  { title: "Frameworks", items: ["FastAPI", "Flask", "Django", "Spring Boot", "Express.js"] },
  { title: "Databases", items: ["PostgreSQL", "MongoDB", "Cassandra"] },
  { title: "Cloud & DevOps", items: ["AWS", "Docker", "Terraform", "Jenkins", "Ansible", "CI/CD", "Kafka"] },
  { title: "Tools & Foundations", items: ["Linux", "Git", "GitHub", "Bash", "Data Structures", "Computer Networks", "OOP"] },
];

const projects = [
  {
    name: "Cloud App Deployer", category: "CLOUD · DEVOPS", featured: true,
    description: "A deployment platform that brings together an Express API, Docker, Terraform, Ansible, Jenkins, and AWS to automate infrastructure and application delivery.",
    details: "Provisioned AWS infrastructure including a VPC, EC2, and security groups with Terraform. Automated server setup with Ansible, containerized the API with Docker, and built a Jenkins pipeline with deployment health checks.",
    stack: ["Express.js", "Docker", "Terraform", "Ansible", "Jenkins", "AWS"],
    repo: `${GITHUB}/cloud-app-deployer`, art: "deployer",
  },
  {
    name: "Event Management System", category: "FULL STACK · APPLICATIONS", featured: true,
    description: "A full-stack application for event scheduling and registration, with REST APIs and role-based access control.",
    details: "Built event creation and analytics APIs, event scheduling and registration flows, and secure role-based access control for users and administrators.",
    stack: ["Python", "REST APIs", "Database", "Authentication"],
    repo: `${GITHUB}/Event-Management-System`, art: "events",
  },
  {
    name: "Civic Pulse", category: "WEB · COMMUNITY", featured: false,
    description: "A responsive web experience for reporting local civic issues, following solutions, and exploring social topics.",
    details: "A public project from Suresh's GitHub profile, built as a responsive TypeScript web page for local civic reporting and issue awareness.",
    stack: ["TypeScript", "Responsive UI", "Web"],
    repo: `${GITHUB}/civic-pulse`, art: "civic",
  },
  {
    name: "AWS VPC Architecture", category: "CLOUD STUDY", featured: false,
    description: "A practical study of VPC networking, subnets, route tables, and security groups on AWS.",
    details: "Explores how core AWS networking components fit together to provide segmented, controlled network access for cloud workloads.",
    stack: ["AWS", "VPC", "Networking"], repo: GITHUB, art: "vpc",
  },
  {
    name: "Dockerized Application", category: "CONTAINERS", featured: false,
    description: "An application packaging exercise focused on repeatable, portable container environments.",
    details: "Practiced containerizing an application, configuring its runtime, and preparing it for consistent deployment across environments.",
    stack: ["Docker", "Linux", "Containers"], repo: GITHUB, art: "docker",
  },
  {
    name: "Terraform Infrastructure Setup", category: "INFRASTRUCTURE AS CODE", featured: false,
    description: "Reusable infrastructure definitions for provisioning and updating cloud resources consistently.",
    details: "A hands-on infrastructure-as-code study using Terraform to describe cloud resources and make environment changes reviewable and repeatable.",
    stack: ["Terraform", "AWS", "HCL"], repo: GITHUB, art: "terraform",
  },
  {
    name: "Jenkins CI/CD Pipeline", category: "AUTOMATION", featured: false,
    description: "A continuous integration and deployment workflow with automated build and health-check stages.",
    details: "Built a Jenkins pipeline that automates Docker image builds and deployments to EC2, including post-deployment health verification.",
    stack: ["Jenkins", "Docker", "AWS", "CI/CD"], repo: `${GITHUB}/cloud-app-deployer`, art: "pipeline",
  },
  {
    name: "Linux Automation Scripts", category: "SYSTEMS", featured: false,
    description: "Small Bash and Linux utilities for repeatable system administration tasks.",
    details: "A collection of practical automation exercises built while learning Linux users, processes, permissions, and system configuration.",
    stack: ["Linux", "Bash", "Git"], repo: GITHUB, art: "terminal",
  },
];

const journey = [
  { year: "2023", title: "Started B.Tech CSE", description: "Built foundations in programming, databases, computer networks, and object-oriented programming." },
  { year: "2024", title: "Started building software", description: "Practiced Java, Python, JavaScript, HTML, and CSS through academic and personal projects." },
  { year: "2025", title: "Backend & full-stack focus", description: "Worked with REST APIs, databases, software design, and the Event Management System." },
  { year: "2026", title: "Cloud Engineer Intern", description: "Applied AWS, Docker, Terraform, Jenkins, Ansible, and Linux to automation and deployment work." },
  { year: "NEXT", title: "Software + cloud AI", description: "Grow into a software engineer and cloud AI engineer building scalable, intelligent applications." },
];

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.14 }} transition={{ duration: 0.48, delay, ease: [0.2, 0.7, 0.25, 1] }}>{children}</motion.div>;
}

function SectionHeading({ number, eyebrow, title, description }: { number: string; eyebrow: string; title: ReactNode; description?: string }) {
  return <div className="section-heading"><div className="section-kicker"><span>{number}</span>{eyebrow}</div><div className="section-heading-row"><h2>{title}</h2>{description && <p>{description}</p>}</div></div>;
}

function ThemeButton() {
  const [dark, setDark] = useState(() => localStorage.getItem("portfolio-theme") === "dark");
  useEffect(() => {
    const saved = localStorage.getItem("portfolio-theme");
    const value = saved ? saved === "dark" : false;
    document.documentElement.dataset.theme = value ? "dark" : "light";
  }, []);
  const toggle = () => {
    const value = document.documentElement.dataset.theme !== "dark";
    document.documentElement.dataset.theme = value ? "dark" : "light";
    localStorage.setItem("portfolio-theme", value ? "dark" : "light");
    setDark(value);
  };
  return <button className="icon-button" onClick={toggle} aria-label={`Switch to ${dark ? "light" : "dark"} theme`} title={`Switch to ${dark ? "light" : "dark"} theme`}>{dark ? <Sun size={17} /> : <Moon size={17} />}</button>;
}

function ProjectArtwork({ art }: { art: string }) {
  return <div className={`project-art art-${art}`} aria-hidden="true"><div className="art-window"><div className="art-window-bar"><span /><span /><span /><i>{art.toUpperCase()} / PREVIEW</i></div>
    {art === "deployer" && <div className="deploy-art"><div className="deploy-stage"><small>01 / SOURCE</small><b>Application</b><span>Express API</span></div><i className="art-arrow">→</i><div className="deploy-stage"><small>02 / INFRA</small><b>Terraform</b><span>AWS · EC2 · VPC</span></div><i className="art-arrow">→</i><div className="deploy-stage deploy-live"><small>03 / DELIVERY</small><b>Deployed</b><span><i /> Pipeline healthy</span></div></div>}
    {art === "events" && <div className="events-art"><small>UPCOMING / 02</small><b>Ideas worth<br />showing up for.</b><div><i />Design futures <span>18:30 · East Hall</span></div><div><i />Cloud native day <span>09:00 · Studio 4</span></div></div>}
    {art === "civic" && <div className="civic-art"><span>CIVIC PULSE / COMMUNITY</span><strong>See it.<br />Report it.<br /><em>Improve it.</em></strong><div><i /> Local issues, visible progress</div></div>}
    {art === "vpc" && <div className="vpc-art"><span>AWS REGION · US-EAST-1</span><div className="vpc-frame"><small>VPC / 10.0.0.0/16</small><div><i>PUBLIC SUBNET</i><i>PRIVATE SUBNET</i></div><b>Route table <span>→</span> Security groups</b></div></div>}
    {art === "docker" && <div className="docker-art"><div className="docker-box"><span>▧</span><b>web-service</b><small>CONTAINER · RUNNING</small></div><i>→</i><div className="docker-box docker-image"><span>◫</span><b>portable image</b><small>BUILD · READY</small></div></div>}
    {art === "terraform" && <div className="terminal-art"><small>main.tf</small><p><i>01</i> <b>resource</b> <em>"aws_vpc"</em> &#123;</p><p><i>02</i> &nbsp;cidr_block = <em>"10.0.0.0/16"</em></p><p><i>03</i> &nbsp;enable_dns_support = <strong>true</strong></p><p><i>04</i> &#125;</p><span>▌</span></div>}
    {art === "pipeline" && <div className="pipeline-art"><small>MAIN / BUILD #024</small><div><i><Check size={14} /></i><span /><i><Check size={14} /></i><span /><i className="pipeline-current">03</i></div><section><b>Source</b><b>Build & test</b><b>Deploy</b></section><small className="pipeline-ok">● All checks complete</small></div>}
    {art === "terminal" && <div className="terminal-art"><small>bash · automation.sh</small><p><i>$</i> ./health-check.sh</p><p><i>✓</i> services running</p><p><i>✓</i> disk usage normal</p><p><i>✓</i> backup verified</p><span>▌</span></div>}
  </div></div>;
}

function ProjectDialog({ project, onClose }: { project: (typeof projects)[number]; onClose: () => void }) {
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [onClose]);
  return <motion.div className="dialog-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => event.target === event.currentTarget && onClose()}><motion.section className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title" initial={{ opacity: 0, y: 18, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.985 }}><div className="dialog-head"><span>PROJECT / {String(projects.indexOf(project) + 1).padStart(2, "0")}</span><button className="icon-button" onClick={onClose} aria-label="Close project details"><X size={17} /></button></div><ProjectArtwork art={project.art} /><div className="dialog-content"><span className="project-category">{project.category}</span><h3 id="dialog-title">{project.name}</h3><p>{project.details}</p><div className="tag-list">{project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}</div><a className="button button-dark" href={project.repo} target="_blank" rel="noreferrer">Open GitHub repository <ExternalLink size={15} /></a></div></motion.section></motion.div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const updateScroll = () => {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(range > 0 ? window.scrollY / range : 0);
      setShowTop(window.scrollY > 560);
    };
    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  return <>
    <div className="scroll-progress" style={{ transform: `scaleX(${scrollProgress})` }} aria-hidden="true" />
    <header className="site-header"><a className="brand" href="#home"><span className="brand-mark">ST</span><span className="brand-text">SURESH THIRUMALAGIRI<small>SOFTWARE · CLOUD · AUTOMATION</small></span></a><nav className={`site-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">{navigation.map(([label, target]) => <a key={target} href={`#${target}`} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav><div className="header-actions"><ThemeButton /><a className="header-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={14} /></a><button className="icon-button mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation" : "Open navigation"}>{menuOpen ? <X size={19} /> : <Menu size={19} />}</button></div></header>
    <main id="home">
      <section className="hero section-wrap"><div className="hero-content"><div className="open-badge"><i /> FINAL-YEAR CSE STUDENT <span>·</span> OPEN TO OPPORTUNITIES</div><p className="hero-intro">Hello, I&apos;m</p><h1>Suresh<br /><span>Thirumalagiri</span></h1><p className="hero-role">Software Developer <i /> Cloud Engineer <i /> DevOps Enthusiast <i /> Aspiring AI Engineer</p><p className="hero-summary">Final-year Computer Science Engineering student with hands-on experience building software applications, REST APIs, cloud infrastructure, and CI/CD pipelines. Passionate about software development, cloud technologies, automation, and artificial intelligence.</p><div className="hero-actions"><a className="button button-primary" href="#projects">View projects <ArrowDownRight size={16} /></a><a className="button button-outline" href={RESUME} target="_blank" rel="noreferrer">View resume <FileText size={15} /></a><a className="button button-outline" href={RESUME} download="Thirumalagiri_Suresh_Resume_Final.pdf">Download resume <Download size={15} /></a><a className="button button-text" href="#contact">Contact me <ArrowRight size={15} /></a></div><div className="hero-socials"><span>FIND ME</span><a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub profile"><SiGithub size={17} /><b>GitHub</b><ExternalLink size={12} /></a>{LINKEDIN ? <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><FaLinkedin size={17} /><b>LinkedIn</b><ExternalLink size={12} /></a> : <a className="social-pending" href="#contact"><FaLinkedin size={17} /><b>LinkedIn</b><span>add profile URL</span></a>}<a href={`mailto:${EMAIL}`} aria-label="Email Suresh"><Mail size={17} /><b>Email</b><ExternalLink size={12} /></a></div></div><div className="hero-photo-wrap"><div className="photo-ring"><img src="/profile-photo-240.jpg" srcSet="/profile-photo-120.jpg 120w, /profile-photo-240.jpg 240w, /profile-photo-600.jpg 600w" sizes="(max-width: 760px) 112px, (max-width: 1050px) 260px, 300px" alt="Suresh Thirumalagiri" className="hero-photo" width={600} height={600} fetchPriority="high" decoding="async" /></div><div className="photo-caption"><span><i /> CLOUD ENGINEER</span><span>HYDERABAD, INDIA</span></div><div className="photo-index">PROFILE<br />ST / 2026</div><div className="hero-note"><span>BUILDING</span><b>software<br />that scales.</b></div></div><a className="scroll-cue" href="#about">SCROLL TO EXPLORE <ArrowDown size={14} /></a></section>

      <section className="quick-facts"><div className="section-wrap quick-facts-inner"><span>QUICK PROFILE</span><b><GraduationCap size={15} /> B.Tech CSE · 2023–2027</b><b><BriefcaseBusiness size={15} /> Cloud Engineer Intern</b><b><Code2 size={15} /> Software & cloud projects</b><a href={GITHUB} target="_blank" rel="noreferrer">GITHUB PROFILE <ArrowUpRight size={13} /></a></div></section>

      <section className="section-wrap section-block" id="about"><SectionHeading number="01" eyebrow="ABOUT ME" title={<>A student who likes to <em>build.</em></>} description="Final-year B.Tech Computer Science and Engineering student currently working as a Cloud Engineer Intern." /><div className="about-layout"><Reveal className="about-copy"><p>I enjoy building software applications, backend systems, cloud infrastructure, and automation solutions. I continuously learn new technologies and like working on practical projects that solve real problems.</p><p>My goal is to grow into a software engineer and cloud AI engineer, contributing to scalable products and intelligent cloud-native applications.</p><div className="interest-list"><span>INTERESTS</span>{["Software Engineering", "Full Stack Development", "Cloud Computing", "DevOps", "Artificial Intelligence"].map((item) => <b key={item}>{item}</b>)}</div></Reveal><Reveal className="about-callout" delay={0.08}><span className="callout-label">CURRENTLY</span><div className="callout-icon"><BriefcaseBusiness size={19} /></div><h3>Cloud Engineer Intern</h3><p>Learning by contributing to infrastructure automation, configuration management, and CI/CD workflows.</p><a href="#experience">See internship experience <ArrowRight size={14} /></a><div className="callout-code">01 / PROFESSIONAL PROFILE</div></Reveal></div></section>

      <section className="education-band" id="education"><div className="section-wrap"><SectionHeading number="02" eyebrow="EDUCATION" title={<>The foundation <em>underneath.</em></>} /><Reveal className="education-card"><div className="education-icon"><GraduationCap size={22} /></div><div className="education-main"><span className="eyebrow">BACHELOR OF TECHNOLOGY</span><h3>St. Peter&apos;s Engineering College</h3><p>Computer Science and Engineering <span>·</span> Hyderabad</p><div className="course-list"><span>RELEVANT COURSEWORK</span>{["Data Structures", "Computer Networks", "Databases", "Object-Oriented Programming", "Web Development"].map((course) => <b key={course}>{course}</b>)}</div></div><div className="education-dates">AUG 2023 — MAR 2027<strong>Expected graduation · 2027</strong></div></Reveal></div></section>

      <section className="section-wrap section-block journey-section" id="journey"><SectionHeading number="03" eyebrow="MY JOURNEY" title={<>Learning, then <em>applying.</em></>} description="A steady progression from computer science fundamentals to building and deploying applications." /><div className="journey-list">{journey.map((item, index) => <Reveal className="journey-item" key={item.year} delay={index * 0.04}><span className="journey-year">{item.year}</span><span className="journey-node"><i /></span><div><span className="journey-step">STEP 0{index + 1}</span><h3>{item.title}</h3><p>{item.description}</p></div></Reveal>)}</div></section>

      <section className="skills-band" id="skills"><div className="section-wrap"><SectionHeading number="04" eyebrow="SKILLS" title={<>Tools I&apos;m learning to <em>use well.</em></>} description="A working toolkit across software development, web APIs, databases, cloud, and automation." /><div className="skill-grid">{skillGroups.map((group, index) => <Reveal className="skill-card" key={group.title} delay={index * 0.035}><span className="skill-index">0{index + 1}</span><h3>{group.title}</h3><div className="tag-list">{group.items.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div></Reveal>)}</div></div></section>

      <section className="section-wrap section-block projects-section" id="projects"><SectionHeading number="05" eyebrow="SELECTED PROJECTS" title={<>Built hands-on. <em>Shared openly.</em></>} description="A mix of full-stack applications and cloud automation work. Select a project for the implementation details." /><div className="project-grid">{projects.map((project, index) => <Reveal className={`project-card ${project.featured ? "is-featured" : ""}`} key={project.name} delay={(index % 2) * 0.05}><button className="project-trigger" onClick={() => setSelectedProject(project)}><ProjectArtwork art={project.art} /><div className="project-card-copy"><span className="project-category">{project.category}</span><div className="project-title"><h3>{project.name}</h3><span><ArrowUpRight size={16} /></span></div><p>{project.description}</p><div className="tag-list">{project.stack.slice(0, 4).map((tech) => <span className="tag" key={tech}>{tech}</span>)}</div></div></button><div className="project-card-foot"><span>{project.featured ? "FEATURED PROJECT" : "PROJECT / STUDY"}</span><a href={project.repo} target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()}><SiGithub size={14} /> GitHub repository <ExternalLink size={12} /></a></div></Reveal>)}</div><div className="all-projects-link"><span>More code and experiments on GitHub</span><a href={GITHUB} target="_blank" rel="noreferrer">Visit GitHub <ArrowUpRight size={14} /></a></div></section>

      <section className="experience-band" id="experience"><div className="section-wrap"><SectionHeading number="06" eyebrow="INTERNSHIP EXPERIENCE" title={<>Learning inside <em>real teams.</em></>} description="Two internship experiences spanning cloud engineering and technical testing." /><div className="experience-list"><Reveal className="experience-card"><div className="experience-mark">SG</div><div className="experience-content"><div className="experience-top"><span className="experience-type">CLOUD ENGINEERING</span><span>JUL 2026 — PRESENT</span></div><h3>Cloud Engineer Intern</h3><p className="experience-company">Seneca Global IT Services Pvt. Ltd. <i>·</i> Hyderabad</p><p className="experience-summary">Working on infrastructure as code, configuration management, and CI/CD automation on AWS.</p><ul><li>Automated EC2 configuration and Docker installation with Ansible playbooks.</li><li>Designed AWS VPCs, subnets, route tables, and security groups using Terraform.</li><li>Built Jenkins pipelines for Docker image builds and EC2 deployments with health checks.</li><li>Practiced Linux administration and Git/GitHub workflows.</li></ul><div className="tag-list">{["AWS", "Terraform", "Docker", "Ansible", "Jenkins", "Linux"].map((item) => <span className="tag" key={item}>{item}</span>)}</div></div></Reveal><Reveal className="experience-card" delay={0.08}><div className="experience-mark testing-mark">PE</div><div className="experience-content"><div className="experience-top"><span className="experience-type">SOFTWARE TESTING</span><span>JAN 2026 — MAR 2026</span></div><h3>Technical &amp; Functional Testing Intern</h3><p className="experience-company">PRAM Edu <i>·</i> Remote</p><p className="experience-summary">Completed 150+ hours of training in functional testing and application performance analysis.</p><ul><li>Conducted functional tests to validate application modules across devices.</li><li>Analyzed application performance, identified glitches, and documented improvements.</li></ul><div className="tag-list"><span className="tag">Functional Testing</span><span className="tag">Performance Analysis</span><span className="tag">Bug Reporting</span></div></div></Reveal></div></div></section>

      <section className="section-wrap section-block certificates-section" id="certificates"><SectionHeading number="07" eyebrow="CERTIFICATES & TRAINING" title={<>Learning with <em>structure.</em></>} description="Completed coursework listed on the resume. Certificate documents can be added when supplied." /><div className="certificate-grid"><Reveal className="certificate-card"><div className="certificate-emblem">AWS</div><div className="certificate-info"><span className="eyebrow">AMAZON WEB SERVICES</span><h3>AWS Cloud Practitioner Essentials</h3><p>Cloud concepts, core infrastructure, security models, pricing, and foundational AWS services.</p><span className="certificate-status"><i /> COURSE COMPLETED · FILE NOT PROVIDED</span></div><div className="certificate-actions"><a href="#resume">View resume entry <ArrowUpRight size={13} /></a><button type="button" disabled title="Add the certificate PDF to enable download"><Download size={14} /> Certificate file needed</button></div></Reveal><Reveal className="certificate-card" delay={0.07}><div className="certificate-emblem nptel-emblem">NPTEL</div><div className="certificate-info"><span className="eyebrow">NPTEL · IIT KHARAGPUR</span><h3>Blockchain and its Applications</h3><p>12-week certification course covering blockchain technology and its applications. Jan–Apr 2026.</p><span className="certificate-status"><i /> COURSE COMPLETED · FILE NOT PROVIDED</span></div><div className="certificate-actions"><a href="#resume">View resume entry <ArrowUpRight size={13} /></a><button type="button" disabled title="Add the certificate PDF to enable download"><Download size={14} /> Certificate file needed</button></div></Reveal></div></section>

      <section className="github-band" id="github"><div className="section-wrap github-layout"><SectionHeading number="08" eyebrow="GITHUB" title={<>Code, projects, <em>progress.</em></>} description="Explore repositories and source code directly on GitHub." /><a className="button button-dark" href={GITHUB} target="_blank" rel="noreferrer"><SiGithub size={16} /> Visit GitHub <ExternalLink size={14} /></a></div></section>

      <section className="section-wrap linkedin-section"><div className="linkedin-card"><div className="linkedin-icon"><FaLinkedin size={22} /></div><div><span className="eyebrow">LINKEDIN</span><h3>Let&apos;s connect professionally.</h3><p>{LINKEDIN ? "Find my experience, education, and professional updates on LinkedIn." : "Add your LinkedIn profile URL to .env.local to activate this direct profile link."}</p></div>{LINKEDIN ? <a className="button button-outline" href={LINKEDIN} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={14} /></a> : <span className="link-needed">PROFILE URL NEEDED</span>}</div><div className="linkedin-card"><div className="gmail-icon"><SiGmail size={20} /></div><div><span className="eyebrow">GMAIL</span><h3>Reach out via Gmail.</h3><p>{EMAIL}</p></div><a className="button button-outline" href={GMAIL_URL} target="_blank" rel="noreferrer">Email on Gmail <ArrowUpRight size={14} /></a></div></section>

      <section className="resume-band" id="resume"><div className="section-wrap"><SectionHeading number="09" eyebrow="RESUME" title={<>The full picture, <em>on one page.</em></>} description="Open the PDF in a new tab or download a copy for later." /><div className="resume-toolbar"><div><FileText size={17} /><span>Thirumalagiri_Suresh_Resume_Final.pdf</span></div><div><a className="button button-outline" href={RESUME} target="_blank" rel="noreferrer">View resume <ExternalLink size={14} /></a><a className="button button-primary" href={RESUME} download="Thirumalagiri_Suresh_Resume_Final.pdf">Download PDF <Download size={15} /></a></div></div><div className="resume-preview"><iframe src={`${RESUME}#toolbar=0&navpanes=0&view=FitH`} title="Resume preview for Suresh Thirumalagiri" loading="lazy" /><div className="resume-fallback"><FileText size={25} /><p>Your browser can open the full resume in a new tab.</p><a href={RESUME} target="_blank" rel="noreferrer">Open resume <ArrowUpRight size={14} /></a></div></div></div></section>

      <section className="contact-section" id="contact"><div className="section-wrap contact-layout"><div className="contact-copy"><SectionHeading number="10" eyebrow="CONTACT" title={<>Let&apos;s make a <em>connection.</em></>} description="Open to software engineering, cloud, and DevOps internship opportunities." /><div className="contact-links"><a href={GMAIL_URL} target="_blank" rel="noreferrer"><span><SiGmail size={16} /></span><div><small>GMAIL</small><b>{EMAIL}</b></div><ArrowUpRight size={14} /></a><a href={GITHUB} target="_blank" rel="noreferrer"><span><SiGithub size={17} /></span><div><small>GITHUB</small><b>github.com/SureshThirumalagiri3363</b></div><ArrowUpRight size={14} /></a>{LINKEDIN && <a href={LINKEDIN} target="_blank" rel="noreferrer"><span><FaLinkedin size={17} /></span><div><small>LINKEDIN</small><b>Connect on LinkedIn</b></div><ArrowUpRight size={14} /></a>}</div></div></div></section>
    </main>

    <footer className="site-footer"><div className="section-wrap footer-main"><a className="brand" href="#home"><span className="brand-mark">ST</span><span className="brand-text">SURESH THIRUMALAGIRI<small>FINAL-YEAR CSE · 2027</small></span></a><p>Software, cloud, automation, and always learning.</p><div className="footer-social"><a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><SiGithub size={17} /></a>{LINKEDIN && <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin size={17} /></a>}<a href={`mailto:${EMAIL}`} aria-label="Email"><Mail size={17} /></a></div></div><div className="section-wrap footer-bottom"><span>© 2026 SURESH THIRUMALAGIRI</span><div>{[["About", "about"], ["Projects", "projects"], ["Resume", "resume"], ["Contact", "contact"]].map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</div><a href={RESUME} download="Thirumalagiri_Suresh_Resume_Final.pdf">Download resume <Download size={13} /></a></div></footer>
    <AnimatePresence>{selectedProject && <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />}</AnimatePresence>
    <AnimatePresence>{showTop && <motion.button className="scroll-top icon-button" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Scroll to top"><ChevronDown size={17} /></motion.button>}</AnimatePresence>
  </>;
}
