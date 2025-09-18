import streamlit as st
import gtts
import io
from googletrans import Translator
from deep_translator import GoogleTranslator, MicrosoftTranslator, MyMemoryTranslator
import translators as ts
import base64

# Page config
st.set_page_config(
    page_title="தமிழ் கவிதை TTS",
    page_icon="🎵",
    layout="wide"
)

# Custom CSS
st.markdown("""
<style>
    .main-header {
        text-align: center;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        padding: 2rem;
        border-radius: 15px;
        margin-bottom: 2rem;
        color: white;
    }
    .translation-box {
        background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
        padding: 1.5rem;
        border-radius: 10px;
        margin: 1rem 0;
        color: white;
    }
    .sample-button {
        background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
        border: none;
        padding: 1rem;
        border-radius: 10px;
        color: white;
        margin: 0.5rem;
        cursor: pointer;
    }
</style>
""", unsafe_allow_html=True)

# Header
st.markdown("""
<div class="main-header">
    <h1>🎵 தமிழ் கவிதை TTS ✨</h1>
    <p>Transform Tamil poetry into beautiful speech with AI magic</p>
</div>
""", unsafe_allow_html=True)

# Main content
col1, col2 = st.columns([2, 1])

with col1:
    st.markdown("### ✍️ Enter Your Tamil Poetry:")
    
    # Text input
    text = st.text_area(
        "",
        value="யாதும் ஊரே யாவரும் கேளிர்\nதீதும் நன்றும் பிறர்தர வாரா",
        height=200,
        placeholder="உங்கள் அழகான தமிழ் கவிதையை இங்கே எழுதுங்கள் 🌸"
    )
    
    st.info(f"📝 {len(text)} characters • 🎯 Tamil text supported")

with col2:
    st.markdown("### 🌺 Sample Tamil Poetry:")
    
    if st.button("🌸 யாதும் ஊரே யாவரும் கேளிர்\n📚 - புறநானூறு", key="sample1"):
        st.session_state.sample_text = "யாதும் ஊரே யாவரும் கேளிர்\nதீதும் நன்றும் பிறர்தர வாரா"
        st.rerun()
    
    if st.button("🌟 அறம் செய விரும்பு\n📖 - திருக்குறள்", key="sample2"):
        st.session_state.sample_text = "அறம் செய விரும்பு\nஅறம் செய விரும்பு\nமறம் செய விரும்பு"
        st.rerun()

# Handle sample text selection
if 'sample_text' in st.session_state:
    text = st.session_state.sample_text
    del st.session_state.sample_text

# Translation section
st.markdown("---")
col3, col4 = st.columns([1, 1])

with col3:
    if st.button("🔄 Translate to Modern Tamil", disabled=not text.strip()):
        if text.strip():
            with st.spinner("Translating..."):
                try:
                    with st.spinner("Translating with Bing Translator..."):
                        # Primary: Bing Translator (best for Tamil)
                        try:
                            english_text = ts.translate_text(text, translator='bing', from_language='ta', to_language='en')
                            modern_tamil = ts.translate_text(english_text, translator='bing', from_language='en', to_language='ta')
                            
                            st.session_state.translation = {
                                'english': english_text,
                                'modern': modern_tamil,
                                'service': 'bing'
                            }
                            st.success("Translation completed with Bing Translator!")
                            
                        except Exception as bing_error:
                            st.warning("Bing failed, trying Google Translate...")
                            
                            # Fallback: Google Translate
                            try:
                                english_text = GoogleTranslator(source='ta', target='en').translate(text)
                                modern_tamil = GoogleTranslator(source='en', target='ta').translate(english_text)
                                
                                st.session_state.translation = {
                                    'english': english_text,
                                    'modern': modern_tamil,
                                    'service': 'google'
                                }
                                st.success("Translation completed with Google Translate!")
                                
                            except Exception as google_error:
                                st.error(f"Both Bing and Google translation failed.")
                                st.info("Please check your internet connection and try again.")
                        
                except Exception as e:
                    st.error(f"Translation error: {str(e)}")

with col4:
    # TTS Generation for Original Text
    if st.button("🎤 Generate Speech (Original)", disabled=not text.strip()):
        if text.strip():
            with st.spinner("Generating speech for original text..."):
                try:
                    tts = gtts.gTTS(text=text, lang='ta')
                    audio_buffer = io.BytesIO()
                    tts.write_to_fp(audio_buffer)
                    audio_buffer.seek(0)
                    
                    st.audio(audio_buffer.getvalue(), format='audio/mp3')
                    
                    b64 = base64.b64encode(audio_buffer.getvalue()).decode()
                    href = f'<a href="data:audio/mp3;base64,{b64}" download="original-tamil.mp3">📥 Download Original</a>'
                    st.markdown(href, unsafe_allow_html=True)
                    
                except Exception as e:
                    st.error(f"TTS generation failed: {str(e)}")

# Display translation results
if 'translation' in st.session_state:
    st.markdown("---")
    st.markdown("### 🔄 Translation Result with Separate Speech:")
    
    col5, col6 = st.columns(2)
    
    with col5:
        service = st.session_state.translation.get('service', 'unknown')
        st.markdown(f"**🇬🇧 English (via {service.title()}):**")
        st.info(st.session_state.translation['english'])
        
        # TTS for English
        if st.button("🎤 Generate Speech (English)", key="english_tts"):
            with st.spinner("Generating speech for English..."):
                try:
                    tts = gtts.gTTS(text=st.session_state.translation['english'], lang='en')
                    audio_buffer = io.BytesIO()
                    tts.write_to_fp(audio_buffer)
                    audio_buffer.seek(0)
                    
                    st.audio(audio_buffer.getvalue(), format='audio/mp3')
                    
                    b64 = base64.b64encode(audio_buffer.getvalue()).decode()
                    href = f'<a href="data:audio/mp3;base64,{b64}" download="english-meaning.mp3">📥 Download English</a>'
                    st.markdown(href, unsafe_allow_html=True)
                    
                except Exception as e:
                    st.error(f"English TTS generation failed: {str(e)}")
    
    with col6:
        st.markdown("**🌱 Modern Tamil:**")
        st.success(st.session_state.translation['modern'])
        
        # TTS for Modern Tamil
        if st.button("🎤 Generate Speech (Modern)", key="modern_tts"):
            with st.spinner("Generating speech for modern Tamil..."):
                try:
                    tts = gtts.gTTS(text=st.session_state.translation['modern'], lang='ta')
                    audio_buffer = io.BytesIO()
                    tts.write_to_fp(audio_buffer)
                    audio_buffer.seek(0)
                    
                    st.audio(audio_buffer.getvalue(), format='audio/mp3')
                    
                    b64 = base64.b64encode(audio_buffer.getvalue()).decode()
                    href = f'<a href="data:audio/mp3;base64,{b64}" download="modern-tamil.mp3">📥 Download Modern</a>'
                    st.markdown(href, unsafe_allow_html=True)
                    
                except Exception as e:
                    st.error(f"Modern TTS generation failed: {str(e)}")

# Footer
st.markdown("---")
st.markdown("""
<div style="text-align: center; padding: 2rem; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 10px; color: white;">
    <p>🎤 High-quality Tamil speech • 🌟 Classical & Modern Tamil supported • 🔄 Auto-translation</p>
</div>
""", unsafe_allow_html=True)