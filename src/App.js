

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import FeaturesSection from './FeaturesSection';
import AboutSection from './AboutSection';
import ContactSection from './ContactSection';
import WhyThisApp from './WhyThisApp';
import RecentsUrl from './RecentsUrl';
import SignupPage from './SignupPage';
import LoginPage from './LoginPage';
import { AnimatePresence, motion } from 'framer-motion';



export default App;

function HomePage({ longUrl, setLongUrl, shortUrl, setShortUrl, urls, setUrls, loading, setLoading, error, setError, copied, setCopied, handleShorten, handleCopy }) {
  const isSignedIn = !!localStorage.getItem('token');
  return (
    <motion.div
      className="homepage"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -40 }}
      style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
    >
      <section className="hero-section" style={{ marginBottom: '2rem' }}>
        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          style={{ fontSize: '3.2rem', fontWeight: 900, background: 'linear-gradient(90deg, #43cea2, #185a9d)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginBottom: '0.5rem' }}
        >
          <span style={{ letterSpacing: '2px' }}>Shorten URLs Professionally</span>
        </motion.h1>
        <motion.p className="hero-subtitle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} style={{ color: '#db1515ff', fontSize: '1.4rem', fontWeight: 500 }}>
          Fast, secure, and beautiful URL shortener for everyone.
        </motion.p>
      </section>
      <motion.div className="shorten-box" initial={{ scale: 0.95 }} animate={{ scale: 1 }} style={{ marginBottom: '2.5rem', justifyContent: 'center', display: 'flex', gap: '1rem' }}>
        <motion.input
          value={longUrl}
          onChange={e => setLongUrl(e.target.value)}
          placeholder="Paste your long URL here"
          className="url-input"
          disabled={loading}
          style={{ flex: 1, maxWidth: 400, padding: '1.1rem', borderRadius: '16px', border: 'none', fontSize: '1.15rem', boxShadow: '0 2px 16px rgba(67,206,162,0.13)', background: 'rgba(255,255,255,0.85)' }}
        />
        <motion.button
          className="shorten-btn"
          whileHover={{ scale: 1.09 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            if (!isSignedIn) {
              alert('Please sign in to shorten URLs!');
              window.location.href = '/login';
              return;
            }
            handleShorten();
          }}
          disabled={loading || !longUrl}
          style={{ background: 'linear-gradient(90deg, #43cea2, #185a9d)', color: '#fff', border: 'none', borderRadius: '16px', padding: '1.1rem 2.2rem', fontSize: '1.15rem', fontWeight: 700, cursor: 'pointer', boxShadow: '0 2px 16px rgba(67,206,162,0.13)' }}
        >
          {loading ? <span className="loader"></span> : 'Shorten'}
        </motion.button>
      </motion.div>
      {error && <motion.div className="error-msg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ color: '#ee0979', fontWeight: 600, marginBottom: '1rem' }}>{error}</motion.div>}
      {shortUrl && (
        <motion.div className="short-url-card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ background: 'rgba(255,255,255,0.95)', borderRadius: '18px', boxShadow: '0 4px 32px rgba(67,206,162,0.13)', padding: '1.5rem 2.5rem', margin: '1.5rem auto', display: 'flex', alignItems: 'center', gap: '1.5rem', justifyContent: 'center', maxWidth: 600 }}>
          <span className="short-url-label" style={{ fontWeight: 700, color: '#185a9d' }}>Short URL:</span>
          <a href={shortUrl} target="_blank" rel="noopener noreferrer" className="short-url-link" style={{ fontWeight: 700, color: '#43cea2', fontSize: '1.1rem' }}>{shortUrl}</a>
          <motion.button
            className={`copy-btn${copied ? ' copied' : ''}`}
            whileHover={{ scale: 1.1 }}
            onClick={handleCopy}
            style={{ background: copied ? '#43cea2' : '#185a9d', color: '#fff', border: 'none', borderRadius: '12px', padding: '0.8rem 1.5rem', fontSize: '1rem', fontWeight: 600, cursor: 'pointer', boxShadow: '0 2px 12px rgba(67,206,162,0.09)' }}
          >
            {copied ? 'Copied!' : 'Copy'}
          </motion.button>
        </motion.div>
      )}
      <section className="recents-section" style={{ marginTop: '2.5rem' }}>
        <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ fontWeight: 800, fontSize: '2rem', color: '#185a9d', marginBottom: '1.2rem' }}>Recent URLs</motion.h2>
        <motion.div className="recents-list" initial="hidden" animate="visible" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.2rem' }}>
          {urls.length === 0 ? (
            <motion.div className="empty-recents" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ color: '#888', fontWeight: 500 }}>No URLs yet.</motion.div>
          ) : (
            urls.map((url, idx) => (
              <motion.div
                className="url-card"
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                style={{ background: 'rgba(255,255,255,0.97)', borderRadius: '14px', boxShadow: '0 2px 16px rgba(67,206,162,0.07)', padding: '1.1rem 1.4rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', transition: 'box-shadow 0.2s, transform 0.2s' }}
              >
                <div className="long-url" style={{ color: '#222', fontWeight: 500 }}>{url.longUrl}</div>
                <a href={url.shortUrl} target="_blank" rel="noopener noreferrer" className="short-url-link" style={{ color: '#185a9d', fontWeight: 700 }}>{url.shortUrl}</a>
              </motion.div>
            ))
          )}
        </motion.div>
      </section>
    </motion.div>
  );
}

function App() {
  const [longUrl, setLongUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    axios.get('http://localhost:5000/api/urls').then(res => setUrls(res.data));
  }, [shortUrl]);

  const handleShorten = async () => {
    setLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('http://localhost:5000/api/shorten', { longUrl }, { headers: { Authorization: `Bearer ${token}` } });
      setShortUrl(res.data.shortUrl);
      setLongUrl('');
    } catch (err) {
      setError(err.response?.data?.error || 'Error');
    }
    setLoading(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 600);
  };

  return (
    <Router>
      <>
        <motion.header className="navbar" initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} style={{ background: 'rgba(255,255,255,0.13)', backdropFilter: 'blur(8px)', boxShadow: '0 2px 16px rgba(67,206,162,0.09)', padding: '1.2rem 0', position: 'sticky', top: 0, zIndex: 10 }}>
          <nav>
            <ul className="nav-menu" style={{ display: 'flex', justifyContent: 'center', gap: '2.5rem', listStyle: 'none', fontWeight: 700, fontSize: '1.1rem' }}>
              <li><Link to="/" style={{ color: '#185a9d', textDecoration: 'none', transition: 'color 0.2s' }}>Home</Link></li>
              <li><Link to="/features" style={{ color: '#185a9d', textDecoration: 'none', transition: 'color 0.2s' }}>Features</Link></li>
              <li><Link to="/about" style={{ color: '#185a9d', textDecoration: 'none', transition: 'color 0.2s' }}>About</Link></li>
              <li><Link to="/why" style={{ color: '#185a9d', textDecoration: 'none', transition: 'color 0.2s' }}>Why</Link></li>
              <li><Link to="/contact" style={{ color: '#185a9d', textDecoration: 'none', transition: 'color 0.2s' }}>Contact</Link></li>
              <li><Link to="/signup" style={{ color: '#185a9d', textDecoration: 'none', transition: 'color 0.2s' }}>Signup</Link></li>
              <li><Link to="/login" style={{ color: '#185a9d', textDecoration: 'none', transition: 'color 0.2s' }}>Login</Link></li>
              <li><Link to="/recents" style={{ color: '#185a9d', textDecoration: 'none', transition: 'color 0.2s' }}>Recents</Link></li>
            </ul>
          </nav>
        </motion.header>
        <main className="main-content" style={{ flex: 1 }}>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={
                <HomePage
                  longUrl={longUrl}
                  setLongUrl={setLongUrl}
                  shortUrl={shortUrl}
                  setShortUrl={setShortUrl}
                  urls={urls}
                  setUrls={setUrls}
                  loading={loading}
                  setLoading={setLoading}
                  error={error}
                  setError={setError}
                  copied={copied}
                  setCopied={setCopied}
                  handleShorten={handleShorten}
                  handleCopy={handleCopy}
                />
              } />
              <Route path="/features" element={<FeaturesSection />} />
              <Route path="/about" element={<AboutSection />} />
              <Route path="/why" element={<WhyThisApp />} />
              <Route path="/contact" element={<ContactSection />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/recents" element={<RecentsUrl />} />
            </Routes>
          </AnimatePresence>
        </main>
        <motion.footer className="footer-section" initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ background: 'rgba(255,255,255,0.13)', backdropFilter: 'blur(8px)', boxShadow: '0 -2px 16px rgba(67,206,162,0.09)', padding: '1.2rem 0', marginTop: '2rem' }}>
          <div className="container">
            <div className="footer-content" style={{ textAlign: 'center', fontWeight: 600, color: '#185a9d' }}>
              <p>Made by <a href="https://github.com/azar-official" style={{ color: '#43cea2', textDecoration: 'none', fontWeight: 700 }}>azar</a> | &copy; 2025 Shortener</p>
            </div>
          </div>
        </motion.footer>
      </>
    </Router>
  );
}
