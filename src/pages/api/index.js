import Head from 'next/head'
import { useState } from 'react'
import Header from '../components/common/Header'
import Footer from '../components/common/Footer'
import PoetryInput from '../components/poetry/PoetryInput'
import TTSPlayer from '../components/tts/TTSPlayer'
import PoetryDetails from '../components/poetry/PoetryDetails'
import PoetrySuggestions from '../components/poetry/PoetrySuggestions'

export default function Home() {
  const [selectedStanza, setSelectedStanza] = useState(null)
  const [inputText, setInputText] = useState('')

  return (
    <>
      <Head>
        <title>தமிழ் இலக்கிய ஓசை - Tamil Poetry TTS</title>
        <meta name="description" content="Classical Tamil Poetry Text-to-Speech Application" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Tamil:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
        <Header />
        
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-red-800 mb-2 font-tamil-display">
                தமிழ் இலக்கிய ஓசை
              </h1>
              <p className="text-lg text-red-600">
                Classical Tamil Poetry Text-to-Speech
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <PoetryInput 
                  value={inputText}
                  onChange={setInputText}
                  onStanzaSelect={setSelectedStanza}
                />
                
                <TTSPlayer 
                  text={inputText}
                  stanza={selectedStanza}
                />
              </div>

              <div className="space-y-6">
                {selectedStanza ? (
                  <PoetryDetails stanza={selectedStanza} />
                ) : (
                  <PoetrySuggestions onSelect={setSelectedStanza} />
                )}
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  )
}