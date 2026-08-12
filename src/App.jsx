import { useEffect, useRef, useState, useCallback } from 'react'
import TopBar from './components/TopBar.jsx'
import Hero from './components/Hero.jsx'
import PlaylistOverlay from './components/PlaylistOverlay.jsx'
import SongsOverlay from './components/SongsOverlay.jsx'
import InstallPopup from './components/InstallPopup.jsx'
import MusicPlayer from './components/MusicPlayer.jsx'
import YouTubePlayerContainer from './components/YouTubePlayerContainer.jsx'
import heroBackground from './assets/hero-background.jpg'
import { songs, makeArt } from './data/songs.js'
import { useYouTubePlayer } from './hooks/useYouTubePlayer.js'
import './App.css'

export default function App() {
  // YouTube player state
  const {
    playerRef,
    isPlayerReady,
    isPlaying,
    currentTime,
    duration,
    error: playerError,
    currentVideoTitle,
    play,
    pause,
    togglePlayPause,
    nextVideo,
    previousVideo,
    seek,
  } = useYouTubePlayer()

  // UI state
  const [currentIndex, setCurrentIndex] = useState(0)
  const [playlistsOpen, setPlaylistsOpen] = useState(false)
  const [songsOpen, setSongsOpen] = useState(false)
  const [installOpen, setInstallOpen] = useState(false)

  // Touch/swipe tracking
  const touchStartX = useRef(0)
  const touchEndX = useRef(0)

  const currentSong = songs[currentIndex]

  // Show the install popup a moment after load, like the reference screenshot.
  useEffect(() => {
    const t = setTimeout(() => setInstallOpen(true), 1400)
    return () => clearTimeout(t)
  }, [])

  // Handle play/pause button
  const handlePlayPause = useCallback(() => {
    if (isPlayerReady) {
      togglePlayPause()
    }
  }, [isPlayerReady, togglePlayPause])

  // Handle next button (YouTube player controls)
  const handleNext = useCallback(() => {
    if (isPlayerReady) {
      nextVideo()
    }
  }, [isPlayerReady, nextVideo])

  // Handle previous button (YouTube player controls)
  const handlePrev = useCallback(() => {
    if (isPlayerReady) {
      previousVideo()
    }
  }, [isPlayerReady, previousVideo])

  // Handle seek/progress bar
  const handleSeek = useCallback(
    (newElapsed) => {
      if (isPlayerReady) {
        seek(newElapsed)
      }
    },
    [isPlayerReady, seek]
  )

  // Handle song selection from overlay
  const handleSelectSong = useCallback((id) => {
    setCurrentIndex(id)
    closeOverlays()
    // YouTube player will handle finding and playing the video from the playlist
  }, [])

  // Handle playlist selection from overlay
  const handleSelectPlaylist = useCallback((playlist) => {
    const firstMatch = songs.findIndex((s) => s.subtitle === playlist.label)
    if (firstMatch !== -1) {
      setCurrentIndex(firstMatch)
      closeOverlays()
    }
  }, [])

  const closeOverlays = useCallback(() => {
    setPlaylistsOpen(false)
    setSongsOpen(false)
  }, [])

  // Close overlays when clicking anywhere outside a pill button or panel.
  useEffect(() => {
    function handleDocClick(e) {
      if (!e.target.closest('.overlay-panel') && !e.target.closest('.pill')) {
        closeOverlays()
      }
    }
    document.addEventListener('click', handleDocClick)
    return () => document.removeEventListener('click', handleDocClick)
  }, [closeOverlays])

  // Handle touch/swipe gestures for next/prev
  const handleTouchStart = useCallback((e) => {
    touchStartX.current = e.changedTouches[0].screenX
  }, [])

  const handleTouchEnd = useCallback((e) => {
    touchEndX.current = e.changedTouches[0].screenX
    handleSwipe()
  }, [])

  const handleSwipe = useCallback(() => {
    const distance = touchStartX.current - touchEndX.current
    const isLeftSwipe = distance > 50 // Swipe left = next
    const isRightSwipe = distance < -50 // Swipe right = prev

    if (isLeftSwipe) {
      handleNext()
    } else if (isRightSwipe) {
      handlePrev()
    }
  }, [handleNext, handlePrev])

  function togglePlaylists() {
    setSongsOpen(false)
    setPlaylistsOpen((o) => !o)
  }

  function toggleSongs() {
    setPlaylistsOpen(false)
    setSongsOpen((o) => !o)
  }

  const playerSong = {
    ...currentSong,
    art: makeArt(currentSong.letter, currentSong.color),
  }

  return (
    <div className="page" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
      <div
        className="bg"
        style={{ backgroundImage: `url(${heroBackground})` }}
      />
      <div className="overlay-gradient" />

      {/* Hidden YouTube player container */}
      <YouTubePlayerContainer />

      <TopBar
        onTogglePlaylists={togglePlaylists}
        onToggleSongs={toggleSongs}
        onOpenInstall={() => setInstallOpen(true)}
        playlistsOpen={playlistsOpen}
        songsOpen={songsOpen}
      />

      <Hero />

      <PlaylistOverlay open={playlistsOpen} onSelect={handleSelectPlaylist} />
      <SongsOverlay
        open={songsOpen}
        currentId={currentSong.id}
        onSelect={handleSelectSong}
      />
      <InstallPopup open={installOpen} onClose={() => setInstallOpen(false)} />

      <MusicPlayer
        song={playerSong}
        isPlaying={isPlaying}
        elapsed={currentTime}
        duration={duration}
        onPlayPause={handlePlayPause}
        onPrev={handlePrev}
        onNext={handleNext}
        onSeek={handleSeek}
        isPlayerReady={isPlayerReady}
        playerError={playerError}
        currentVideoTitle={currentVideoTitle}
      />
    </div>
  )
}
