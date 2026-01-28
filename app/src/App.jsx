import { useState, useEffect, useCallback, useRef } from 'react'
import Slide from './components/Slide'
import Navigation from './components/Navigation'
import ProgressBar from './components/ProgressBar'
import AudioPlayer from './components/AudioPlayer'
import { ReferencesModal, ReferencesButton } from './components/ReferencesModal'
import slidesData from './data/slides.json'
import './App.css'

function App() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [autoAdvance, setAutoAdvance] = useState(true)
  const [showReferences, setShowReferences] = useState(false)
  const audioRef = useRef(null)
  
  const slides = slidesData.slides
  const totalSlides = slides.length

  const goToSlide = useCallback((index) => {
    if (index >= 0 && index < totalSlides) {
      setCurrentSlide(index)
      setIsPlaying(false)
      setShowReferences(false)
    }
  }, [totalSlides])

  const nextSlide = useCallback(() => {
    if (currentSlide < totalSlides - 1) {
      goToSlide(currentSlide + 1)
    }
  }, [currentSlide, totalSlides, goToSlide])

  const prevSlide = useCallback(() => {
    if (currentSlide > 0) {
      goToSlide(currentSlide - 1)
    }
  }, [currentSlide, goToSlide])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Don't handle if modal is open
      if (showReferences && e.key === 'Escape') {
        setShowReferences(false)
        return
      }
      
      switch (e.key) {
        case 'ArrowRight':
        case ' ':
          e.preventDefault()
          nextSlide()
          break
        case 'ArrowLeft':
          e.preventDefault()
          prevSlide()
          break
        case 'Home':
          e.preventDefault()
          goToSlide(0)
          break
        case 'End':
          e.preventDefault()
          goToSlide(totalSlides - 1)
          break
        case 'p':
          e.preventDefault()
          setIsPlaying(prev => !prev)
          break
        case 'r':
          e.preventDefault()
          setShowReferences(prev => !prev)
          break
        default:
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [nextSlide, prevSlide, goToSlide, totalSlides, showReferences])

  // Handle audio end - auto advance if enabled
  const handleAudioEnd = () => {
    setIsPlaying(false)
    if (autoAdvance && currentSlide < totalSlides - 1) {
      setTimeout(() => {
        nextSlide()
        setTimeout(() => setIsPlaying(true), 500)
      }, 1000)
    }
  }

  const currentSlideData = slides[currentSlide]

  return (
    <div className="presentation">
      <ProgressBar current={currentSlide} total={totalSlides} />
      
      <ReferencesButton 
        references={currentSlideData.references}
        onClick={() => setShowReferences(true)}
      />
      
      <div className="slide-container">
        <Slide 
          data={currentSlideData} 
          slideNumber={currentSlide + 1}
          totalSlides={totalSlides}
        />
      </div>

      <div className="controls-wrapper">
        <AudioPlayer 
          ref={audioRef}
          slideId={currentSlideData.id}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          onEnded={handleAudioEnd}
        />
        
        <Navigation 
          currentSlide={currentSlide}
          totalSlides={totalSlides}
          onPrev={prevSlide}
          onNext={nextSlide}
          autoAdvance={autoAdvance}
          setAutoAdvance={setAutoAdvance}
        />
      </div>

      <div className="keyboard-hints">
        <span>← → Navigate</span>
        <span>Space: Next</span>
        <span>P: Play/Pause</span>
        <span>R: References</span>
      </div>

      <ReferencesModal 
        references={currentSlideData.references}
        isOpen={showReferences}
        onClose={() => setShowReferences(false)}
      />
    </div>
  )
}

export default App
