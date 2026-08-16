let musicData = [];
let currentMusic = 0;
let lastPlayedMusic = 0;
let playInterval;

const audioSource = new Audio();

fetch("musicData.json")
    .then(res => res.json())
    .then(data => {
        musicData = data;
        renderPlaylist();
        attachPlaylistEvents();
        loadSong(Math.floor(Math.random() * 3 + 1));
    });

function renderPlaylist() {
    const playlist = document.querySelector("[data-music-list]");

    musicData.forEach((song, i) => {
        playlist.innerHTML += `  
        <li>
            <button class="music-item ${i === 0 ? "playing" : ""}" data-index="${i}">
                <img src="${song.posterUrl}" class="img-cover">
                <div class="item-icon">
                    <span class="material-symbol-rounded">equalizer</span>
                    
                </div>
            </button>
        </li>`;
    });
}

function attachPlaylistEvents() {
    const items = document.querySelectorAll("[data-index]");

    items.forEach(item => {
        item.addEventListener("click", function () {
            lastPlayedMusic = currentMusic;
            currentMusic = Number(this.dataset.index);

            items[lastPlayedMusic].classList.remove("playing");
            items[currentMusic].classList.add("playing");

            loadSong(currentMusic);
        });
    });
}

function loadSong(index) {
    const song = musicData[index];


    document.querySelector("[data-player-banner]").src = song.posterUrl;
    document.querySelector("[data-title]").textContent = song.title;
    document.querySelector("[data-album]").textContent = song.album;
    document.querySelector("[data-year]").textContent = song.year;
    document.querySelector("[data-artist]").textContent = song.artist;
    audioSource.src = song.musicPath;

    audioSource.addEventListener("loadeddata", updateDuration);
    PlayMusic();
}

/**
 * update player duration
 */
const Songsduration = document.querySelector("[data-duration]");
const SongsSeekRange = document.querySelector("[data-seek]");

function TimeCode(duration) {
    const minutes = Math.floor(duration / 60);
    const seconds = Math.ceil(duration - (minutes * 60));
    const timeDuration = `${minutes} : ${seconds < 10 ? "0" : ""}${seconds}`;
    return timeDuration;
}

function updateDuration() {
    SongsSeekRange.max = Math.ceil(audioSource.duration);
    Songsduration.textContent = TimeCode(Number(SongsSeekRange.max));
}



/** Playing Music 
 * 
 * play and pause music when click on play button
 */

const playBtn = document.querySelector("[data-play-btn]");


function PlayMusic() {
    if (audioSource.paused) {
        audioSource.play();
        playBtn.classList.add("active");
        playInterval = setInterval(updateRunningTime, 500);
        musicEnd();
    }
    else {
        audioSource.pause();
        playBtn.classList.remove("active");
        clearInterval(playInterval);
    }
}

playBtn.addEventListener("click", PlayMusic);


/**
 * update run time duration while playing Music
 */

const playerRunningTime = document.querySelector("[data-running-time]");

function updateRunningTime() {
    SongsSeekRange.value = audioSource.currentTime;
    playerRunningTime.textContent = TimeCode(audioSource.currentTime);

    durationRange();
    musicEnd();
}


/**
 * Range Fill Width
 * 
 * change 'rangeFill' width,while running the songs
 */


const ranges = document.querySelector("[data-range]");
const rangefill = document.querySelector("[data-range-fill]");

function durationRange() {
    let element = this || ranges;

    const rangeValue = (element.value / element.max) * 100;
    element.nextElementSibling.style.width = `${rangeValue}%`;
}

ranges.addEventListener("input", durationRange);


/**
 * Seek Music
 * 
 * seek music while changing the player seek range 
 */


function seek() {
    audioSource.currentTime = SongsSeekRange.value;
    playerRunningTime.textContent = TimeCode(SongsSeekRange.value);
}

SongsSeekRange.addEventListener("input", seek);


/**
 * End Music
 */

function musicEnd() {
    if (audioSource.ended) {
        playBtn.classList.remove("active");
        audioSource.currentTime = 0;
        SongsSeekRange.value = audioSource.currentTime;
        playerRunningTime.textContent = TimeCode(audioSource.currentTime);
        durationRange();
    }
}


/**
 * skip  to next music
 */


const playerskipnextbtn = document.querySelector("[data-skip-next]");

function skipNext() {
    lastPlayedMusic = currentMusic;
    if (isshuffleMusic) {
        shuffleMusic()
    }
    else {
        currentMusic >= musicData.length - 1 ? currentMusic = 0 : currentMusic++;
    }
    attachPlaylistEvents();
    renderPlaylist();
    loadSong(currentMusic);

}

playerskipnextbtn.addEventListener("click", skipNext);


/**
 * skip to previous song
 */

const playerprevnextbtn = document.querySelector("[data-skip-prev]");

function skipPrev() {
    lastPlayedMusic = currentMusic;
    if (isshuffleMusic) {
        shuffleMusic()
    }
    else {
        currentMusic <= 0 ? currentMusic = musicData.length - 1 : currentMusic--;
    }
    attachPlaylistEvents();

    renderPlaylist();
    loadSong(currentMusic);

}

playerprevnextbtn.addEventListener("click", skipPrev);


/**
 * shuffle music 
 */

const randomMusic = () => Math.floor(Math.random() * musicData.length);

const shuffleMusic = () => currentMusic = randomMusic();

const shuffleBtn = document.querySelector("[data-shuffle]");

let isshuffleMusic = false;

function shuffle() {
    shuffleBtn.classList.toggle("active");
    isshuffleMusic = isshuffleMusic ? false : true;
}

shuffleBtn.addEventListener("click", shuffle);

/**
 * Repeat music that have been played
 */

const repeatbtn = document.querySelector("[data-repeat]");

function repeat() {
    if (!audioSource.loop) {
        audioSource.loop = true;
        this.classList.add("active");
    }
    else {
        audioSource.loop = false;
        this.classList.remove("active");
    }
}

repeatbtn.addEventListener("click", repeat);



/**
 * music Volume up and down btn
 * 
 * increase the volume and decreasing the volunme 
 */



const volumeRange = document.querySelector("[data-volume]");
const volumeBtn = document.querySelector("[data-volume-btn]");

function changeVolume() {
    audioSource.volume = volumeRange.value;
    audioSource.muted = false;

    if (audioSource.volume <= 0.1) {
        volumeBtn.children[0].textContent = "volume_mute";
    }
    else if (audioSource.volume <= 0.5) {
        volumeBtn.children[0].textContent = "volume_down";
    }
    else {
        volumeBtn.children[0].textContent = "volume_up";
    }

}

volumeRange.addEventListener("input", changeVolume);

/**
 * Mute the music 
 */

function muteVolume() {
    if (!audioSource.muted) {
        audioSource.muted = true;
        volumeBtn.children[0].textContent = "volume_off";
    }
    else {
        changeVolume();
    }
}

volumeBtn.addEventListener("click", muteVolume);