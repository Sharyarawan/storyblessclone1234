const express = require('express');
const axios = require('axios');
const router = express.Router();

const API_KEYS = {
  newsapi: process.env.NEWSAPI_KEY,
  gnews: process.env.GNEWS_KEY,
  mediastack: process.env.MEDIASTACK_KEY,
  currents: process.env.CURRENTS_KEY
};

router.get('/news', async (req, res) => {
  const { category = 'general' } = req.query;
  const results = [];

  // 1. NewsAPI
  try {
    const response = await axios.get(`https://newsapi.org/v2/top-headlines?category=${category}&apiKey=${API_KEYS.newsapi}`);
    const articles = response.data.articles.map(a => ({
      title: a.title,
      description: a.description,
      url: a.url,
      image: a.urlToImage,
      source: 'NewsAPI',
      publishedAt: a.publishedAt
    }));
    results.push(...articles);
  } catch (e) { console.error('NewsAPI error'); }

  // 2. GNews
  try {
    const response = await axios.get(`https://gnews.io/api/v4/top-headlines?category=${category}&token=${API_KEYS.gnews}`);
    const articles = response.data.articles.map(a => ({
      title: a.title,
      description: a.description,
      url: a.url,
      image: a.image,
      source: 'GNews',
      publishedAt: a.publishedAt
    }));
    results.push(...articles);
  } catch (e) { console.error('GNews error'); }

  // 3. Mediastack
  try {
    const response = await axios.get(`http://api.mediastack.com/v1/news?categories=${category}&access_key=${API_KEYS.mediastack}`);
    const articles = response.data.data.map(a => ({
      title: a.title,
      description: a.description,
      url: a.url,
      image: a.image,
      source: 'Mediastack',
      publishedAt: a.published_at
    }));
    results.push(...articles);
  } catch (e) { console.error('Mediastack error'); }

  // 4. CurrentsAPI
  try {
    const response = await axios.get(`https://api.currentsapi.services/v1/latest-news?category=${category}&apiKey=${API_KEYS.currents}`);
    const articles = response.data.news.map(a => ({
      title: a.title,
      description: a.description,
      url: a.url,
      image: a.image,
      source: 'CurrentsAPI',
      publishedAt: a.published
    }));
    results.push(...articles);
  } catch (e) { console.error('CurrentsAPI error'); }

  // Normalize and sort by date
  const sortedNews = results
    .filter(a => a.title && a.url)
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));

  res.json(sortedNews);
});

module.exports = router;
