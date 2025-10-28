const express = require('express');
const router = express.Router();
const User = require('../model/user');

// Simple health check to verify router is mounted
router.get('/health', (req, res) => {
  res.json({ ok: true });
});

// Minimal demo login: if a user with the given email exists, return a token
router.post('/login', async (req, res) => {
  try {
    console.log('POST /auth/login body:', req.body);
    const { email, name } = req.body || {};

    let user = null;
    if (email) {
      user = await User.findOne({ email });
    } else if (name) {
      user = await User.findOne({ name });
    }

    if (!user) {
      // If no existing user was found:
      if (!email) {
        // Cannot create without email due to schema; guide user to Create Account
        return res.status(400).json({ message: 'Email is required to create a new account. Please use Create Account.' });
      }
      // Create a new user since email was provided
      const cleanName = (typeof name === 'string' && name.trim() && !name.includes('@')) ? name.trim() : 'User';
      user = await User.create({ name: cleanName, email });
    } else if (typeof name === 'string' && name.trim() && !name.includes('@')) {
      // Optionally update name if existing user's name is missing, email-like, or equals the email prefix
      const currentName = (user.name || '').toString();
      const emailPrefix = (user.email || '').toString().split('@')[0];
      const needsUpdate = !currentName || currentName.includes('@') || (emailPrefix && currentName === emailPrefix);
      if (needsUpdate) {
        user.name = name.trim();
        await user.save();
      }
    }

    // Return a simple token string for demo purposes
    const tokenBasis = user.email || email || name || 'user';
    const token = Buffer.from(`${tokenBasis}:${Date.now()}`).toString('base64');
    return res.json({ token, user });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

module.exports = router;
