'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

const PLAYLIST_ID = 'PLLO_UUq_pVDs'
const YOUTUBE_API_URL = 'https://www.youtube.com/iframe_api'

export function useYouTubePlayer() {
  const playerRef = useRef(null)
  const intervalRef = useRef(null)
  const initializedRef = useRef(false)

  const [isPlayerReady, setIsPlayerReady] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [currentVideoTitle, setCurrentVideoTitle] =
    useState('Loading...')
  const [error, setError] = useState(null)

  /*
   * -------------------------
   * PLAYER READY
   * -------------------------
   */
  const handleReady = useCallback((event) => {
    console.log('✅ YouTube player READY')

    const player = event.target

    playerRef.current = player

    console.log('Player instance:', player)

    /*
     * Load the playlist.
     *
     * loadPlaylist() actually loads the playlist.
     * cuePlaylist() only prepares it.
     */
    try {
      player.loadPlaylist({
        list: PLAYLIST_ID,
        listType: 'playlist',
        index: 0,
      })

      console.log('✅ Playlist loaded:', PLAYLIST_ID)
    } catch (err) {
      console.error('❌ Playlist loading error:', err)
      setError('Could not load YouTube playlist')
    }

    setIsPlayerReady(true)

    /*
     * Update progress every 250ms
     */
    intervalRef.current = setInterval(() => {
      if (!playerRef.current) return

      try {
        const time = playerRef.current.getCurrentTime()
        const total = playerRef.current.getDuration()

        if (!Number.isNaN(time)) {
          setCurrentTime(time)
        }

        if (!Number.isNaN(total) && total > 0) {
          setDuration(total)
        }

        const videoData = playerRef.current.getVideoData()

        if (videoData?.title) {
          setCurrentVideoTitle(videoData.title)
        }
      } catch {
        // Player may not be ready during transitions.
      }
    }, 250)
  }, [])

  /*
   * -------------------------
   * PLAYER STATE
   * -------------------------
   */
  const handleStateChange = useCallback((event) => {
    if (!window.YT) return

    const state = event.data

    if (state === window.YT.PlayerState.PLAYING) {
      console.log('▶️ PLAYING')
      setIsPlaying(true)
    }

    if (state === window.YT.PlayerState.PAUSED) {
      console.log('⏸ PAUSED')
      setIsPlaying(false)
    }

    if (state === window.YT.PlayerState.ENDED) {
      console.log('⏭ SONG ENDED')
      setIsPlaying(false)
    }
  }, [])

  /*
   * -------------------------
   * PLAYER ERROR
   * -------------------------
   */
  const handleError = useCallback((event) => {
    console.error('❌ YouTube error:', event.data)

    const messages = {
      2: 'Invalid YouTube parameter',
      5: 'HTML5 player error',
      100: 'Video unavailable, deleted or private',
      101: 'Video cannot be embedded',
      150: 'Video cannot be embedded',
    }

    const message =
      messages[event.data] ||
      `Unknown YouTube error: ${event.data}`

    setError(message)
  }, [])

  /*
   * -------------------------
   * CREATE PLAYER
   * -------------------------
   */
  const createPlayer = useCallback(() => {
    if (initializedRef.current) {
      return
    }

    const container = document.getElementById('youtube-player')

    if (!container) {
      console.warn('Waiting for #youtube-player...')
      return
    }

    if (!window.YT || !window.YT.Player) {
      console.warn('Waiting for YouTube API...')
      return
    }

    console.log('🎵 Creating YouTube player...')

    initializedRef.current = true

    try {
      const player = new window.YT.Player('youtube-player', {
        width: '100%',
        height: '360',

        playerVars: {
          autoplay: 0,
          controls: 1,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
        },

        events: {
          onReady: handleReady,
          onStateChange: handleStateChange,
          onError: handleError,
        },
      })

      playerRef.current = player

      console.log('✅ Player object created')
    } catch (err) {
      console.error('❌ Failed to create player:', err)

      initializedRef.current = false

      setError('Failed to create YouTube player')
    }
  }, [
    handleReady,
    handleStateChange,
    handleError,
  ])

  /*
   * -------------------------
   * LOAD YOUTUBE API
   * -------------------------
   */
  useEffect(() => {
    if (typeof window === 'undefined') return

    /*
     * API already available
     */
    if (window.YT && window.YT.Player) {
      createPlayer()
      return
    }

    /*
     * Check if script already exists
     */
    const existingScript = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]'
    )

    if (existingScript) {
      window.onYouTubeIframeAPIReady = () => {
        console.log('✅ YouTube API ready')
        createPlayer()
      }

      return
    }

    /*
     * Create API script
     */
    const script = document.createElement('script')

    script.src = YOUTUBE_API_URL
    script.async = true

    window.onYouTubeIframeAPIReady = () => {
      console.log('✅ YouTube IFrame API loaded')
      createPlayer()
    }

    document.body.appendChild(script)

    /*
     * Cleanup
     */
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }

      window.onYouTubeIframeAPIReady = null
    }
  }, [createPlayer])

  /*
   * -------------------------
   * PLAY
   * -------------------------
   */
  const play = useCallback(() => {
    console.log('▶️ Play clicked')

    const player = playerRef.current

    if (!player) {
      console.warn('Player does not exist yet')
      return
    }

    console.log('Player:', player)

    if (typeof player.playVideo !== 'function') {
      console.error(
        '❌ playVideo() is not available',
        player
      )
      return
    }

    player.playVideo()
  }, [])

  /*
   * -------------------------
   * PAUSE
   * -------------------------
   */
  const pause = useCallback(() => {
    const player = playerRef.current

    if (!player) return

    if (typeof player.pauseVideo === 'function') {
      player.pauseVideo()
    }
  }, [])

  /*
   * -------------------------
   * TOGGLE
   * -------------------------
   */
  const togglePlayPause = useCallback(() => {
    if (isPlaying) {
      pause()
    } else {
      play()
    }
  }, [isPlaying, play, pause])

  /*
   * -------------------------
   * NEXT
   * -------------------------
   */
  const nextVideo = useCallback(() => {
    console.log('⏭ Next clicked')

    const player = playerRef.current

    if (!player) return

    if (typeof player.nextVideo === 'function') {
      player.nextVideo()
    }
  }, [])

  /*
   * -------------------------
   * PREVIOUS
   * -------------------------
   */
  const previousVideo = useCallback(() => {
    console.log('⏮ Previous clicked')

    const player = playerRef.current

    if (!player) return

    if (typeof player.previousVideo === 'function') {
      player.previousVideo()
    }
  }, [])

  /*
   * -------------------------
   * SEEK
   * -------------------------
   */
  const seek = useCallback((seconds) => {
    const player = playerRef.current

    if (!player) return

    if (typeof player.seekTo === 'function') {
      player.seekTo(seconds, true)
    }
  }, [])

  /*
   * -------------------------
   * RETURN API
   * -------------------------
   */
  return {
    playerRef,

    isPlayerReady,
    isPlaying,

    currentTime,
    duration,

    currentVideoTitle,
    error,

    play,
    pause,
    togglePlayPause,

    nextVideo,
    previousVideo,

    seek,
  }
}