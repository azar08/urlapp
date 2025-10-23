const Url = require('../models/Url');
const { nanoid } = require('nanoid');

exports.shortenUrl = async (req, res) => {
  const { longUrl } = req.body;
  if (!/^https?:\/\/.+\..+/.test(longUrl)) {
    return res.status(400).json({ error: 'Invalid URL' });
  }
  let url = await Url.findOne({ longUrl });
  if (url) {
    return res.json({ shortUrl: `${req.protocol}://${req.get('host')}/${url.shortId}` });
  }
  const shortId = nanoid(7);
  url = new Url({ longUrl, shortId });
  await url.save();
  res.json({ shortUrl: `${req.protocol}://${req.get('host')}/${shortId}` });
};

exports.getUrls = async (req, res) => {
  const urls = await Url.find().sort({ createdAt: -1 }).limit(10);
  res.json(urls);
};

exports.deleteUrl = async (req, res) => {
  await Url.findByIdAndDelete(req.params.id);
  res.json({ success: true });
};