require('dotenv').config({ path: require('path').join(__dirname, '.env') });

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors'); // 1. cors import kar

const app = express();
const PORT = process.env.PORT || 5000;
// available routes
const authRoutes = require('./routes/auth');
const notesRoutes = require('./routes/notes');

app.use(cors()); // 2. routes se pehle cors middleware laga
app.use(express.json());
app.use('/api/auth', authRoutes);
console.log('Auth routes mounted');
app.use('/api/notes', notesRoutes);

app.get('/', (req, res) => {
  res.send('iNotepad backend is running!');
});

mongoose.connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('MongoDB connected!');

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
  });

