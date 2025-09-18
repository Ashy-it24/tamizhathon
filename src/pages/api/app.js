import '../styles/globals.css'
import { TTSProvider } from '../contexts/TTSContext'
import { PoetryProvider } from '../contexts/PoetryContext'
import { QueryClient, QueryClientProvider } from 'react-query'
import { useState } from 'react'

function MyApp({ Component, pageProps }) {
  const [queryClient] = useState(() => new QueryClient())

  return (
    <QueryClientProvider client={queryClient}>
      <TTSProvider>
        <PoetryProvider>
          <Component {...pageProps} />
        </PoetryProvider>
      </TTSProvider>
    </QueryClientProvider>
  )
}

export default MyApp