const express = require('express');
const mongoose = require('mongoose');
const auth = require('../middleware/auth');
const Bookmark = require('../models/Bookmark');
const Chat = require('../models/Chat');
const User = require('../models/User');

const router = express.Router();

router.post('/', auth, async (req, res) => {
  try {
    const { chatId, content } = req.body;
    if (!chatId || !content) {
      return res.status(400).json({ error: 'Chat ID and content are required' });
    }

    if (typeof chatId !== 'string' || !mongoose.Types.ObjectId.isValid(chatId)) {
      return res.status(400).json({ error: 'Invalid chat ID format' });
    }

    if (typeof content !== 'string') {
      return res.status(400).json({ error: 'Content must be a string' });
    }

    const chat = await Chat.findOne({ _id: chatId, user: req.user.id });
    if (!chat) {
      return res.status(404).json({ error: 'Chat not found' });
    }

    const bookmark = await Bookmark.create({
      user: req.user.id,
      chat: chatId,
      content,
    });

    await User.findByIdAndUpdate(req.user.id, { $inc: { bookmarks: 1 } });

    res.status(201).json(bookmark);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Could not save bookmark' });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({ user: req.user.id }).populate('chat', 'title');
    res.json(bookmarks);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to load bookmarks' });
  }
});

module.exports = router;
