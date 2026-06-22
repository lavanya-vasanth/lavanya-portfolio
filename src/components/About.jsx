import "../styles/About.css";

import {
  FaGraduationCap,
  FaCheckCircle,
  FaCalendarAlt,
  FaBriefcase,
} from "react-icons/fa";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-container">

        <div className="about-header">
          <p className="about-tag">ABOUT ME</p>

          <h1>Passionate Developer & Problem Solver</h1>

          <p className="about-description">
            I'm a passionate Full Stack Developer and MERN Stack enthusiast
            currently pursuing B.E in Computer and Communication Engineering.

            With a strong foundation in web technologies and problem-solving
            skills, I love building innovative solutions that make a difference.
          </p>
        </div>

        <div className="about-cards">

          <div className="about-card">
            <div className="icon">
              <FaGraduationCap />
            </div>

            <div>
              <h3>Education</h3>
              <p>B.E CCE - Sri Eshwar College of Engineering</p>
            </div>
          </div>

          <div className="about-card">
            <div className="icon">
              <FaCheckCircle />
            </div>

            <div>
              <h3>CGPA</h3>
              <p>8.20 (Till 5th Semester)</p>
            </div>
          </div>

          <div className="about-card">
            <div className="icon">
              <FaCalendarAlt />
            </div>

            <div>
              <h3>Graduation</h3>
              <p>2023 - 2027</p>
            </div>
          </div>

          <div className="about-card">
            <div className="icon">
              <FaBriefcase />
            </div>

            <div>
              <h3>Status</h3>
              <p>Open to Opportunities</p>
            </div>
          </div>

        </div>

        <div className="about-bottom">

          <p>
            My journey in software development has been driven by curiosity
            and a commitment to excellence. I've completed internships in
            MERN Stack development and have hands-on experience building
            full-stack applications.
          </p>

          <p>
            I thrive in collaborative environments and am always eager to
            learn new technologies.
          </p>

          <div className="about-stats">

            <div className="stat-box">
              <h2>250+</h2>
              <span>LeetCode Problems Solved</span>
            </div>

            <div className="stat-box">
              <h2>5+</h2>
              <span>Projects Completed</span>
            </div>

            <div className="stat-box">
              <h2>2</h2>
              <span>MERN Stack Internships</span>
            </div>

          </div>
        </div>

        <div className="about-buttons">
          <a href="#contact" className="contact-btn">
            Get In Touch
          </a>

          <a href="#projects" className="project-btn">
            View Projects
          </a>
        </div>

      </div>
    </section>
  );
}

export default About;