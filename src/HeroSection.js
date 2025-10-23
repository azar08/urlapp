import React, { useState } from 'react';

function HeroSection() {
  const [url, setUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setShortUrl('');
    if (!url) {
      setError('Please enter a URL');
      return;
    }
    try {
      const res = await fetch('http://localhost:5000/api/shorten', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ originalUrl: url }),
      });
      const data = await res.json();
      if (data.shortUrl) {
        setShortUrl(data.shortUrl);
      } else {
        setError(data.error || 'Error shortening URL');
      }
    } catch {
      setError('Server error');
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-content">
          <h1>Shorten. Share. Track.</h1>
          <p className="subtitle">Simplify your links like never before.</p>
          <div className="url-counter">
            <span className="counter-number" id="url-count">0</span>
            <span className="counter-text">URLs Shortened</span>
          </div>
          <div className="form-container">
            <form id="shorten-form" autoComplete="off" onSubmit={handleSubmit}>
              <div className="input-group">
                <input
                  type="url"
                  id="long-url"
                  placeholder="Enter your long URL..."
                  value={url}
                  onChange={e => setUrl(e.target.value)}
                  required
                />
                <button type="submit" id="shorten-btn">
                  <span className="btn-text">Shorten</span>
                  <span className="btn-loading hidden">Shortening...</span>
                </button>
              </div>
            </form>
          </div>
          {shortUrl && (
            <div className="result-container">
              <div className="result-header">
                <img src="https://img.icons8.com/fluency/32/checkmark.png" alt="Success" className="success-icon" />
                <p className="success">Your short URL is ready!</p>
              </div>
              <div className="short-url-box">
                <input type="text" id="short-url" value={shortUrl} readOnly />
                <button id="copy-btn">
                  <span className="copy-text">Copy</span>
                  <span className="copied-text hidden">Copied!</span>
                </button>
              </div>
              <div className="original-url">
                <strong>Original URL:</strong>
                <span id="original-url-display"></span>
              </div>
            </div>
          )}
          {error && (
            <div className="error-container">
              <div className="error-header">
                <img src="https://img.icons8.com/fluency/32/error.png" alt="Error" />
                <p className="error-message">{error}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;