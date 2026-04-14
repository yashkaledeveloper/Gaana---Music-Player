const audio = document.getElementById('audio');
const playPauseBtn = document.getElementById('play-pause-btn');
const progressContainer = document.getElementById('progress-container');
const progress = document.getElementById('progress');
const progressPoint = document.getElementById('progress-point');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
let nextBtn = document.getElementById('nextBtn')
let prevBtn = document.getElementById('prevBtn')

let isDragging = false;

playPauseBtn.addEventListener('click', () => {
  if (audio.paused) {
    audio.play();
    playPauseBtn.innerHTML = `<i class="fa fa-pause" aria-hidden="true"  id="play-pause-btn">`;
  } else {
    audio.pause();
    playPauseBtn.innerHTML = `<i class="fa fa-play" aria-hidden="true"  id="play-pause-btn">`;
  }
});

audio.addEventListener('timeupdate', updateProgress);

audio.addEventListener('loadedmetadata', () => {
  durationEl.textContent = formatTime(audio.duration);
});

progressContainer.addEventListener('click', (e) => {
  seekAudio(e.offsetX);
});

progressPoint.addEventListener('mousedown', () => {
  isDragging = true;
});

document.addEventListener('mousemove', (e) => {
  if (isDragging) {
    const rect = progressContainer.getBoundingClientRect();
    const offsetX = e.clientX - rect.left;
    seekAudio(offsetX);
  }
});

document.addEventListener('mouseup', () => {
  if (isDragging) {
    isDragging = false;
  }
});

function updateProgress() {
  if (!isDragging) {
    const currentTime = audio.currentTime;
    const duration = audio.duration;
    const progressPercent = (currentTime / duration) * 100;
    progress.style.width = `${progressPercent}%`;
    progressPoint.style.left = `${progressPercent}%`;
    currentTimeEl.textContent = formatTime(currentTime);
  }
}

function seekAudio(offsetX) {
  const width = progressContainer.clientWidth;
  const duration = audio.duration;
  const newTime = (offsetX / width) * duration;

  audio.currentTime = newTime;
  const progressPercent = (newTime / duration) * 100;
  progress.style.width = `${progressPercent}%`;
  progressPoint.style.left = `${progressPercent}%`;
}

function formatTime(time) {
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);
  return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}