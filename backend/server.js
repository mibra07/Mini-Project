// require('dotenv').config();
// const app = require('./app');

// app.listen(process.env.MONGO_URI, () => {
//   console.log(`Server running on port ${process.env.MONGO_URI}`);
// });

// Server Bootstrap
require('dotenv').config();
const app = require('./app');
const connectDB = require('./src/config/db');

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  console.log('Starting Server... ');
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server Running on http://localhost:${PORT}`);
  });
};

startServer();
