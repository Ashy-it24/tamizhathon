import { useState, useEffect, useRef } from 'react';
import { Volume2, Download, Sparkles, Music, Heart, Play, Pause, Loader, Languages } from 'lucide-react';

// TTS Player Component (inline)
function TTSPlayerButton({ textToSpeak, disabled, className }: { textToSpeak: string; disabled?: boolean; className?: string }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handlePlay = async () => {
    if (!textToSpeak.trim()) return;

    if (isPlaying) {
      if (audioRef.current) {
        audioRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('http://localhost:8000/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: textToSpeak })
      });

      if (!response.ok) throw new Error('TTS request failed');

      const audioBlob = await response.blob();
      const audioUrl = URL.createObjectURL(audioBlob);
      
      if (audioRef.current) {
        audioRef.current.src = audioUrl;
        audioRef.current.onended = () => {
          setIsPlaying(false);
          URL.revokeObjectURL(audioUrl);
        };
        await audioRef.current.play();
        setIsPlaying(true);
      }
    } catch (error) {
      console.error('TTS Error:', error);
      alert('Failed to generate speech.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={handlePlay}
        disabled={disabled || isLoading}
        className={`${className} flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed`}
      >
        {isLoading ? (
          <Loader className="w-6 h-6 animate-spin" />
        ) : isPlaying ? (
          <Pause className="w-6 h-6" />
        ) : (
          <Play className="w-6 h-6" />
        )}
        <span className="text-sm sm:text-base lg:text-lg font-semibold">
          {isLoading ? 'Generating...' : isPlaying ? 'Pause' : 'Play Audio'}
        </span>
      </button>
      <audio ref={audioRef} className="hidden" />
    </>
  );
}

export default function HomePage() {
  const [text, setText] = useState('யாதும் ஊரே யாவரும் கேளிர்\nதீதும் நன்றும் பிறர்தர வாரா');
  const [isAnimating, setIsAnimating] = useState(false);
  const [translation, setTranslation] = useState(null);
  const [isTranslating, setIsTranslating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 2000);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const translateText = async () => {
    if (!text.trim()) return;
    
    setIsTranslating(true);
    try {
      const response = await fetch('http://localhost:8000/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: text })
      });
      
      if (response.ok) {
        const result = await response.json();
        setTranslation(result);
      }
    } catch (error) {
      console.error('Translation error:', error);
    } finally {
      setIsTranslating(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      translateText();
    }
  };

  const downloadAudio = async () => {
    if (!text.trim()) return;
    
    try {
      const response = await fetch('http://localhost:8000/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: text })
      });

      if (!response.ok) throw new Error('TTS request failed');

      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'tamil-poetry.mp3';
      a.click();
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Download error:', error);
      alert('Failed to download audio. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-20 h-20 bg-yellow-300 rounded-full opacity-20 animate-bounce"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-blue-300 rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-green-300 rounded-full opacity-25 animate-spin"></div>
        <div className="absolute bottom-40 right-10 w-12 h-12 bg-pink-300 rounded-full opacity-40 animate-bounce"></div>
      </div>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="max-w-4xl w-full mx-auto">
          {/* Animated Header */}
          <div className="text-center mb-8 transform transition-all duration-1000">
            <div className={`flex items-center justify-center gap-4 mb-6 ${isAnimating ? 'scale-110' : 'scale-100'} transition-transform duration-500`}>
              <div className="relative">
                <Volume2 className="w-16 h-16 text-white drop-shadow-lg animate-pulse" />
                <Sparkles className="w-6 h-6 text-yellow-300 absolute -top-2 -right-2 animate-spin" />
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold text-white drop-shadow-2xl font-tamil animate-gradient bg-gradient-to-r from-yellow-200 via-pink-200 to-purple-200 bg-clip-text text-transparent">
                தமிழ் கவிதை TTS
              </h1>
              <Music className="w-12 h-12 text-yellow-300 animate-bounce" />
            </div>
            <p className="text-xl lg:text-2xl text-white/90 max-w-3xl mx-auto px-4 drop-shadow-lg font-medium">
              🎵 Transform Tamil poetry into beautiful speech with AI magic ✨
            </p>
          </div>

          {/* Main Interface Card */}
          <div className="bg-white/95 backdrop-blur-lg rounded-3xl shadow-2xl border-4 border-white/50 overflow-hidden transform hover:scale-105 transition-all duration-300">
            {/* Colorful Header Bar */}
            <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 p-4">
              <div className="flex items-center justify-center gap-2">
                <Heart className="w-6 h-6 text-white animate-pulse" />
                <span className="text-white font-bold text-lg">Tamil Poetry to Speech Converter</span>
                <Heart className="w-6 h-6 text-white animate-pulse" />
              </div>
            </div>

            {/* Text Input Section */}
            <div className="p-8">
              <label className="block text-2xl font-bold text-gray-800 mb-6 text-center">
                ✍️ Enter Your Tamil Poetry:
              </label>
              <div className="relative">
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onKeyDown={handleKeyPress}
                  className="w-full h-64 p-6 text-xl border-4 border-purple-200 rounded-2xl focus:border-pink-400 focus:ring-8 focus:ring-pink-200 transition-all duration-300 font-tamil resize-none bg-gradient-to-br from-purple-50 to-pink-50 shadow-inner"
                  placeholder="உங்கள் அழகான தமிழ் கவிதையை இங்கே எழுதுங்கள் 🌸 (Ctrl+Enter to translate)"
                  lang="ta"
                />
                <div className="absolute top-4 right-4">
                  <Sparkles className="w-6 h-6 text-purple-400 animate-spin" />
                </div>
              </div>
              <div className="flex justify-between items-center mt-4 text-sm font-semibold">
                <span className="text-purple-600">📝 {text.length} characters</span>
                <button
                  onClick={translateText}
                  disabled={!text.trim() || isTranslating}
                  className="flex items-center gap-2 text-pink-600 hover:text-pink-800 disabled:opacity-50"
                >
                  {isTranslating ? (
                    <Loader className="w-4 h-4 animate-spin" />
                  ) : (
                    <Languages className="w-4 h-4" />
                  )}
                  {isTranslating ? 'Translating...' : 'Translate to Modern Tamil'}
                </button>
              </div>

              {/* Translation Result */}
              {translation && (
                <div className="mt-6 p-6 bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl border-2 border-blue-200">
                  <h4 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <Languages className="w-5 h-5" />
                    🔄 Translation Result:
                  </h4>
                  <div className="space-y-4">
                    <div>
                      <span className="font-semibold text-blue-600">🇯🇵 English:</span>
                      <p className="text-gray-700 mt-1 italic">{translation.english}</p>
                    </div>
                    <div>
                      <span className="font-semibold text-green-600">🌱 Modern Tamil:</span>
                      <p className="text-gray-800 mt-1 font-tamil text-lg">{translation.modern}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Control Section */}
            <div className="bg-gradient-to-r from-purple-100 via-pink-100 to-red-100 px-8 py-6 border-t-4 border-purple-200">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                {/* Main Play Button */}
                <TTSPlayerButton
                  textToSpeak={translation?.modern || text}
                  disabled={!text.trim()}
                  className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 hover:from-purple-600 hover:via-pink-600 hover:to-red-600 text-white px-10 py-5 rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-110 w-full sm:w-auto min-w-[250px] border-4 border-white"
                />
                
                {/* Download Button */}
                <button
                  onClick={downloadAudio}
                  disabled={!text.trim()}
                  className="flex items-center justify-center gap-3 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white px-8 py-5 rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto border-4 border-white"
                >
                  <Download className="w-6 h-6" />
                  <span>📥 Download MP3</span>
                </button>
              </div>
              
              <div className="text-center mt-6">
                <p className="text-lg font-semibold text-gray-700">
                  🎤 High-quality Tamil speech • 🌟 Classical & Modern Tamil supported • 🔄 Auto-translation
                </p>
              </div>
            </div>
          </div>

          {/* Sample Texts */}
          <div className="mt-8 bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-8 border-4 border-white/50">
            <h3 className="text-2xl font-bold text-center text-gray-800 mb-6">🌺 Sample Tamil Poetry:</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <button
                onClick={() => setText('யாதும் ஊரே யாவரும் கேளிர்\nதீதும் நன்றும் பிறர்தர வாரா')}
                className="text-left p-6 bg-gradient-to-br from-orange-200 to-yellow-200 hover:from-orange-300 hover:to-yellow-300 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl border-2 border-orange-300"
              >
                <div className="font-tamil text-xl text-gray-800 mb-2">🌸 யாதும் ஊரே யாவரும் கேளிர்</div>
                <div className="text-sm text-gray-600 font-semibold">📚 - புறநானூறு</div>
              </button>
              <button
                onClick={() => setText('அறம் செய விரும்பு\nஅறம் செய விரும்பு\nமறம் செய விரும்பு')}
                className="text-left p-6 bg-gradient-to-br from-pink-200 to-purple-200 hover:from-pink-300 hover:to-purple-300 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl border-2 border-pink-300"
              >
                <div className="font-tamil text-xl text-gray-800 mb-2">🌟 அறம் செய விரும்பு</div>
                <div className="text-sm text-gray-600 font-semibold">📖 - திருக்குறள்</div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}