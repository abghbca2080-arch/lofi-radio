// Moonroom Radio playlist — all three audio files are in the repository root.
const tracks = [
  {
    title: "A little room to breathe",
    artist: "Guitar & piano · sleep lofi",
    src: "guitar_piano_sleep_lofi_10min.mp3"
  },
  {
    title: "Window lights",
    artist: "Study lofi · instrumental",
    src: "lofi_study_10min.mp3"
  },
  {
    title: "Clear headspace",
    artist: "Hip-hop study beat · instrumental",
    src: "clear_hiphop_study_beat.wav"
  }
];

const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const progress = document.getElementById("progress");
const message = document.getElementById("message");
const $ = id => document.getElementById(id);
let current = 0;

function stamp(seconds) {
  if (!Number.isFinite(seconds)) return "0:00";
  return Math.floor(seconds / 60) + ":" +
    String(Math.floor(seconds % 60)).padStart(2, "0");
}

function selectTrack(index, autoplay = false) {
  current = (index + tracks.length) % tracks.length;
  const track = tracks[current];

  $("track-title").textContent = track.title;
  $("track-artist").textContent = track.artist;
  $("track-number").textContent = "TRACK " + String(current + 1).padStart(2, "0");
  audio.src = track.src;
  progress.value = 0;
  $("current-time").textContent = "0:00";
  $("duration").textContent = "0:00";

  document.querySelectorAll(".playlist-item").forEach((item, i) => {
    item.classList.toggle("active", i === current);
    const song = item.querySelector(".song");
    if (song) {
      song.innerHTML = "";
      song.append(document.createTextNode(trackTitle(i)));
      const small = document.createElement("small");
      small.textContent = tracks[i].artist;
      song.appendChild(small);
    }
  });

  message.textContent = "Ready to play · " + track.title;
  if (autoplay) playAudio();
}

function trackTitle(index) {
  return tracks[index].title;
}

async function playAudio() {
  try {
    await audio.play();
    playBtn.textContent = "Ⅱ";
    playBtn.setAttribute("aria-label", "Pause");
    message.textContent = "Enjoy the music. Take it slow.";
  } catch (error) {
    playBtn.textContent = "▶";
    playBtn.setAttribute("aria-label", "Play");
    message.textContent =
      "Couldn't play this file. Check that " + tracks[current].src +
      " exists in your repository.";
  }
}

function pauseAudio() {
  audio.pause();
  playBtn.textContent = "▶";
  playBtn.setAttribute("aria-label", "Play");
}

playBtn.addEventListener("click", () => audio.paused ? playAudio() : pauseAudio());
$("previous").addEventListener("click", () => selectTrack(current - 1, true));
$("next").addEventListener("click", () => selectTrack(current + 1, true));

document.querySelectorAll(".playlist-item").forEach(item => {
  item.addEventListener("click", () => selectTrack(Number(item.dataset.index), true));
});

$("volume").addEventListener("input", event => {
  audio.volume = Number(event.target.value);
});
audio.volume = 0.75;

audio.addEventListener("loadedmetadata", () => {
  $("duration").textContent = stamp(audio.duration);
});

audio.addEventListener("timeupdate", () => {
  $("current-time").textContent = stamp(audio.currentTime);
  if (Number.isFinite(audio.duration) && audio.duration > 0) {
    progress.value = audio.currentTime / audio.duration * 100;
  }
});

progress.addEventListener("input", () => {
  if (Number.isFinite(audio.duration)) {
    audio.currentTime = Number(progress.value) / 100 * audio.duration;
  }
});

audio.addEventListener("ended", () => selectTrack(current + 1, true));
audio.addEventListener("error", () => {
  message.textContent = "Could not load " + tracks[current].src +
    ". Please check the filename in GitHub.";
});

$("year").textContent = new Date().getFullYear();
selectTrack(0);
