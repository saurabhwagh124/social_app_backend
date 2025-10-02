const express = require('express');
const router = express.Router();
const instagramService = require('../services/instagramService');

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await instagramService.login(req.ig, username || config.igUsername, password || config.igPassword);
    res.json({ message: 'Logged in', user });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/posts', async (req, res) => {
  try {
    const posts = await instagramService.getUserPosts(req.ig);
    res.json(posts);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/like', async (req, res) => {
  try {
    const result = await instagramService.likeRandomPost(req.ig);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;