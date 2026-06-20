// ===============================
// SONG DATA
// ===============================

const songs = [
{
    title: "Stomp Drum Percussion",
    artist: "EnergySound",
    src: "songs/song1.mp3",
    cover: "images/cover1.jpg"
},
{
    title: "No Copyright Music",
    artist: "SigmaMusicArt",
    src: "songs/song2.mp3",
    cover: "images/cover2.jpg"
},
{
    title: "Carnaval",
    artist: "Alec_Koff",
    src: "songs/song3.mp3",
    cover: "images/cover3.jpg"
},
{
    title: "Sapphire",
    artist: "Ed Sheeran (feat. Arijit Singh) - Remix",
    src: "songs/song4.mp3",
    cover: "images/cover4.jpg"
},
{
    title: "Dandelines",
    artist: "Ruth B.",
    src: "songs/song5.mp3",
    cover: "images/cover5.jpg"
},
{
    title: "My Universe",
    artist: "ColdPlay X BTS",
    src: "songs/song6.mp3",
    cover: "images/cover6.jpg"
},
{
    title: "Shape of You",
    artist: "Ed Sheeran",
    src: "songs/song7.mp3",
    cover: "images/cover7.jpg"
}

];

// ===============================
// VARIABLES
// ===============================

let currentSong = 0;
let isPlaying = false;

const audio = document.getElementById("audio");

const cover = document.getElementById("cover");
const title = document.getElementById("title");
const artist = document.getElementById("artist");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const progress = document.getElementById("progress");

const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");

const volume = document.getElementById("volume");

const playlist = document.getElementById("playlist");

// ===============================
// LOAD SONG
// ===============================

function loadSong(index){

    const song = songs[index];

    audio.src = song.src;

    cover.src = song.cover;

    title.textContent = song.title;

    artist.textContent = song.artist;

}

loadSong(currentSong);

// ===============================
// PLAY SONG
// ===============================

function playSong(){

    audio.play();

    isPlaying = true;

    playBtn.innerHTML =
    '<i class="fa-solid fa-pause"></i>';

}

// ===============================
// PAUSE SONG
// ===============================

function pauseSong(){

    audio.pause();

    isPlaying = false;

    playBtn.innerHTML =
    '<i class="fa-solid fa-play"></i>';

}

// ===============================
// PLAY BUTTON
// ===============================

playBtn.addEventListener("click",()=>{

    if(isPlaying){

        pauseSong();

    }

    else{

        playSong();

    }

});

// ===============================
// NEXT
// ===============================

nextBtn.addEventListener("click",()=>{

    currentSong++;

    if(currentSong >= songs.length){

        currentSong = 0;

    }

    loadSong(currentSong);

    playSong();

});

// ===============================
// PREVIOUS
// ===============================

prevBtn.addEventListener("click",()=>{

    currentSong--;

    if(currentSong < 0){

        currentSong = songs.length - 1;

    }

    loadSong(currentSong);

    playSong();

});

// ===============================
// PROGRESS BAR
// ===============================

audio.addEventListener("timeupdate",()=>{

    progress.max = audio.duration;

    progress.value = audio.currentTime;

    currentTime.textContent =
    formatTime(audio.currentTime);

    duration.textContent =
    formatTime(audio.duration);

});

// ===============================
// SEEK SONG
// ===============================

progress.addEventListener("input",()=>{

    audio.currentTime = progress.value;

});

// ===============================
// VOLUME
// ===============================

volume.addEventListener("input",()=>{

    audio.volume = volume.value;

});

// ===============================
// TIME FORMAT
// ===============================

function formatTime(time){

    if(isNaN(time)) return "0:00";

    const min = Math.floor(time/60);

    let sec = Math.floor(time%60);

    if(sec<10){

        sec = "0"+sec;

    }

    return min + ":" + sec;

}

// ===============================
// PLAYLIST
// ===============================

songs.forEach((song,index)=>{

    const li = document.createElement("li");

    li.innerHTML = `
        <div>
            <strong>${song.title}</strong><br>
            <small>${song.artist}</small>
        </div>

        <i class="fa-solid fa-play"></i>
    `;

    playlist.appendChild(li);

    li.addEventListener("click",()=>{

        currentSong = index;

        loadSong(currentSong);

        playSong();

    });

});
// ===============================
// SHUFFLE, REPEAT & FAVORITE
// ===============================

const shuffleBtn = document.getElementById("shuffle");
const repeatBtn = document.getElementById("repeat");
const favoriteBtn = document.getElementById("favorite");

let shuffle = false;
let repeat = false;
let favorite = false;

// ===============================
// ACTIVE PLAYLIST
// ===============================

function updatePlaylist() {

    const items = playlist.querySelectorAll("li");

    items.forEach((item, index) => {

        item.classList.remove("active");

        if (index === currentSong) {

            item.classList.add("active");

        }

    });

}

updatePlaylist();

// ===============================
// PLAY SONG (Update)
// ===============================

const oldPlaySong = playSong;

playSong = function () {

    oldPlaySong();

    cover.style.animation = "rotate 10s linear infinite";

    updatePlaylist();

}

// ===============================
// PAUSE SONG (Update)
// ===============================

const oldPauseSong = pauseSong;

pauseSong = function () {

    oldPauseSong();

    cover.style.animation = "none";

}

// ===============================
// SHUFFLE
// ===============================

shuffleBtn.addEventListener("click", () => {

    shuffle = !shuffle;

    if (shuffle) {

        shuffleBtn.style.background = "#38bdf8";

    }

    else {

        shuffleBtn.style.background = "";

    }

});

// ===============================
// REPEAT
// ===============================

repeatBtn.addEventListener("click", () => {

    repeat = !repeat;

    if (repeat) {

        repeatBtn.style.background = "#38bdf8";

    }

    else {

        repeatBtn.style.background = "";

    }

});

// ===============================
// FAVORITE
// ===============================

favoriteBtn.addEventListener("click", () => {

    favorite = !favorite;

    if (favorite) {

        favoriteBtn.innerHTML =
            '<i class="fa-solid fa-heart"></i>';

        favoriteBtn.style.color = "#ff4d6d";

    }

    else {

        favoriteBtn.innerHTML =
            '<i class="fa-regular fa-heart"></i>';

        favoriteBtn.style.color = "white";

    }

});

// ===============================
// SONG ENDED
// ===============================

audio.addEventListener("ended", () => {

    if (repeat) {

        playSong();

        return;

    }

    if (shuffle) {

        currentSong = Math.floor(Math.random() * songs.length);

    }

    else {

        currentSong++;

        if (currentSong >= songs.length) {

            currentSong = 0;

        }

    }

    loadSong(currentSong);

    playSong();

});

// ===============================
// NEXT BUTTON UPDATE
// ===============================

nextBtn.addEventListener("click", () => {

    updatePlaylist();

});

// ===============================
// PREVIOUS BUTTON UPDATE
// ===============================

prevBtn.addEventListener("click", () => {

    updatePlaylist();

});