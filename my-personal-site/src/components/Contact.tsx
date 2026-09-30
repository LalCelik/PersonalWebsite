// src/components/Contact.tsx
import "../styles/Contact.css";
import { GithubIcon, LinkedInIcon, MailIcon, PhoneIcon } from "./SocialIcons.js";

export function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <div className="contact-header">
          <h2>Contact</h2>
          <div className="contact-header-underline" />
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-info-list">
              <a href="mailto:lalcelikbilek7@gmail.com" className="contact-info-item">
                <div className="contact-info-icon"><MailIcon size={18} /></div>
                <div>
                  <p className="contact-info-label">Email</p>
                  <p className="contact-info-value">lalcelikbilek7@gmail.com</p>
                </div>
              </a>

              <div className="contact-info-item contact-info-item-static">
                <div className="contact-info-icon"><PhoneIcon size={18} /></div>
                <div>
                  <p className="contact-info-label">Phone</p>
                  <p className="contact-info-value">(413) 379-4981</p>
                </div>
              </div>

              <a href="https://github.com/LalCelik" target="_blank" rel="noopener noreferrer" className="contact-info-item">
                <div className="contact-info-icon"><GithubIcon size={18} /></div>
                <div>
                  <p className="contact-info-label">GitHub</p>
                  <p className="contact-info-value">github.com/LalCelik</p>
                </div>
              </a>

              <a href="https://www.linkedin.com/in/zeynep-lal-celikbilek/" target="_blank" rel="noopener noreferrer" className="contact-info-item">
                <div className="contact-info-icon"><LinkedInIcon size={18} /></div>
                <div>
                  <p className="contact-info-label">LinkedIn</p>
                  <p className="contact-info-value">linkedin.com/in/zeynep-lal-celikbilek</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
