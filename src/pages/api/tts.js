// Use gTTS (Google Text-to-Speech)
async function useGTTS(text) {
  try {
    const gtts = require('gtts');
    
    return new Promise((resolve, reject) => {
      const tts = new gtts(text, 'ta');
      const chunks = [];
      
      const stream = tts.stream();
      
      stream.on('data', (chunk) => {
        chunks.push(chunk);
      });
      
      stream.on('end', () => {
        const buffer = Buffer.concat(chunks);
        console.log('gTTS audio buffer size:', buffer.length);
        resolve(buffer);
      });
      
      stream.on('error', (error) => {
        console.error('gTTS error:', error);
        reject(error);
      });
    });
  } catch (error) {
    console.error('gTTS failed:', error.message);
    return null;
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { text } = req.body || {};

  if (!text || typeof text !== 'string' || text.trim().length === 0) {
    return res.status(400).json({ error: 'Missing required field: text' });
  }

  try {
    // Use gTTS for Tamil text
    let audioBuffer = await useGTTS(text);
    
    if (!audioBuffer) {
      throw new Error('gTTS failed to generate audio');
    }

    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Content-Length', audioBuffer.length);
    return res.status(200).send(audioBuffer);
  } catch (error) {
    console.error('TTS error:', error);
    return res.status(500).json({ error: 'Failed to synthesize speech: ' + error.message });
  }
}