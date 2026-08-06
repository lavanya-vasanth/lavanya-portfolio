import "../styles/Achievements.css";

function Achievements() {
  const achievements = [
   
    {
      title:
        "Research Paper Published – ICPCSN 2025",
      description:
        "Published a research paper titled 'Development and Implementation of a Smart Blind Stick using IoT' at ICPCSN-2025.",
      year: "2025",
      link: "https://drive.google.com/file/d/15YUtOFc8fi91QeB6Xy4yHsDwnrJ3Z6g2/view?usp=sharing",
    },
    {
      title: "Won 1st Place in Project Expo",
      description:
        "Secured first place in the Project Expo held at Sri Eshwar College of Engineering for an innovative project solution.",
      year: "2025",
      link: "https://drive.google.com/file/d/1rS9dZ-yJ2V9NtkXCRB9tZcB70KUa7NBI/view?usp=sharing",
    },
    {
      title: "Won First Prize in Paper Presentation",
      description:
        "Received first prize in a technical paper presentation competition for research excellence and effective communication.",
      year: "2023",
      link: "https://drive.google.com/file/d/1sWTtgLurEfXy9617W3zAGF-M9sy8wEow/view?usp=sharing",
    },
  ];

  return (
    <section id="achievements" className="achievements">
      <div className="achievements-container">
        <div className="achievement-tag">MY JOURNEY</div>

        <h2>Achievements</h2>

        <div className="achievement-grid">
          {achievements.map((item, index) => (
            <div key={index} className="achievement-card">
              <div className="achievement-year">{item.year}</div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <a
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="achievement-btn"
              >
                View →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Achievements;