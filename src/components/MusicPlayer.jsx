import { formatTime } from '../data/songs.js'

export default function MusicPlayer({
  song,
  isPlaying,
  elapsed,
  duration,
  onPlayPause,
  onPrev,
  onNext,
  onSeek,
  isPlayerReady,
  playerError,
  currentVideoTitle,
}) {
  // Use provided duration, fallback to song duration if YouTube data not available
  const displayDuration = duration || song.duration
  const progress = displayDuration ? (elapsed / displayDuration) * 100 : 0

  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const ratio = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1)
    onSeek(ratio * displayDuration)
  }

  return (
    <div className="player">
      <img
        className={`artwork${isPlaying ? ' spin' : ''}`}
        src={song.art}
        alt="Album artwork"
      />
      <div className="track-info">
        <span className="track-title">
          {(currentVideoTitle && currentVideoTitle !== 'Loading...') 
            ? currentVideoTitle 
            : song.title}
        </span>
        <span className="track-subtitle">{song.subtitle}</span>
        {playerError && (
          <span 
            className="track-error" 
            title={`YouTube Error: ${playerError}. Check browser console for details.`}
            style={{ cursor: 'help' }}
          >
            ⚠ YT: {playerError.substring(0, 20)}...
          </span>
        )}
        {!isPlayerReady && !playerError && (
          <span className="track-error" style={{ color: '#ffa500' }}>
            ⏳ Loading player...
          </span>
        )}
      </div>
      <div className="controls">
        <button
          onClick={onPrev}
          aria-label="Previous"
          title={!isPlayerReady ? 'Loading player...' : 'Previous track'}
        >
          ⏮
        </button>
        <button
          id="playBtn"
          onClick={onPlayPause}
          aria-label="Play/Pause"
          title={!isPlayerReady ? 'Loading player...' : 'Play/Pause'}
        >
          {isPlaying ? '⏸' : '▶'}
        </button>
        <button
          onClick={onNext}
          aria-label="Next"
          title={!isPlayerReady ? 'Loading player...' : 'Next track'}
        >
          ⏭
        </button>
      </div>
      <div className="progress-wrap">
        <span id="curTime">{formatTime(elapsed)}</span>
        <div className="progress-bar" onClick={isPlayerReady ? handleSeek : null}>
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <span id="durTime">{formatTime(displayDuration)}</span>
      </div>
    </div>
  )
}
