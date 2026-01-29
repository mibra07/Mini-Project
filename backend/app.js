// const express = require('express');
// const connectDB = require('./src/config/db');

// const app = express();
// connectDB();
// app.use(express.json());

// module.exports = app;

const express = require('express');

const app = express();

app.use(express.json());

app.use('/api/auth', require('./src/routes/auth.routes'));
app.use('/api/products', require('./src/routes/product.routes'));

module.exports = app;
