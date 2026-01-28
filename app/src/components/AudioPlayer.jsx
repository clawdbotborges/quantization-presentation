import { useRef, useEffect, forwardRef, useImperativeHandle, useState } from 'react'
import './AudioPlayer.css'

const AudioPlayer = forwardRef(({ slideId, isPlaying, setIsPlaying, onEnded }, ref) => {
  const audioRef = useRef(null)
  const [duration, setDuration] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [audioLoaded, setAudioLoaded] = useState(false)
  const [audioError, setAudioError] = useState(false)

  useImperativeHandle(ref, () => ({
    play: () => audioRef.current?.play(),
    pause: () => audioRef.current?.pause(),
  }))

  const audioSrc = `/audio/slide-${slideId}.mp3`

  useEffect(() => {
    // Reset state when slide changes
    setAudioLoaded(false)
    setAudioError(false)
    setCurrentTime(0)
    setDuration(0)
    setIsPlaying(false)
  }, [slideId, setIsPlaying])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying && audioLoaded) {
      audio.play().catch(() => setIsPlaying(false))
    } else {
      audio.pause()
    }
  }, [isPlaying, audioLoaded, setIsPlaying])

  const handleLoadedMetadata = () => {
    setDuration(audioRef.current.duration)
    setAudioLoaded(true)
  }

  const handleTimeUpdate = () => {
    setCurrentTime(audioRef.current.currentTime)
  }

  const handleError = () => {
    setAudioError(true)
    setAudioLoaded(false)
  }

  const handleEnded = () => {
    setIsPlaying(false)
    setCurrentTime(0)
    onEnded?.()
  }

  const togglePlay = () => {
    if (!audioLoaded) return
    setIsPlaying(!isPlaying)
  }

  const formatTime = (time) => {
    const mins = Math.floor(time / 60)
    const secs = Math.floor(time % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleSeek = (e) => {
    const audio = audioRef.current
    if (!audio || !audioLoaded) return
    
    const rect = e.currentTarget.getBoundingClientRect()
    const percent = (e.clientX - rect.left) / rect.width
    audio.currentTime = percent * duration
  }

  const progress = duration ? (currentTime / duration) * 100 : 0

  return (
    <div className={`audio-player ${audioError ? 'no-audio' : ''}`}>
      <audio
        ref={audioRef}
        src={audioSrc}
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
        onError={handleError}
      />
      
      <button 
        className={`play-btn ${isPlaying ? 'playing' : ''}`}
        onClick={togglePlay}
        disabled={!audioLoaded}
        aria-label={isPlaying ? 'Pause' : 'Play'}
      >
        {isPlaying ? '⏸️' : '▶️'}
      </button>

      <div className="audio-progress" onClick={handleSeek}>
        <div className="audio-progress-bar">
          <div 
            className="audio-progress-fill" 
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <span className="audio-time">
        {audioLoaded ? `${formatTime(currentTime)} / ${formatTime(duration)}` : 
         audioError ? 'No audio' : 'Loading...'}
      </span>
    </div>
  )
})

AudioPlayer.displayName = 'AudioPlayer'

export default AudioPlayer
