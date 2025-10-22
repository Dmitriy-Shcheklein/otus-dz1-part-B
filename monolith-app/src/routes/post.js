const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { authenticateToken } = require('../middleware/auth');
const { validatePostCreate, validatePostUpdate, validatePostId } = require('../middleware/validation');

const router = express.Router();

// In-memory posts storage
const posts = [];

// POST /post/create
router.post('/create', authenticateToken, validatePostCreate, async (req, res, next) => {
  try {
    const { text } = req.body;
    const postId = uuidv4();

    posts.push({
      id: postId,
      text,
      author_user_id: req.user.userId,
      created_at: new Date().toISOString()
    });

    // According to OpenAPI spec, response is PostId (string)
    res.status(200).json(postId);
  } catch (error) {
    next(error);
  }
});

// PUT /post/delete/{id}
router.put('/delete/:id', authenticateToken, validatePostId, async (req, res, next) => {
  try {
    const { id } = req.params;
    const idx = posts.findIndex(p => p.id === id);
    if (idx === -1) {
      return res.status(400).json({ message: 'Post not found' });
    }
    if (posts[idx].author_user_id !== req.user.userId) {
      return res.status(401).json({ message: 'Unauthorized' });
    }
    posts.splice(idx, 1);
    return res.status(200).end();
  } catch (error) {
    next(error);
  }
});

// GET /post/get/{id}
router.get('/get/:id', validatePostId, async (req, res, next) => {
  try {
    const { id } = req.params;
    const post = posts.find(p => p.id === id);
    if (!post) {
      return res.status(400).json({ message: 'Post not found' });
    }
    return res.status(200).json({
      id: post.id,
      text: post.text,
      author_user_id: post.author_user_id
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
 
// PUT /post/update
router.put('/update', authenticateToken, validatePostUpdate, async (req, res, next) => {
  try {
    const { id, text } = req.body;
    const idx = posts.findIndex(p => p.id === id);
    if (idx === -1) {
      return res.status(400).json({ message: 'Post not found' });
    }
    if (posts[idx].author_user_id !== req.user.userId) {
      return res.status(401).json({ message: 'Unauthorized' });
    }
    posts[idx].text = text;
    posts[idx].updated_at = new Date().toISOString();
    return res.status(200).end();
  } catch (error) {
    next(error);
  }
});
