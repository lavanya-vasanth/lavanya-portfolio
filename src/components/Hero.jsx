import "../styles/Hero.css";

import profile from "../assets/profile.jpg";
import resume from "../assets/resume.pdf";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function Hero() {
  return (
    <section className="hero" id="home">

      {/* LEFT SIDE */}

      <div className="hero-left">

        <h1>
          Hi, I'm <span>Lavanya</span>
        </h1>

        <h2 className="hero-role">
  MERN Stack Developer
  <span className="rocket">🚀</span>
</h2>

        <p>
          Passionate about building modern, responsive, and
          user-friendly web applications using MERN Stack
          technologies.
        </p>

        {/* TECH STACK */}

        <div className="tech-stack">
          <span>React.js</span>
          <span>Node.js</span>
          <span>Express.js</span>
          <span>MongoDB</span>
        </div>

        {/* RESUME BUTTON */}

        <div className="hero-buttons">
          <a href={resume} download>
            <button className="resume-btn">
              Download Resume
            </button>
          </a>
        </div>

        {/* SOCIAL ICONS */}

        <div className="social-icons">

          {/* GitHub */}

          <a
            href="https://github.com/lavanya-vasanth"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          {/* LinkedIn */}

          <a
            href="https://www.linkedin.com/in/lavanya-v-33760a293/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>

          {/* SkillRack */}

          <a
            href="https://www.skillrack.com/faces/resume.xhtml?id=484049&key=4b32a18dd4261b8ba8d675dd278b56124a252645"
            target="_blank"
            rel="noreferrer"
            className="skillrack-btn"
            aria-label="SkillRack"
          >
            SR
          </a>

        </div>

      </div>

      {/* RIGHT SIDE */}

      <div className="hero-right">

        <div className="image-wrapper">

          <img
            src={profile}
            alt="Lavanya Profile"
          />

        </div>

      </div>

    </section>
  );
}

export default Hero;