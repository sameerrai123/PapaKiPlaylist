import { playlists } from '../data/songs.js'

export default function PlaylistOverlay({ open, onSelect }) {
  return (
    <div className={`overlay-panel${open ? ' open' : ''}`}>
      <h3>PAPA KI PLAYLIST</h3>
      <ul>
        {playlists.map((pl) => (
          <li key={pl.key} onClick={() => onSelect(pl)}>
            <span>{pl.label}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
