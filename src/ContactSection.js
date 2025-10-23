import React from 'react';

function ContactSection() {
  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-header">
          <h2>Get In Touch</h2>
          <p>Have questions or suggestions? We'd love to hear from you</p>
        </div>
        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-item">
              <img src="https://img.icons8.com/fluency/32/github.png" alt="GitHub" />
              <a href="https://github.com/sabari-official">GitHub Profile</a>
            </div>
            <div className="contact-item">
              <img src="https://img.icons8.com/fluency/32/email.png" alt="Email" />
              <span>sabarivasa123@gmail.com</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;