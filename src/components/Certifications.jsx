import "../styles/Certifications.css";
import { FaExternalLinkAlt } from "react-icons/fa";

function Certifications() {
  const certifications = [
     {
      title: "C++ Programming",
      provider: "Saylor Academy",
      score: "100%",
      year: "2025",
      link: "https://drive.google.com/file/d/1x5yPQC1WXNDV2odT0VnMqljrGUtJn8AK/view?usp=drive_link",
    },
     
    {
      title: "Data Structure",
      provider: "Udemy",
      score: "100%",
      year: "2024",
      link: "https://drive.google.com/file/d/1WaR5rlGcvD9hsuaCGmwcqgqGXgzpMgdq/view?usp=sharing",
    },
    {
      title: "Understanding Incubation and Entrepreneurship",
      provider: "NPTEL",
      score: "85%",
      year: "2026",
      link: "https://drive.google.com/file/d/1wkFeKAdA48WegmB3q4cNFO5DzWt0QB15/view?usp=drive_link",
    },
    {
      title: "Linguaskill Business",
      provider: "Cambridge English",
      score: "B1 Level",
      year: "2026",
      link: "https://drive.google.com/file/d/1neZ-iCoHrPbYtGUYjKbjQALZRHJhjgZP/view?usp=drive_link",
    },
    {
      title: "Responsible and Safe AI Systems",
      provider: "NPTEL",
      score: "57%",
      year: "2025",
      link: "https://drive.google.com/file/d/1nx-ZFtxtkJBHjjtlybgklv6Dcz0joOCy/view?usp=drive_link",
    },
    {
      title: "Introduction to Generative AI",
      provider: "IBM SkillsBuild",
      score: "100%",
      year: "2025",
      link: "https://drive.google.com/file/d/1E7E7W6ZfJRKX1uu7jKMh7Sf_yv0ZEvZq/view?usp=drive_link",
    },
    {
      title: "Agentforce Specialist",
      provider: "Salesforce",
      score: "100%",
      year: "2025",
      link: "https://drive.google.com/file/d/1HvvgfY3JGv4fzwl2jsa__W8D21yL91x-/view?usp=drive_link",
    },
  
  ];

  return (
    <section className="certifications" id="certifications">
      <div className="certifications-container">

        <div className="certifications-header">
          <span className="certifications-tag">
            CERTIFICATIONS
          </span>

          <h1>Learning & Achievements</h1>

          <div className="title-line"></div>
        </div>

        <div className="certifications-list">

          {certifications.map((item, index) => (
            <div className="certificate-card" key={index}>

              <div className="certificate-left">
                <h3>{item.title}</h3>

                <p>
                  {item.provider}

                  {item.score && (
                    <span className="certificate-score">
                      {" "}• {item.score}
                    </span>
                  )}
                </p>
              </div>

              <div className="certificate-right">

                <span className="certificate-year">
                  {item.year}
                </span>

                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="view-btn"
                >
                  View
                  <FaExternalLinkAlt />
                </a>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Certifications;