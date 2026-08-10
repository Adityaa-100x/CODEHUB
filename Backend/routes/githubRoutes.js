const express = require('express');
const router = express.Router();
const axios = require('axios');

const languageColors = {
  JavaScript: '#f7df1e',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  Java: '#b07219',
  HTML: '#e34c26',
  CSS: '#563d7c',
  'C++': '#f34b7d',
  C: '#555555',
  Go: '#00ADD8',
  Rust: '#dea584',
  PHP: '#4F5D95',
  Ruby: '#701516',
  Shell: '#89e051',
  Vue: '#41b883',
  Swift: '#F05138',
};

// @desc    Fetch ALL GitHub repositories for a given GitHub username
// @route   GET /api/github/repos/:username
router.get('/repos/:username', async (req, res) => {
  try {
    const { username } = req.params;
    const cleanUsername = username.replace('@', '').split('@')[0].trim();

    if (!cleanUsername) {
      return res.json([]);
    }

    // Attempt 1: Fetch user repositories directly
    try {
      const response = await axios.get(
        `https://api.github.com/users/${cleanUsername}/repos?sort=updated&per_page=100`,
        {
          headers: {
            'User-Agent': 'CodeHub-Platform',
            Accept: 'application/vnd.github.v3+json',
          },
        }
      );

      if (Array.isArray(response.data) && response.data.length > 0) {
        const repos = response.data.map((repo) => ({
          id: repo.id,
          title: repo.name,
          desc: repo.description || 'Public GitHub repository.',
          stars: repo.stargazers_count,
          forks: repo.forks_count,
          language: repo.language || 'Code',
          color: languageColors[repo.language] || '#6e7681',
          url: repo.html_url,
          updatedAt: repo.updated_at,
        }));
        return res.json(repos);
      }
    } catch (directErr) {
      console.warn(`Direct GitHub user API notice for ${cleanUsername}:`, directErr.message);
    }

    // Attempt 2: Search GitHub API for user repositories
    try {
      const searchRes = await axios.get(
        `https://api.github.com/search/repositories?q=user:${cleanUsername}&sort=updated&per_page=100`,
        {
          headers: {
            'User-Agent': 'CodeHub-Platform',
            Accept: 'application/vnd.github.v3+json',
          },
        }
      );

      if (searchRes.data && Array.isArray(searchRes.data.items) && searchRes.data.items.length > 0) {
        const repos = searchRes.data.items.map((repo) => ({
          id: repo.id,
          title: repo.name,
          desc: repo.description || 'Public GitHub repository.',
          stars: repo.stargazers_count,
          forks: repo.forks_count,
          language: repo.language || 'Code',
          color: languageColors[repo.language] || '#6e7681',
          url: repo.html_url,
          updatedAt: repo.updated_at,
        }));
        return res.json(repos);
      }
    } catch (searchErr) {
      console.warn(`GitHub search API notice for ${cleanUsername}:`, searchErr.message);
    }

    return res.json([]);
  } catch (error) {
    console.error('GitHub Repos API Error:', error);
    res.json([]);
  }
});

module.exports = router;
