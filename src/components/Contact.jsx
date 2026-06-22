import "../styles/Contact.css";

import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

import { SiLeetcode } from "react-icons/si";

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        {/* LEFT SIDE */}

        <div className="contact-left">

          <span className="contact-tag">
            CONTACT
          </span>

          <h1>Get In Touch</h1>

          <p className="contact-description">
            I'm always open to discussing new opportunities,
            internships, collaborations, and innovative ideas.
            Feel free to reach out.
          </p>

          <div className="contact-info">

            <div className="info-card">
              <div className="info-icon">
                <FaPhoneAlt />
              </div>

              <div>
                <h3>Phone</h3>
                <p>+91 93422 01049</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <FaEnvelope />
              </div>

              <div>
                <h3>Email</h3>
                <p>lavanyavasanth60@gmail.com</p>
              </div>
            </div>

            <div className="info-card">
              <div className="info-icon">
                <FaMapMarkerAlt />
              </div>

              <div>
                <h3>Location</h3>
                <p>Tamil Nadu, India</p>
              </div>
            </div>

          </div>

          {/* SOCIAL LINKS */}

          <div className="social-section">

            <h4>Connect With Me</h4>

            <div className="social-links">

              <a
                href="https://github.com/lavanya-vasanth"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>

              <a
                href="https://www.linkedin.com/in/lavanya-v-33760a293/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://leetcode.com/u/Lavanya-15/"
                target="_blank"
                rel="noreferrer"
                aria-label="LeetCode"
              >
                <SiLeetcode />
              </a>

            </div>

          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="contact-right">

          <form className="contact-form">

            <div className="input-row">

              <div className="input-group">
                <label>Name</label>

                <input
                  type="text"
                  placeholder="Enter your name"
                />
              </div>

              <div className="input-group">
                <label>Email</label>

                <input
                  type="email"
                  placeholder="Enter your email"
                />
              </div>

            </div>

            <div className="input-group">
              <label>Phone</label>

              <input
                type="text"
                placeholder="Enter your phone number"
              />
            </div>

            <div className="input-group">
              <label>Message</label>

              <textarea
                rows="6"
                placeholder="Write your message..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="submit-btn"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>
    </section>
  );
}

export default Contact;