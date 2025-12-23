require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('Public'));

const apiRouter = require('./routes/api');
app.use('/api', apiRouter);

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://devtoyin:<Tem2808859>@cluster0.kgtadsk.mongodb.net/?retryWrites=true&w=majority';

// Mongoose no longer requires these options; use the default connection behavior
mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    const port = process.env.PORT || 3000;
    app.listen(port, () => console.log(`Server running on port ${port}`));
  })
  .catch(err => {
    console.error('Failed to connect to MongoDB', err);
    process.exit(1);
  });
