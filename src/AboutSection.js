import React from 'react';

function AboutSection() {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="section-header">
          <h2>About This URL Shortener</h2>
          <p>Learn more about our service and how it works</p>
        </div>
        <div className="about-content">
          <div className="about-text">
            <p>
              This tool converts long, messy URLs into short, shareable links using a local shortener stored in your browser.
              No account required, no data sent to servers - everything stays private and secure on your device.
            </p>
            <ul className="about-features">
              <li>Instant short link generation</li>
              <li>One-click copy feature</li>
              <li>Clean, professional design with animations</li>
              <li>Local storage for privacy</li>
              <li>No registration required</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;