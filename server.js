const express = require('express');
const cors = require('cors');
const path = require('path');

const ttsRoutes = require('./routes/tts');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/tts', ttsRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`TTS server running on port ${PORT}`);
});
