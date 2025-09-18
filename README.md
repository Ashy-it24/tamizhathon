# 🎵 தமிழ் கவிதை TTS (Tamil Poetry Text-to-Speech)

A colorful, dynamic web application that converts Tamil poetry into beautiful speech with AI-powered translation and text-to-speech capabilities.

## ✨ Features

- 🎤 **Tamil Text-to-Speech** - High-quality speech synthesis using gTTS
- 🔄 **Smart Translation** - Classical Tamil → English → Modern Tamil
- 🎨 **Beautiful UI** - Colorful, responsive Streamlit interface
- 🎵 **Multiple Audio Options** - Separate speech for original, English, and modern Tamil
- 📥 **MP3 Download** - Save generated audio files
- 🌐 **Multiple Translators** - Bing (primary) + Google (fallback) for better accuracy
- 📱 **Responsive Design** - Works on all devices

## 🚀 Quick Start

### Option 1: Streamlit App (Recommended)
```bash
# Install dependencies
pip install -r requirements.txt

# Run the app
streamlit run app.py
```

### Option 2: Next.js Frontend + FastAPI Backend
```bash
# Frontend
npm install
npm run dev

# Backend (separate terminal)
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

## 📋 Requirements

- Python 3.8+
- Internet connection (for translation services)
- Modern web browser

## 🛠️ Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Ashy-it24/tamizhathon.git
   cd tamizhathon
   ```

2. **Install Python dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the application:**
   ```bash
   streamlit run app.py
   ```

4. **Open your browser:**
   - Navigate to `http://localhost:8501`

## 🎯 How to Use

1. **Enter Tamil Text** - Type or paste Tamil poetry in the text area
2. **Translate** - Click "🔄 Translate to Modern Tamil" to get English meaning and modern Tamil
3. **Generate Speech** - Use separate buttons for:
   - 🎤 Original Tamil text
   - 🎤 English meaning
   - 🎤 Modern Tamil version
4. **Download** - Save any audio as MP3 file
5. **Sample Poetry** - Try pre-loaded classical Tamil poems

## 🏗️ Project Structure

```
tamizhathon/
├── app.py                 # Main Streamlit application
├── requirements.txt       # Python dependencies
├── README.md             # This file
├── .gitignore           # Git ignore rules
├── backend/             # FastAPI backend (optional)
│   ├── main.py         # FastAPI server
│   └── requirements.txt # Backend dependencies
└── src/                # Next.js frontend (optional)
    ├── pages/          # React pages
    ├── styles/         # CSS styles
    └── components/     # React components
```

## 🔧 Technologies Used

### Core Technologies
- **Streamlit** - Web application framework
- **gTTS** - Google Text-to-Speech
- **Bing Translator** - Primary translation service
- **Google Translate** - Fallback translation service

### Additional Technologies
- **Next.js** - React framework (alternative frontend)
- **FastAPI** - Python web framework (alternative backend)
- **Tailwind CSS** - Styling framework
- **TypeScript** - Type-safe JavaScript

## 🌟 Key Features Explained

### Translation System
- **Primary**: Bing Translator (better Tamil accuracy)
- **Fallback**: Google Translate (reliability)
- **Process**: Classical Tamil → English → Modern Tamil

### Text-to-Speech
- **Engine**: Google Text-to-Speech (gTTS)
- **Languages**: Tamil (ta) and English (en)
- **Format**: MP3 audio files
- **Quality**: High-quality speech synthesis

### User Interface
- **Framework**: Streamlit with custom CSS
- **Design**: Gradient backgrounds, responsive layout
- **Interactions**: Real-time translation and audio generation
- **Accessibility**: Mobile-friendly, keyboard shortcuts

## 📱 Supported Devices

- 💻 **Desktop** - Windows, macOS, Linux
- 📱 **Mobile** - iOS, Android (via web browser)
- 🖥️ **Tablet** - iPad, Android tablets

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 Sample Tamil Poetry

The app includes sample classical Tamil poetry:

- **யாதும் ஊரே யாவரும் கேளிர்** - புறநானூறு
- **அறம் செய விரும்பு** - திருக்குறள்

## 🐛 Troubleshooting

### Common Issues

1. **Translation not working**
   - Check internet connection
   - Try again (automatic fallback to different service)

2. **Audio not playing**
   - Ensure browser supports audio playback
   - Check volume settings

3. **Installation issues**
   - Update pip: `pip install --upgrade pip`
   - Use virtual environment: `python -m venv venv`

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

Created with ❤️ for preserving and modernizing Tamil literature.

## 🙏 Acknowledgments

- Tamil literature and poetry community
- Google Text-to-Speech service
- Bing and Google translation services
- Streamlit community

---

**🌟 Star this repository if you found it helpful!**

**🔗 Repository**: https://github.com/Ashy-it24/tamizhathon