import hariImg from "./assets/hari.jpeg";
import "./index.css";
import { useState } from "react";

// Mobile App images
import m1 from "./assets/in1.png";
import m2 from "./assets/in2.png";
import m3 from "./assets/in3.png";
import m4 from "./assets/in4.png";
import m5 from "./assets/in5.png";
import m6 from "./assets/in6.png";
import m7 from "./assets/in7.png";




// Food App images
import f1 from "./assets/img1.png";
import f2 from "./assets/img2.png";
import f3 from "./assets/img3.png";
import f4 from "./assets/img4.png";
import f5 from "./assets/img5.png";
import f6 from "./assets/img6.png";

import {
  FaEnvelope,
  FaPhone,
  FaGithub,
  FaLinkedin
} from "react-icons/fa";
export default function App() {
 const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "Mobile Shop App",
      desc: "E-commerce mobile shopping application built using React.",
      images: [m1, m2, m3,m4,m5,m6,m7],
    },
    {
      id: 2,
      title: "Food Ordering System",
      desc: "Online food ordering simulation system with cart and UI flow.",
      images: [f2, f1, f3, f4 ,f5, f6],
    },
  ];
  return (
    <div className="app">

  {/* Navbar */}
  <nav className="navbar">
    <h1 className="logo">Suryahari K</h1>

    <div className="nav-links">
      <a href="#about">About</a>
      <a href="#skills">Skills</a>
      <a href="#experience">Experience</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </div>
  </nav>

  {/* Hero */}
  <section className="hero">
    <div>
      <p className="tag">Hello, I'm</p>

      <h1 className="title">
        Suryahari K
      </h1>

      <h2 className="subtitle">
        Frontend Developer & IT Student
      </h2>

      <p className="desc">
        Passionate about building responsive web applications
        using React.js, JavaScript and modern frontend
        technologies.
      </p>

        <div className="btn-group">
 

  <a
    href="/resume.pdf"
    target="_blank"
    rel="noopener noreferrer"
    className="btn outline"
  >
    View Resume
  </a>


        <a href="#projects" className="btn outline">
          View Projects
        </a>
      </div>
    </div>

    <div className="hero-img">
      <div className="glow"></div>

      <img
        src={hariImg}
        alt="Suryahari"
      />
    </div>
  </section>

  {/* About */}
  <section id="about" className="section">
    <h2>About Me</h2>

    <p>
      I am pursuing B.Tech Information Technology at
      Government College of Technology, Coimbatore.
      I have experience building responsive web applications
      and enjoy working with React.js, JavaScript,
      Tailwind CSS and modern frontend technologies.
    </p>
  </section>

<section id="skills" className="section skills">
  <h2>Skills</h2>

  <div className="skill-container">

    {/* Languages Circle */}
    <div className="skill-circle-box">
      <h3>Languages</h3>

      <div className="circle-content">
        <button className="skill-btn">C</button>
        <button className="skill-btn">C++</button>
        <button className="skill-btn">Java</button>
        <button className="skill-btn">Python</button>
      </div>
    </div>

    {/* Frontend Circle */}
    <div className="skill-circle-box">
      <h3>Frontend</h3>

      <div className="circle-content">
        <button className="skill-btn">HTML</button>
        <button className="skill-btn">CSS</button>
        <button className="skill-btn">JavaScript</button>
        <button className="skill-btn">React</button>
      </div>
    </div>

    {/* Tools Circle */}
    <div className="skill-circle-box">
      <h3>Tools</h3>

      <div className="circle-content">
        <button className="skill-btn">Git</button>
        <button className="skill-btn">GitHub</button>
        <button className="skill-btn">VS Code</button>
        <button className="skill-btn">Colab</button>
      </div>
    </div>

  </div>
</section>


{/* Experience */}
<section id="experience" className="section experience">
  <h2>Experience</h2>

  <div className="exp-card">

    <div className="exp-header">
      <img src="/logo.png" alt="Live Stream Technology" />
      
      <div>
        <h3>Frontend Developer Intern</h3>
        <p className="company">
          Live Stream Technology | Apr 2026 – May 2026
        </p>
      </div>
    </div>

    <ul className="exp-list">
      <li>Developed responsive user interfaces using React.js.</li>
      <li>Built reusable UI components.</li>
      <li>Improved frontend performance and responsiveness.</li>
      <li>Collaborated with developers to implement features.</li>
    </ul>

  </div>
</section>

   {/* Projects Section */}
<section id="projects" className="section">
  <h2>Featured Projects</h2>

  <div className="project-grid">
    {projects.map((p) => (
      <div key={p.id} className="project-card">

        {/* Project Image */}
        <img
          src={p.images[0]}
          alt={p.title}
          onClick={() => setSelectedProject(p)}
        />

        {/* Content */}
        <div className="project-content">
          <h3>{p.title}</h3>
          <p>{p.desc}</p>

          <button
            className="project-btn"
            onClick={() => setSelectedProject(p)}
          >
            View Details →
          </button>
        </div>

      </div>
    ))}
  </div>
</section>

{/* MODAL */}
{selectedProject && (
  <div className="modal" onClick={() => setSelectedProject(null)}>

    <div
      className="modal-box"
      onClick={(e) => e.stopPropagation()}
    >

      <h2>{selectedProject.title}</h2>
      <p>{selectedProject.desc}</p>

      {/* FIXED IMAGE GRID (IMPORTANT CHANGE) */}
      <div className="modal-gallery">
        {selectedProject.images.map((img, i) => (
          <img key={i} src={img} alt="project preview" />
        ))}
      </div>

      <button
        className="modal-close-btn"
        onClick={() => setSelectedProject(null)}
      >
        Close
      </button>

    </div>

  </div>
)}
   

{/* Certifications */}
<section className="section" id="certifications">
  <h2>Certifications</h2>

  <div className="cert-grid">

    <div className="cert-card">
      <h3>IBM SkillsBuild</h3>
      <p>Professional skills & industry readiness program</p>

        <a href="/cert-ibm.png" target="_blank" rel="noopener noreferrer" className="cert-btn">
          View Certificate
        </a>
    
    </div>

    <div className="cert-card">
      <h3>Google Cyber Security</h3>
      <p>Security fundamentals, threat detection & protection</p>

        <a href="/cert-google.png" target="_blank" rel="noopener noreferrer" className="cert-btn">
          View Certificate
        </a>
    
    </div>

    <div className="cert-card">
      <h3>Microsoft Digital Skills</h3>
      <p>Cloud, productivity & digital transformation basics</p>

      
        <a href="/cert-microsoft.png" target="_blank" rel="noopener noreferrer" className="cert-btn">
          View Certificate
        </a>
      
    </div>

  </div>
</section>

  {/* Contact */}
<section id="contact" className="section">
  <h2>Contact</h2>

  <div className="contact-info">

    <div className="contact-item">
      <FaEnvelope className="contact-icon" />
      <div>
        <div className="contact-label">Email</div>
        <a href="mailto:loveharihari246@gmail.com">
          loveharihari246@gmail.com
        </a>
      </div>
    </div>

    <div className="contact-item">
      <FaPhone className="contact-icon" />
      <div>
        <div className="contact-label">Phone</div>
        <a href="tel:9043635980">
          9043635980
        </a>
      </div>
    </div>

    <div className="contact-item">
      <FaGithub className="contact-icon" />
      <div>
        <div className="contact-label">GitHub</div>
        <a href="https://github.com/hari23t" target="_blank" rel="noopener noreferrer">
          github.com/hari23t
        </a>
      </div>
    </div>

    <div className="contact-item">
      <FaLinkedin className="contact-icon" />
      <div>
        <div className="contact-label">LinkedIn</div>
        <a
          href="https://linkedin.com/in/hari-lovehari-9b20902a2"
          target="_blank"
          rel="noopener noreferrer"
        >
          linkedin.com/in/hari-lovehari-9b20902a2
        </a>
      </div>
    </div>

  </div>
</section>

</div>
  );
}

/* Reusable section component */
function Section({ id, title, children }) {
  return (
    <section id={id} className="section">
      <h2>{title}</h2>
      <p>{children}</p>
    </section>
  );
}