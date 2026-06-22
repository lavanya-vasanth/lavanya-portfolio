import "../styles/Skills.css";

import {
  FaCode,
  FaLaptopCode,
  FaTools,
} from "react-icons/fa";

function Skills() {
  const programming = [
    "C++",
    "C",
    "Java",
    "JavaScript",
    "Python",
  ];

  const web = [
    "HTML",
    "CSS",
    "React.js",
    "Next.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "REST APIs",
  ];

  const tools = [
    "DSA",
    "DBMS",
    "OOPS",
    "OS",
    "CN",
    "Git",
    "GitHub",
    "VS Code",
    "Postman",
    "MySQL",
    "Canva",
    "Excel",
    "PowerPoint",
  ];

  return (
    <section className="skills" id="skills">
      <div className="skills-container">

        <div className="skills-header">
          <span className="skills-tag">SKILLS</span>

          <h1>Professional Skillset</h1>

          <div className="title-line"></div>
        </div>

        <div className="skills-grid">

          <div className="skills-card">
            <div className="card-header">

              <div className="card-icon">
                <FaCode />
              </div>

              <h2>Programming Languages</h2>

              <p>
                Languages I use for problem solving and
                application development.
              </p>

            </div>

            <div className="card-divider"></div>

            <div className="tools-container">
              {programming.map((skill, index) => (
                <span className="tool-badge" key={index}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="skills-card">
            <div className="card-header">

              <div className="card-icon">
                <FaLaptopCode />
              </div>

              <h2>Web Technologies</h2>

              <p>
                Technologies used to build modern,
                scalable web applications.
              </p>

            </div>

            <div className="card-divider"></div>

            <div className="tools-container">
              {web.map((skill, index) => (
                <span className="tool-badge" key={index}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="skills-card">
            <div className="card-header">

              <div className="card-icon">
                <FaTools />
              </div>

              <h2>Core Concepts & Tools</h2>

              <p>
                Fundamental concepts and development
                tools I work with regularly.
              </p>

            </div>

            <div className="card-divider"></div>

            <div className="tools-container">
              {tools.map((tool, index) => (
                <span className="tool-badge" key={index}>
                  {tool}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Skills;