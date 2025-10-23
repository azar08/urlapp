const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const urlRoutes = require('./routes/url');
const authRoutes = require('./routes/auth');
const Url = require('./models/Url');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api', urlRoutes);
app.use('/api', authRoutes);

app.get('/:shortId', async (req, res) => {
  const url = await Url.findOne({ shortId: req.params.shortId });
  if (url) {
    url.clicks += 1;
    await url.save();
    return res.redirect(url.longUrl);
  }
  res.status(404).send('URL not found');
});

mongoose.connect('mongodb://localhost:27017/urlshortener', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => app.listen(5000, () => console.log('Server running on port 5000')));