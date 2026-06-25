const songs = [
{
    title:"Song 1",
    artist:"Artist 1",
    src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover:"https://picsum.photos/id/1015/400/300"
},
{
    title:"Song 2",
    artist:"Artist 2",
    src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover:"https://picsum.photos/id/1016/400/300"
},
{
    title:"Song 3",
    artist:"Artist 3",
    src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover:"https://picsum.photos/id/1018/400/300"
},
{
    title:"Song 4",
    artist:"Artist 4",
    src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
    cover:"https://picsum.photos/id/1020/400/300"
},
{
    title:"Song 5",
    artist:"Artist 5",
    src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3",
    cover:"https://picsum.photos/id/1024/400/300"
},
{
    title:"Song 6",
    artist:"Artist 6",
    src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3",
    cover:"https://picsum.photos/id/1025/400/300"
},
{
    title:"Song 7",
    artist:"Artist 7",
    src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3",
    cover:"https://picsum.photos/id/1035/400/300"
},
{
    title:"Song 8",
    artist:"Artist 8",
    src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3",
    cover:"https://picsum.photos/id/1040/400/300"
},
{
    title:"Song 9",
    artist:"Artist 9",
    src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3",
    cover:"https://picsum.photos/id/1043/400/300"
},
{
    title:"Song 10",
    artist:"Artist 10",
    src:"https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3",
    cover:"https://picsum.photos/id/1050/400/300"
}
];

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const shuffleBtn = document.getElementById("shuffleBtn");
const repeatBtn = document.getElementById("repeatBtn");
const muteBtn = document.getElementById("muteBtn");
const favBtn = document.getElementById("favBtn");
const themeBtn = document.getElementById("themeBtn");

const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");

const playlist = document.getElementById("playlist");

let songIndex = 0;
let isPlaying = false;
let firstPlay = true;

let shuffle = false;
let repeatMode = "off";

let favourites =
JSON.parse(localStorage.getItem("favourites")) || [];

function loadSong(song){

    title.textContent = song.title;
    artist.textContent = song.artist;
    cover.src = song.cover;
    audio.src = song.src;

    favBtn.textContent =
    favourites.includes(songIndex)
    ? "❤️"
    : "🤍";

    updatePlaylist();
}

function rotateCover(){

    cover.classList.remove("rotate-once");

    void cover.offsetWidth;

    cover.classList.add("rotate-once");
}

function playSong(){

    audio.play();

    isPlaying = true;

    playBtn.textContent = "⏸";
}

function pauseSong(){

    audio.pause();

    isPlaying = false;

    playBtn.textContent = "▶";
}

playBtn.addEventListener("click",()=>{

    if(isPlaying){

        pauseSong();

    }else{

        if(firstPlay){

            rotateCover();

            firstPlay = false;
        }

        playSong();
    }
});

function nextSong(){

    if(shuffle){

        let random;

        do{

            random =
            Math.floor(Math.random()*songs.length);

        }while(random===songIndex);

        songIndex = random;

        loadSong(songs[songIndex]);

        rotateCover();

        playSong();

        return;
    }

    if(songIndex === songs.length - 1){

        if(repeatMode === "playlist"){

            songIndex = 0;

            loadSong(songs[songIndex]);

            rotateCover();

            playSong();

        }else{

            pauseSong();

            audio.currentTime = 0;
        }

        return;
    }

    songIndex++;

    loadSong(songs[songIndex]);

    rotateCover();

    playSong();
}

function prevSong(){

    songIndex--;

    if(songIndex < 0){

        songIndex =
        songs.length - 1;
    }

    loadSong(songs[songIndex]);

    rotateCover();

    playSong();
}

nextBtn.addEventListener("click",nextSong);
prevBtn.addEventListener("click",prevSong);

audio.addEventListener("timeupdate",()=>{

    progress.max = audio.duration || 0;

    progress.value =
    audio.currentTime;

    let cMin =
    Math.floor(audio.currentTime/60);

    let cSec =
    Math.floor(audio.currentTime%60);

    let dMin =
    Math.floor(audio.duration/60) || 0;

    let dSec =
    Math.floor(audio.duration%60) || 0;

    if(cSec < 10) cSec = "0"+cSec;
    if(dSec < 10) dSec = "0"+dSec;

    currentTimeEl.textContent =
    `${cMin}:${cSec}`;

    durationEl.textContent =
    `${dMin}:${dSec}`;
});

progress.addEventListener("input",()=>{

    audio.currentTime =
    progress.value;
});

volume.addEventListener("input",()=>{

    audio.volume =
    volume.value;
});

shuffleBtn.addEventListener("click",()=>{

    shuffle = !shuffle;

    shuffleBtn.textContent =
    shuffle
    ? "🔀 ON"
    : "🔀 OFF";
});

repeatBtn.addEventListener("click",()=>{

    switch(repeatMode){

        case "off":

            repeatMode = "song";

            repeatBtn.textContent =
            "🔂 SONG";

            break;

        case "song":

            repeatMode = "playlist";

            repeatBtn.textContent =
            "🔁 PLAYLIST";

            break;

        case "playlist":

            repeatMode = "favorites";

            repeatBtn.textContent =
            "❤️ FAV";

            break;

        default:

            repeatMode = "off";

            repeatBtn.textContent =
            "🔁 OFF";
    }
});

muteBtn.addEventListener("click",()=>{

    audio.muted = !audio.muted;

    muteBtn.textContent =
    audio.muted
    ? "🔇"
    : "🔊";
});

favBtn.addEventListener("click",()=>{

    if(favourites.includes(songIndex)){

        favourites =
        favourites.filter(
        item => item !== songIndex);

    }else{

        favourites.push(songIndex);
    }

    localStorage.setItem(
    "favourites",
    JSON.stringify(favourites));

    favBtn.textContent =
    favourites.includes(songIndex)
    ? "❤️"
    : "🤍";
});

audio.addEventListener("ended",()=>{

    // Repeat Current Song

    if(repeatMode === "song"){

        audio.currentTime = 0;

        playSong();

        return;
    }

    // Repeat Favorites

    if(repeatMode === "favorites"){

        if(favourites.length === 0){

            nextSong();

            return;
        }

        let favIndex =
        favourites.indexOf(songIndex);

        favIndex++;

        if(favIndex >= favourites.length){

            favIndex = 0;
        }

        songIndex =
        favourites[favIndex];

        loadSong(
        songs[songIndex]);

        rotateCover();

        playSong();

        return;
    }

    nextSong();
});

function createPlaylist(){

    playlist.innerHTML = "";

    songs.forEach((song,index)=>{

        const li =
        document.createElement("li");

        li.textContent =
        `${song.title} - ${song.artist}`;

        li.addEventListener("click",()=>{

            songIndex = index;

            loadSong(song);

            rotateCover();

            playSong();
        });

        playlist.appendChild(li);
    });

    updatePlaylist();
}

function updatePlaylist(){

    const items =
    playlist.querySelectorAll("li");

    items.forEach((item,index)=>{

        item.classList.remove("active");

        if(index === songIndex){

            item.classList.add("active");
        }
    });
}

document.addEventListener("keydown",(e)=>{

    if(e.code === "Space"){

        e.preventDefault();

        isPlaying
        ? pauseSong()
        : playSong();
    }

    if(e.code === "ArrowRight"){

        nextSong();
    }

    if(e.code === "ArrowLeft"){

        prevSong();
    }
});

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle(
    "light-theme");

    if(
    document.body.classList.contains(
    "light-theme")
    ){

        themeBtn.textContent = "☀️";

        localStorage.setItem(
        "theme",
        "light");

    }else{

        themeBtn.textContent = "🌙";

        localStorage.setItem(
        "theme",
        "dark");
    }
});

if(
localStorage.getItem("theme")
=== "light"
){

    document.body.classList.add(
    "light-theme");

    themeBtn.textContent = "☀️";
}

loadSong(songs[0]);

createPlaylist();