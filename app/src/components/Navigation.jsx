import './Navigation.css'

function Navigation({ currentSlide, totalSlides, onPrev, onNext, autoAdvance, setAutoAdvance }) {
  return (
    <div className="navigation">
      <button 
        className="nav-btn" 
        onClick={onPrev}
        disabled={currentSlide === 0}
        aria-label="Previous slide"
      >
        ← Prev
      </button>
      
      <div className="nav-info">
        <label className="auto-advance">
          <input 
            type="checkbox" 
            checked={autoAdvance}
            onChange={(e) => setAutoAdvance(e.target.checked)}
          />
          Auto-advance
        </label>
      </div>
      
      <button 
        className="nav-btn" 
        onClick={onNext}
        disabled={currentSlide === totalSlides - 1}
        aria-label="Next slide"
      >
        Next →
      </button>
    </div>
  )
}

export default Navigation
