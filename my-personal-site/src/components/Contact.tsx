// src/components/Contact.tsx
import "../styles/Contact.css";

export function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <div className="contact-header">
          <h2>Get In Touch</h2>
          <div className="contact-header-underline" />
          <p>
            Have a project in mind? Let&apos;s work together to create
            something amazing.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <h3>Contact Information</h3>
            <div className="contact-info-list">
              <a href="mailto:your.email@example.com" className="contact-info-item">
                <div className="contact-info-icon-fallback">✉️</div>
                <div>
                  <p className="contact-info-label">Email</p>
                  <p className="contact-info-value">your.email@example.com</p>
                </div>
              </a>

              <a href="tel:+15551234567" className="contact-info-item">
                <div className="contact-info-icon-fallback">📞</div>
                <div>
                  <p className="contact-info-label">Phone</p>
                  <p className="contact-info-value">+1 (555) 123-4567</p>
                </div>
              </a>

              <div className="contact-info-item">
                <div className="contact-info-icon-fallback">📍</div>
                <div>
                  <p className="contact-info-label">Location</p>
                  <p className="contact-info-value">San Francisco, CA</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <h3>Send a Message</h3>
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-field">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" placeholder="Your name" />
              </div>

              <div className="form-field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" placeholder="your.email@example.com" />
              </div>

              <div className="form-field">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" rows={5} placeholder="Your message..." />
              </div>

              <button type="submit" className="contact-submit">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
