from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from googletrans import Translator
import gtts
import io

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

translator = Translator()

class TTSRequest(BaseModel):
    text: str

class TranslateRequest(BaseModel):
    text: str

@app.post("/api/tts")
async def text_to_speech(request: TTSRequest):
    try:
        tts = gtts.gTTS(text=request.text, lang='ta')
        audio_buffer = io.BytesIO()
        tts.write_to_fp(audio_buffer)
        audio_buffer.seek(0)
        
        from fastapi.responses import StreamingResponse
        return StreamingResponse(
            io.BytesIO(audio_buffer.getvalue()),
            media_type="audio/mpeg"
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/translate")
async def translate_text(request: TranslateRequest):
    try:
        # Tamil to English
        english_result = translator.translate(request.text, src='ta', dest='en')
        english_text = english_result.text
        
        # English to Tamil (modern)
        tamil_result = translator.translate(english_text, src='en', dest='ta')
        modern_tamil = tamil_result.text
        
        return {
            "original": request.text,
            "english": english_text,
            "modern": modern_tamil
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)