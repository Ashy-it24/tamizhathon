export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { text } = req.body;
  if (!text) {
    return res.status(400).json({ error: 'Text is required' });
  }

  try {
    // Step 1: Tamil to English
    const toEnglishResponse = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=ta|en`);
    const englishData = await toEnglishResponse.json();
    const englishText = englishData.responseData.translatedText;

    // Step 2: English to Modern Tamil
    const toTamilResponse = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(englishText)}&langpair=en|ta`);
    const tamilData = await toTamilResponse.json();
    const modernTamil = tamilData.responseData.translatedText;

    res.status(200).json({
      original: text,
      english: englishText,
      modern: modernTamil
    });
  } catch (error) {
    console.error('Translation error:', error);
    res.status(500).json({ error: 'Translation failed' });
  }
}