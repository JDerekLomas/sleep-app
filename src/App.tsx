import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Home } from './pages/Home'
import { DayDetail } from './pages/DayDetail'
import { Onboarding } from './pages/Onboarding'

// Critical images to preload
const PRELOAD_IMAGES = [
  '/images/onboarding-welcome.jpg',
  '/images/onboarding-assessment.jpg',
  '/images/onboarding-sleep-window.jpg',
  '/images/onboarding-ready.jpg',
  '/images/day1-stars.gif',
  '/images/day2-curtains.gif',
  '/images/day3-hourglass.gif',
]

function preloadImages(urls: string[]): Promise<void[]> {
  return Promise.all(
    urls.map(
      (url) =>
        new Promise<void>((resolve) => {
          const img = new Image()
          img.onload = () => resolve()
          img.onerror = () => resolve() // Don't block on errors
          img.src = url
        })
    )
  )
}

function LoadingScreen() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-twilight-900">
      {/* Breathing circle animation */}
      <div className="relative">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-lavender-400/30 to-teal-600/30 animate-breathe" />
        <div className="absolute inset-0 w-16 h-16 rounded-full bg-gradient-to-br from-lavender-400/20 to-teal-600/20 animate-breathe-delayed" />
      </div>

      {/* Text */}
      <p className="mt-8 text-lavender-400 lowercase text-sm tracking-wider animate-fade-in">
        preparing your rest
      </p>
    </div>
  )
}

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const minLoadTime = new Promise((resolve) => setTimeout(resolve, 1200))

    Promise.all([preloadImages(PRELOAD_IMAGES), minLoadTime]).then(() => {
      setIsLoading(false)
    })
  }, [])

  if (isLoading) {
    return <LoadingScreen />
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/day/:dayNumber" element={<DayDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
