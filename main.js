const audio = document.getElementById("audio");
const playBtn = document.getElementById("playBtn");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");
const title = document.getElementById("song-title");


const songs = [
    {
        name: "Seyi Vibez - Today",
        file: "Seyi-Vibez-Today-(TrendyBeatz.com).mp3"
    },
    {
        name: "Seyi Vibez - Casablanca",
        file: "Seyi-Vibez-Casablanca.mp3"
    }
];

let currentSong = 0;


function loadSong(index) {
    audio.src = songs[index].file;
    title.textContent = songs[index].name;
}


playBtn.onclick = async () => {
    if (audio.paused) {
        await audio.play();
        playBtn.textContent = "⏸ Pause";
    } else {
        audio.pause();
        playBtn.textContent = "▶ Play";
    }
};


nextBtn.onclick = () => {
    currentSong = (currentSong + 1) % songs.length;
    loadSong(currentSong);
    audio.play();
    playBtn.textContent = "⏸ Pause";
};


prevBtn.onclick = () => {
    currentSong = (currentSong - 1 + songs.length) % songs.length;
    loadSong(currentSong);
    audio.play();
    playBtn.textContent = "⏸ Pause";
};


audio.addEventListener("ended", () => {
    currentSong = (currentSong + 1) % songs.length;
    loadSong(currentSong);
    audio.play();
});


loadSong(currentSong);
