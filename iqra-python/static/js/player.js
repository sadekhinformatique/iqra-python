document.addEventListener('DOMContentLoaded', () => {
    const audio = document.getElementById('audio-player');
    const playBtn = document.getElementById('play-pause-btn');
    const volumeSlider = document.getElementById('volume-slider');
    const playerContainer = document.querySelector('.player-container');
    const icon = playBtn.querySelector('i');

    let isPlaying = false;

    // Play/Pause functionality
    playBtn.addEventListener('click', togglePlay);

    function togglePlay() {
        if (isPlaying) {
            audio.pause();
            icon.classList.remove('fa-pause');
            icon.classList.add('fa-play');
            playerContainer.classList.remove('is-playing');
        } else {
            // Reload stream to be live if it was paused for a while
            // audio.load(); 
            // Note: loading might cause a delay, standard pause/play usually resumes from buffer or jumps to live depending on browser implementation for streams. 
            // For live radio, we usually want live.
            let playPromise = audio.play();

            if (playPromise !== undefined) {
                playPromise.then(_ => {
                    icon.classList.remove('fa-play');
                    icon.classList.add('fa-pause');
                    playerContainer.classList.add('is-playing');
                })
                .catch(error => {
                    console.error("Playback failed:", error);
                    // Auto-play policy might block this
                });
            }
        }
        isPlaying = !isPlaying;
    }

    // Volume functionality
    volumeSlider.addEventListener('input', (e) => {
        audio.volume = e.target.value;
    });

    // Handle stream errors
    audio.addEventListener('error', (e) => {
        console.error("Stream error:", e);
        alert("Impossible de lire le flux radio. Veuillez vérifier votre connexion.");
        isPlaying = false;
        icon.classList.remove('fa-pause');
        icon.classList.add('fa-play');
        playerContainer.classList.remove('is-playing');
    });
});
