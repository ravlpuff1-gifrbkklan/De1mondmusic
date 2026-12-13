const audio = document.querySelector('#audio');
const tracks = [...document.querySelectorAll('.track')];
const title = document.querySelector('#current-title');
const playButton = document.querySelector('#play');
const playIcon = document.querySelector('#play-icon');
const seek = document.querySelector('#seek');
let current = 0;
function showTime(seconds) {
  if (!Number.isFinite(seconds)) return '0:00';
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
}
function selectTrack(index, autoplay = true) {
  current = (index + tracks.length) % tracks.length;
  const track = tracks[current];
  audio.src = track.dataset.src;
  title.textContent = track.dataset.title;
  tracks.forEach((item, i) => item.classList.toggle('active', i === current));
  if (autoplay) audio.play().catch(() => { playIcon.textContent = '▶'; });
}
tracks.forEach((track, i) => track.addEventListener('click', () => selectTrack(i)));
playButton.addEventListener('click', () => {
  if (!audio.src) selectTrack(current, false);
  if (audio.paused) audio.play().catch(() => {}); else audio.pause();
});
document.querySelector('#next').addEventListener('click', () => selectTrack(current + 1));
document.querySelector('#prev').addEventListener('click', () => selectTrack(current - 1));
audio.addEventListener('play', () => { playIcon.textContent = 'Ⅱ'; });
audio.addEventListener('pause', () => { playIcon.textContent = '▶'; });
audio.addEventListener('ended', () => selectTrack(current + 1));
audio.addEventListener('loadedmetadata', () => { document.querySelector('#duration').textContent = showTime(audio.duration); });
audio.addEventListener('timeupdate', () => {
  document.querySelector('#elapsed').textContent = showTime(audio.currentTime);
  if (audio.duration) seek.value = String(audio.currentTime / audio.duration * 100);
});
seek.addEventListener('input', () => { if (audio.duration) audio.currentTime = Number(seek.value) / 100 * audio.duration; });
selectTrack(0, false);
