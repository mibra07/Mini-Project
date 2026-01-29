// MongoDB Connection
// config/db.js

// const mongoose = require('mongoose');

// module.exports = async () => {
//   await mongoose.connect(process.env.MONGO_URI);
//   console.log('MongoDB connected!');
// };

const mongoose = require('mongoose');
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected...');
  } catch (error) {
    console.log('DB Error', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
