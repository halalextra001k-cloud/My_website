// Background music control with persistence across pages
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');

// Check if music should be playing from previous page
const musicState = localStorage.getItem('musicPlaying');
const savedTime = parseFloat(localStorage.getItem('musicTime')) || 0;

// Restore music state
if (musicState === 'true') {
    bgMusic.currentTime = savedTime;
    bgMusic.play().then(() => {
        musicToggle.textContent = '🔊';
        musicToggle.classList.remove('muted');
    }).catch(e => {
        console.log('Autoplay prevented');
    });
}

// Try to play music when user first interacts with the page
function startMusic() {
    if (bgMusic.paused && musicState !== 'false') {
        bgMusic.play().then(() => {
            localStorage.setItem('musicPlaying', 'true');
            musicToggle.textContent = '🔊';
            musicToggle.classList.remove('muted');
        }).catch(e => {
            console.log('Autoplay prevented, waiting for user interaction');
        });
    }
}

// Start music on first interaction if not already playing
document.addEventListener('click', startMusic, { once: true });
document.addEventListener('touchstart', startMusic, { once: true });

// Save music state periodically
setInterval(() => {
    if (!bgMusic.paused) {
        localStorage.setItem('musicTime', bgMusic.currentTime.toString());
        localStorage.setItem('musicPlaying', 'true');
    }
}, 500);

// Save state before page unload
window.addEventListener('beforeunload', () => {
    if (!bgMusic.paused) {
        localStorage.setItem('musicTime', bgMusic.currentTime.toString());
        localStorage.setItem('musicPlaying', 'true');
    } else {
        localStorage.setItem('musicPlaying', 'false');
    }
});

// Toggle music on/off
if (musicToggle) {
    musicToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        if (bgMusic.paused) {
            bgMusic.play();
            localStorage.setItem('musicPlaying', 'true');
            musicToggle.textContent = '🔊';
            musicToggle.classList.remove('muted');
        } else {
            bgMusic.pause();
            localStorage.setItem('musicPlaying', 'false');
            musicToggle.textContent = '🔇';
            musicToggle.classList.add('muted');
        }
    });
}

