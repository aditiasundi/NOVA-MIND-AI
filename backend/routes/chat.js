const express = require('express');
const mongoose = require('mongoose');
const axios = require('axios');
const auth = require('../middleware/auth');
const { validateChat } = require('../middleware/validation');
const Chat = require('../models/Chat');
const User = require('../models/User');

const router = express.Router();

router.get('/history', auth, async (req, res) => {
  try {
    const chats = await Chat.find({ user: req.user.id })
      .sort({ updatedAt: -1 })
      .lean();
    res.json(chats);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Unable to load chat history' });
  }
});

router.post('/', auth, validateChat, async (req, res) => {
  try {
    const { prompt, mode, chatId } = req.body;

    if (chatId && !mongoose.Types.ObjectId.isValid(chatId)) {
      return res.status(400).json({ error: 'Invalid Chat ID format' });
    }

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const modePrompts = {
      'Study Mode': 'You are a student-friendly tutor helping with foundational concepts and exam preparation.',
      'Coding Assistant': 'You are a coding assistant that helps with code examples, debugging, and best practices.',
      'DSA Helper': 'You explain algorithms, data structures, and complexity clearly with examples.',
      'Resume Reviewer': 'You provide resume improvement feedback and professional suggestions.',
      'Quiz Generator': 'You generate short quizzes and MCQs for learning topics.',
      'Notes Generator': 'You create concise study notes and summary outlines.',
      'Assignment Helper': 'You help with assignment ideas, planning, and explanations.',
      'Viva Preparation': 'You prepare viva questions and answers for computer science subjects.',
    };

    const conversationPrompt = `${modePrompts[mode] || modePrompts['Study Mode']}\n\nStudent prompt: ${prompt}`;
    const aiResponse = await axios.post(`${process.env.AI_SERVICE_URL}/generate`, {
      prompt: conversationPrompt,
      mode,
      userId: req.user.id,
    });

    const answer = aiResponse.data.answer || 'NovaMind AI could not create a response at this time.';
    const title = prompt.trim().slice(0, 40) || 'New Conversation';

    let chat;
    if (chatId) {
      chat = await Chat.findOneAndUpdate(
        { _id: chatId, user: req.user.id },
        {
          $push: { messages: [{ role: 'user', content: prompt }, { role: 'assistant', content: answer }] },
          $set: { updatedAt: Date.now() },
        },
        { new: true }
      );
    } else {
      chat = await Chat.create({
        user: req.user.id,
        title,
        mode,
        messages: [
          { role: 'user', content: prompt },
          { role: 'assistant', content: answer },
        ],
      });
      user.totalChats += 1;
      await user.save();
    }

    res.json({ chat });
  } catch (error) {
    console.error(error.response?.data || error.message || error);
    res.status(500).json({ error: 'Failed to generate AI response' });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid Chat ID format' });
    }
    const chat = await Chat.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!chat) {
      return res.status(404).json({ error: 'Chat not found' });
    }
    res.json({ message: 'Chat deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Could not delete chat' });
  }
});

router.patch('/:id/pin', auth, async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: 'Invalid Chat ID format' });
    }
    const chat = await Chat.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { pinned: req.body.pinned },
      { new: true }
    );
    if (!chat) {
      return res.status(404).json({ error: 'Chat not found' });
    }
    res.json(chat);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Could not update pin state' });
  }
});

module.exports = router;
