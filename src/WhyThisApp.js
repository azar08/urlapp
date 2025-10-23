import React from 'react';
import { motion } from 'framer-motion';

function WhyThisApp() {
  return (
    <motion.div initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} exit={{opacity:0, y:-20}} className="container">
      <h2>Why This App?</h2>
      <p>
        Our URL shortener is designed for speed, privacy, and ease of use. No registration required, instant results, and your data stays yours.
      </p>
      <ul>
        <li>Fast and reliable shortening</li>
        <li>Personalized recent URLs for logged-in users</li>
        <li>Modern, animated UI</li>
        <li>Mobile-friendly and secure</li>
      </ul>
    </motion.div>
  );
}
export default WhyThisApp;
