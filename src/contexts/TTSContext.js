import { createContext, useContext, useState, useMemo } from 'react'

const TTSContext = createContext({
  lastSynthesis: null,
  setLastSynthesis: () => {},
})

export function TTSProvider({ children }) {
  const [lastSynthesis, setLastSynthesis] = useState(null)
  const value = useMemo(() => ({ lastSynthesis, setLastSynthesis }), [lastSynthesis])
  return (
    <TTSContext.Provider value={value}>
      {children}
    </TTSContext.Provider>
  )
}

export function useTTS() {
  return useContext(TTSContext)
}
