import React from 'react';

function FeaturesSection() {
  return (
    <section id="features" className="features-section">
      <div className="container">
        <div className="section-header">
          <h2>Why Choose ShortLink?</h2>
          <p>Discover the benefits of our URL shortening service</p>
        </div>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">
              <img src="https://img.icons8.com/fluency/48/lightning-bolt.png" alt="Fast" />
            </div>
            <h3>Lightning Fast</h3>
            <p>Generate short links instantly with our optimized algorithm</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <img src="https://img.icons8.com/fluency/48/security-checked.png" alt="Secure" />
            </div>
            <h3>Secure & Private</h3>
            <p>Your data stays on your device with local storage</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">
              <img src="https://img.icons8.com/fluency/48/share.png" alt="Share" />
            </div>
            <h3>Easy Sharing</h3>
            <p>One-click copy and share your shortened links</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturesSection;