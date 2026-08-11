const express = require('express');
const router = express.Router();
const { EdgeTTS } = require('@andresaya/edge-tts');

router.post('/generate', async (req, res) => {
  try {
    const { text, voice = 'en-US-AriaNeural' } = req.body;

    if (!text || text.trim().length === 0) {
      return res.status(400).json({ error: 'Text is required' });
    }

    if (text.length > 1000) {
      return res.status(400).json({ error: 'Text exceeds 1000 character limit' });
    }

    const tts = new EdgeTTS();
    await tts.synthesize(text, voice);
    const audioBase64 = tts.toBase64();

    res.json({
      success: true,
      audio: audioBase64,
      mimeType: 'audio/mpeg',
    });
  } catch (err) {
    console.error('TTS generation error:', err);
    res.status(500).json({ error: 'Failed to generate speech: ' + err.message });
  }
});

module.exports = router;
