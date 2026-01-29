// controllers/auth.controller.js
// const User = require('../models/User');
// const jwt = require('jsonwebtoken');

// exports.login = async (req, res) => {
//   const user = await User.find(req.body);
//   if (!user) return res.status(401).json({ message: 'Invalid login' });
//   const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
//   res.json({ token });
// };

const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find single user
    const user = await User.findOne({ email, password });

    if (!user) return res.status(401).json({ message: 'Invalid login' });

    // Generate token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: '1h',
    });

    res.json({ token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.signup = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Optional: check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: 'User already exists' });

    const user = await User.create({ email, password });
    res.json({ message: 'User created', user });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
