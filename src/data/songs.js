// Local song data. Replace `src` with a real audio file URL/path to enable
// actual playback (e.g. src: "/songs/baba-ka-radio.mp3"). Until real audio
// is wired in, playback is simulated so the player UI is fully interactive.

const artColors = ['#b5854a', '#7a4f2b', '#c98f4f', '#5c3b21', '#e0ab5f']

export function makeArt(letter, color) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'>
    <rect width='120' height='120' rx='18' fill='${color}'/>
    <text x='50%' y='55%' font-family='Playfair Display, serif' font-size='46' fill='#f5efe4' text-anchor='middle' dominant-baseline='middle'>${letter}</text>
  </svg>`
  return 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svg)))
}

export const songs = [
  { id: 0, title: 'Baba Ka Radio', subtitle: "Papa's Classics", duration: 198, letter: 'B', color: artColors[0], src: null },
  { id: 1, title: 'Shaam Ki Chai', subtitle: 'Evening Vibes', duration: 224, letter: 'S', color: artColors[1], src: null },
  { id: 2, title: 'Purani Yaadein', subtitle: 'Old Is Gold', duration: 243, letter: 'P', color: artColors[2], src: null },
  { id: 3, title: 'Angan Ki Dhoop', subtitle: 'Family Favorites', duration: 210, letter: 'A', color: artColors[3], src: null },
  { id: 4, title: 'Gaanon Ka Mausam', subtitle: "Papa's Classics", duration: 187, letter: 'G', color: artColors[4], src: null },
]

export const playlists = [
  { key: 'classics', label: "Papa's Classics" },
  { key: 'oldgold', label: 'Old Is Gold' },
  { key: 'evening', label: 'Evening Vibes' },
  { key: 'family', label: 'Family Favorites' },
]

export function formatTime(sec) {
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
    .toString()
    .padStart(2, '0')
  return `${m}:${s}`
}
