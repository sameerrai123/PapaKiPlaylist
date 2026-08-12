import { useEffect, useState } from 'react'

export default function TopBar({
  onTogglePlaylists,
  onToggleSongs,
  onOpenInstall,
  playlistsOpen,
  songsOpen,
}) {
  const [online, setOnline] = useState(438)

  useEffect(() => {
    const id = setInterval(() => {
      setOnline(438 + Math.floor(Math.random() * 9) - 4)
    }, 4000)
    return () => clearInterval(id)
  }, [])

  return (
    <header className="top-bar">
      <div className="status-indicator">
        <span className="dot" />
        <span>{online}</span>&nbsp;online
      </div>

      <nav className="top-controls">
        <button
          className="pill"
          onClick={() => window.open('https://open.spotify.com', '_blank')}
        >
          Spotify
        </button>
        <button
          className="pill"
          onClick={() => window.open('https://music.youtube.com', '_blank')}
        >
          YT Music
        </button>
        <button
          className={`pill${playlistsOpen ? ' is-active' : ''}`}
          onClick={onTogglePlaylists}
        >
          Playlists
        </button>
        <button
          className={`pill${songsOpen ? ' is-active' : ''}`}
          onClick={onToggleSongs}
        >
          Songs
        </button>
        <button className="pill pill-install" onClick={onOpenInstall}>
          &#8681; Install
        </button>
      </nav>
    </header>
  )
}
