import { useState } from 'react'
import './ReferencesModal.css'

function ReferencesModal({ references, isOpen, onClose }) {
  if (!isOpen || !references || references.length === 0) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h2>📚 References</h2>
        <div className="references-list">
          {references.map((ref, i) => (
            <div key={i} className="reference-item">
              <h3>{ref.title}</h3>
              {ref.author && <p className="ref-author">By {ref.author}</p>}
              {ref.description && <p className="ref-desc">{ref.description}</p>}
              <a 
                href={ref.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="ref-link"
              >
                🔗 {ref.url}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function ReferencesButton({ references, onClick }) {
  if (!references || references.length === 0) return null
  
  return (
    <button className="references-btn" onClick={onClick}>
      📚 References ({references.length})
    </button>
  )
}

export { ReferencesModal, ReferencesButton }
