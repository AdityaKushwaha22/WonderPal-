import { useState } from 'react'
import './App.css'
import { Button } from './components/ui/button.jsx'
import Hero from './components/custom/Hero'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* Hero Section */}
      <Hero/>
    </>
  )
}

export default App
