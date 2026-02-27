import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Mail, Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiRedux,
  SiGit,
  SiGithub,
  SiSocketdotio,
} from "react-icons/si";
import { BsShieldLockFill } from "react-icons/bs";

/* ================= INLINE PREMIUM CSS ================= */
const premiumCSS = `
.app{font-family:system-ui,sans-serif;min-height:100vh;background:#f8fafc;color:#0f172a}
.app.dark{background:#020617;color:#e5e7eb}
.navbar{display:flex;justify-content:space-between;padding:18px 40px;position:sticky;top:0;z-index:10}
.glass-nav{backdrop-filter:blur(14px);background:rgba(255,255,255,.7);border-bottom:1px solid rgba(0,0,0,.05)}
.app.dark .glass-nav{background:rgba(15,23,42,.7)}
.logo{font-weight:700;font-size:20px}
.nav-links{display:flex;gap:18px;align-items:center}
.nav-links a{text-decoration:none;color:inherit}
.theme-btn,.resume-btn{padding:8px 14px;border-radius:10px;border:none;cursor:pointer;background:#4f46e5;color:white}
.section{padding:80px 20px;text-align:center}
.hero-title{font-size:48px;background:linear-gradient(90deg,#4f46e5,#2563eb,#06b6d4);-webkit-background-clip:text;color:transparent}
.hero-text{max-width:600px;margin:auto;opacity:.8}
.section-title{font-size:30px;margin-bottom:40px}
.skills-grid,.projects-grid{display:grid;gap:30px;max-width:1100px;margin:auto}
.skills-grid{grid-template-columns:repeat(auto-fit,minmax(140px,1fr))}
.projects-grid{grid-template-columns:repeat(auto-fit,minmax(320px,1fr))}
.glass-card{background:rgba(255,255,255,.75);backdrop-filter:blur(12px);border-radius:20px;padding:25px;box-shadow:0 10px 25px rgba(0,0,0,.08);transition:.3s}
.app.dark .glass-card{background:rgba(15,23,42,.8)}
.glass-card:hover{transform:translateY(-8px) scale(1.02);box-shadow:0 20px 40px rgba(79,70,229,.25)}
.premium-project:hover{background:linear-gradient(135deg,#4f46e5,#2563eb,#06b6d4);color:white}
.contact-links{display:flex;justify-content:center;gap:20px}
.footer{text-align:center;padding:20px;color:#4f46e5}
.modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.6);display:flex;justify-content:center;align-items:center;z-index:50}
.modal{width:85%;height:85vh;background:white;border-radius:18px;overflow:hidden}
.modal-header{display:flex;justify-content:space-between;padding:10px 15px;background:#f1f5f9}
.download-btn,.close-btn{margin-left:10px;padding:6px 12px;border-radius:8px;border:none;cursor:pointer;color:white}
.download-btn{background:#4f46e5}
.close-btn{background:#ef4444}
.modal iframe{width:100%;height:100%;border:none}
.progress-bar{position:fixed;top:0;left:0;height:4px;background:linear-gradient(90deg,#4f46e5,#2563eb,#06b6d4);transform-origin:left;z-index:1000}
`;

/* ================= SKILLS DATA ================= */
const skills = [
  { name: "HTML", color: "#E34F26", icon: <SiHtml5 size={32} /> },
  { name: "CSS", color: "#1572B6", icon: <SiCss3 size={32} /> },
  { name: "JavaScript", color: "#F7DF1E", icon: <SiJavascript size={32} /> },
  { name: "React", color: "#61DAFB", icon: <SiReact size={32} /> },
  { name: "Node.js", color: "#339933", icon: <SiNodedotjs size={32} /> },
  { name: "Express", color: "#000000", icon: <SiExpress size={32} /> },
  { name: "MySQL", color: "#4479A1", icon: <SiMysql size={32} /> },
  { name: "WebSocket", color: "#010101", icon: <SiSocketdotio size={32} /> },
  { name: "Redux", color: "#764ABC", icon: <SiRedux size={32} /> },
  { name: "JWT / Auth", color: "#2563EB", icon: <BsShieldLockFill size={32} /> },
  { name: "Git", color: "#F05032", icon: <SiGit size={32} /> },
  { name: "GitHub", color: "#181717", icon: <SiGithub size={32} /> },
];

/* ================= PROJECT DATA ================= */
const projects = [
  { title: "Full Stack Authentication System", desc: "React, Node.js, MySQL and JWT based secure authentication system." },
  { title: "Real-Time Chat Application", desc: "Node.js, Express and WebSocket powered real-time messaging platform." },
  { title: "Student Management System", desc: "Full stack system to manage students using React, Node.js and MySQL." },
  { title: "Notes Storing System", desc: "Secure authenticated notes storage application." },
];

function Navbar({ darkMode, setDarkMode, openResume }) {
  return (
    <nav className="navbar glass-nav">
      <h1 className="logo">Astik.dev</h1>
      <div className="nav-links">
        {["about", "skills", "projects", "contact"].map((id) => (
          <a key={id} href={`#${id}`}>{id}</a>
        ))}
        <button onClick={() => setDarkMode(p=>!p)} className="theme-btn">
          {darkMode ? <Sun size={18}/> : <Moon size={18}/>}
        </button>
        <button onClick={openResume} className="resume-btn">Resume</button>
      </div>
    </nav>
  );
}

function Hero(){
  return(
    <section id="about" className="section">
      <motion.h2 initial={{opacity:0,y:40}} animate={{opacity:1,y:0}} className="hero-title">
        <h2>ASTIK KUMAR GUPTA</h2> 
         Full Stack Developer
      </motion.h2>
      <p className="hero-text">Building scalable backend systems and responsive web applications using React, Node.js and MySQL.</p>
    </section>
  );
}

function Skills(){
  return(
    <section id="skills" className="section">
      <h3 className="section-title">Skills</h3>
      <div className="skills-grid">
        {skills.map((skill,i)=>(
          <motion.div key={i} whileHover={{y:-6,scale:1.05}} className="glass-card">
            <div style={{color:skill.color}}>{skill.icon}</div>
            <span>{skill.name}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Projects(){
  return(
    <section id="projects" className="section">
      <h3 className="section-title">Projects</h3>
      <div className="projects-grid">
        {projects.map((project,i)=>(
          <motion.div key={i} whileHover={{y:-10,scale:1.03}} className="glass-card premium-project">
            <h4>{project.title}</h4>
            <p>{project.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Contact(){
  return(
    <section id="contact" className="section">
      <h3 className="section-title">Contact</h3>
      <div className="contact-links">
        <a href="mailto:astikstudy@gmail.com">Email</a>
        <a href="https://github.com/astikk12" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://www.linkedin.com/in/astik-kumar-gupta-8a5893232/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </div>
    </section>
  );
}

function ResumeModal({show,close,resumeUrl,previewUrl}){
  return(
    <AnimatePresence>
      {show && (
        <motion.div className="modal-overlay" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={close}>
          <motion.div className="modal" initial={{scale:.85,opacity:0}} animate={{scale:1,opacity:1}} exit={{scale:.9,opacity:0}} onClick={e=>e.stopPropagation()}>
            <div className="modal-header">
              <span>Resume Preview</span>
              <div>
                <a href={resumeUrl} className="download-btn">Download</a>
                <button onClick={close} className="close-btn">Close</button>
              </div>
            </div>
            <iframe src={previewUrl} title="Resume"/>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Portfolio(){
  const {scrollYProgress}=useScroll();
  const scaleX=useSpring(scrollYProgress);

  const [darkMode,setDarkMode]=useState(false);
  const [showResume,setShowResume]=useState(false);

  useEffect(()=>{
    // ✅ prevent duplicate style injection bug
    const existing=document.getElementById("premium-style");
    if(!existing){
      const style=document.createElement("style");
      style.id="premium-style";
      style.innerHTML=premiumCSS;
      document.head.appendChild(style);
    }

    // ✅ auto detect system theme (fix dark mode confusion)
    const prefersDark=window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDarkMode(prefersDark);
  },[]);

  const resumeUrl="https://drive.google.com/uc?export=download&id=1p03ZSSCYXG9peXy-avHtX1r54lvCwoIb";
  const resumePreviewUrl="https://drive.google.com/file/d/1p03ZSSCYXG9peXy-avHtX1r54lvCwoIb/preview";

  return(
    <div className={darkMode?"app dark":"app"}>
      <motion.div style={{scaleX}} className="progress-bar"/>

      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} openResume={()=>setShowResume(true)}/>
      <Hero/>
      <Skills/>
      <Projects/>
      <Contact/>

      <footer className="footer">© {new Date().getFullYear()} Astik Portfolio</footer>

      <ResumeModal show={showResume} close={()=>setShowResume(false)} resumeUrl={resumeUrl} previewUrl={resumePreviewUrl}/>
    </div>
  );
}
