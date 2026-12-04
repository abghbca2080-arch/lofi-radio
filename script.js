// Put your own MP3 files in /audio with these exact filenames.
const tracks=[
  {title:"A little room to breathe",artist:"Moonroom Radio · Original mix",src:"audio/track-01.mp3"},
  {title:"Window lights",artist:"Soft piano · instrumental",src:"audio/track-02.mp3"},
  {title:"After the rain",artist:"Warm guitar · instrumental",src:"audio/track-03.mp3"}
];
const audio=document.getElementById("audio"),playBtn=document.getElementById("play"),progress=document.getElementById("progress"),message=document.getElementById("message");
let current=0;const $=id=>document.getElementById(id);
function stamp(seconds){if(!Number.isFinite(seconds))return "0:00";return Math.floor(seconds/60)+":"+String(Math.floor(seconds%60)).padStart(2,"0")}
function selectTrack(index,autoplay=false){current=(index+tracks.length)%tracks.length;const t=tracks[current];$("track-title").textContent=t.title;$("track-artist").textContent=t.artist;$("track-number").textContent="TRACK "+String(current+1).padStart(2,"0");audio.src=t.src;progress.value=0;$("current-time").textContent="0:00";$("duration").textContent="0:00";document.querySelectorAll(".playlist-item").forEach((item,i)=>item.classList.toggle("active",i===current));message.textContent="Audio file: "+t.src+" · Add your MP3 at this path in GitHub.";if(autoplay)playAudio()}
async function playAudio(){try{if(!audio.src)audio.src=tracks[current].src;await audio.play();playBtn.textContent="Ⅱ";playBtn.setAttribute("aria-label","Pause");message.textContent="Enjoy the music. Take it slow."}catch(e){playBtn.textContent="▶";playBtn.setAttribute("aria-label","Play");message.textContent="Track not found yet. Add "+tracks[current].src+" to your repository, then try again."}}
function pauseAudio(){audio.pause();playBtn.textContent="▶";playBtn.setAttribute("aria-label","Play")}
playBtn.addEventListener("click",()=>audio.paused?playAudio():pauseAudio());$("previous").addEventListener("click",()=>selectTrack(current-1,true));$("next").addEventListener("click",()=>selectTrack(current+1,true));document.querySelectorAll(".playlist-item").forEach(item=>item.addEventListener("click",()=>selectTrack(Number(item.dataset.index),true)));
$("volume").addEventListener("input",e=>audio.volume=Number(e.target.value));audio.volume=.75;
audio.addEventListener("loadedmetadata",()=>$('duration').textContent=stamp(audio.duration));audio.addEventListener("timeupdate",()=>{$("current-time").textContent=stamp(audio.currentTime);if(Number.isFinite(audio.duration)&&audio.duration>0)progress.value=audio.currentTime/audio.duration*100});progress.addEventListener("input",()=>{if(Number.isFinite(audio.duration))audio.currentTime=Number(progress.value)/100*audio.duration});audio.addEventListener("ended",()=>selectTrack(current+1,true));audio.addEventListener("error",()=>{message.textContent="Could not load "+tracks[current].src+". Add the MP3 file to the audio folder."});$("year").textContent=new Date().getFullYear();selectTrack(0);
