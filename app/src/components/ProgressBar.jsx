import './ProgressBar.css'

function ProgressBar({ current, total }) {
  const progress = ((current + 1) / total) * 100

  return (
    <div className="progress-bar">
      <div 
        className="progress-fill" 
        style={{ width: `${progress}%` }}
      />
      <div className="progress-dots">
        {Array.from({ length: total }, (_, i) => (
          <div 
            key={i}
            className={`progress-dot ${i === current ? 'active' : ''} ${i < current ? 'completed' : ''}`}
          />
        ))}
      </div>
    </div>
  )
}

export default ProgressBar
