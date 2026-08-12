import { useState } from 'react'

export default function InstallPopup({ open, onClose }) {
  const [installed, setInstalled] = useState(false)

  const handleInstall = () => {
    setInstalled(true)
    setTimeout(() => {
      onClose()
      setInstalled(false)
    }, 900)
  }

  return (
    <div className={`install-popup${open ? ' open' : ''}`}>
      <div className="install-icon">🎵</div>
      <div className="install-text">
        <strong>Install Papa Ki Playlist</strong>
        <span>One tap away from your playlist.</span>
      </div>
      <div className="install-actions">
        <button id="installConfirm" onClick={handleInstall}>
          {installed ? 'Added ✓' : 'Install'}
        </button>
        <button id="installClose" onClick={onClose}>
          ✕
        </button>
      </div>
    </div>
  )
}
