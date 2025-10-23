import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

function RecentsUrl() {
  const [urls, setUrls] = useState([]);
  useEffect(() => {
    const token = localStorage.getItem('token');
    axios.get('http://localhost:5000/api/urls', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setUrls(res.data));
  }, []);
  return (
    <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-20}} className="container">
      <section className="recents-section">
        <h2>Recent URLs</h2>
        <ul className="url-list">
          {urls.length === 0 ? (
            <motion.li className="empty-recents" initial={{opacity:0, x:-20}} animate={{opacity:1, x:0}}>No URLs yet.</motion.li>
          ) : (
            urls.map((url, idx) => (
              <motion.li className="url-card" key={idx} initial={{opacity:0, x:-20}} animate={{opacity:1, x:0}}>
                <div className="long-url">{url.longUrl}</div>
                <a href={url.shortUrl} target="_blank" rel="noopener noreferrer" className="short-url-link">{url.shortUrl}</a>
              </motion.li>
            ))
          )}
        </ul>
      </section>
    </motion.div>
  );
}
export default RecentsUrl;
