import { songs, formatTime } from '../data/songs.js'

export default function SongsOverlay({ open, currentId, onSelect }) {
  return (
    <div className={`overlay-panel${open ? ' open' : ''}`}>
      <h3>Songs</h3>
      <ul>
        {songs.map((song) => (
          <li
            key={song.id}
            className={song.id === currentId ? 'is-playing' : ''}
            onClick={() => onSelect(song.id)}
          >
            <div className="song-meta">
              <span>{song.title}</span>
              <small>{song.subtitle}</small>
            </div>
            <small>{formatTime(song.duration)}</small>
          </li>
        ))}
      </ul>
    </div>
  )
}
