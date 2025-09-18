import { createContext, useContext, useState, useMemo } from 'react'

const PoetryContext = createContext({
  selectedPoet: null,
  setSelectedPoet: () => {},
})

export function PoetryProvider({ children }) {
  const [selectedPoet, setSelectedPoet] = useState(null)
  const value = useMemo(() => ({ selectedPoet, setSelectedPoet }), [selectedPoet])
  return (
    <PoetryContext.Provider value={value}>
      {children}
    </PoetryContext.Provider>
  )
}

export function usePoetry() {
  return useContext(PoetryContext)
}
