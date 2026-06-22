import "../styles/Projects.css";

import {
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";

import cookbookImg from "../assets/cookbook.jpg";
import poultryImg from "../assets/poultry.jpg";
import ecofarmImg from "../assets/ecofarm.jpg";

function Projects() {
  const projects = [
    {
      id: "01",
      category: "FULL STACK WEB APPLICATION",
      title: "CookBook Connect",

      image: cookbookImg,

      description:
        "CookBook Connect is a digital recipe platform built using React.js, Next.js, JavaScript, HTML, and CSS. It features secure authentication, categorized recipes, search and filtering, and a fully responsive user interface for a seamless cooking experience.",

      tech: [
        "React.js",
        "Next.js",
        "JavaScript",
        "HTML",
        "CSS",
        "Authentication",
      ],

      github: "https://github.com/lavanya-vasanth/Recipe-frontend",
      live: "https://recipe-frontend-tan.vercel.app/",
    },

    {
      id: "02",
      category: "IoT AUTOMATION SYSTEM",
      title: "Smart Poultry",

      image: poultryImg,

      description:
        "An IoT-driven poultry farm automation system designed to monitor and optimize farm conditions. Features include temperature and humidity monitoring, automatic feeding, smart watering systems, and remote access for efficient farm management.",

      tech: [
        "IoT",
        "Arduino",
        "Sensors",
        "Automation",
        "Embedded Systems",
      ],

      github: "https://drive.google.com/drive/folders/18kAGUCVZ1aXB2oXKHHU0yoN4yqjUfUAi?usp=drive_link",
      live: "https://drive.google.com/drive/folders/18kAGUCVZ1aXB2oXKHHU0yoN4yqjUfUAi?usp=drive_link",
    },

    {
      id: "03",
      category: "WEB APPLICATION",
      title: "EcoFarm Explorer",

      image: ecofarmImg,

      description:
        "EcoFarm Explorer is a responsive platform for discovering farms and booking visits. Built with React.js, Next.js, and JavaScript, it includes authentication, protected routes, filtering functionality, and a smooth booking experience.",

      tech: [
        "React.js",
        "Next.js",
        "JavaScript",
        "Protected Routes",
        "Git",
        "GitHub",
      ],

      github: "https://github.com/lavanya-vasanth/FarmVisit",
      live: "https://ecofarmexplorer.vercel.app/",
    },
  ];

  return (
    <section className="projects" id="projects">
      <div className="projects-container">
        <div className="projects-header">
          <span className="projects-tag">PROJECTS</span>

          <h1>From Ideas to Impact</h1>

          <div className="title-line"></div>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.id}>
              <div className="project-number">
                {project.id}
              </div>

              <div className="project-image">
                <img
                  src={project.image}
                  alt={project.title}
                />
              </div>

              <div className="project-content">
                <span className="project-category">
                  {project.category}
                </span>

                <h2>{project.title}</h2>

                <p>{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((item, index) => (
                    <span key={index}>{item}</span>
                  ))}
                </div>

                <div className="project-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaExternalLinkAlt />
                    Live Demo
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;