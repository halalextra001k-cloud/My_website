// Show modal
function showLove() {
    const modal = document.getElementById('loveModal');
    modal.classList.add('active');
    createConfetti();
}

// Close modal
function closeModal() {
    const modal = document.getElementById('loveModal');
    modal.classList.remove('active');
}

// Create confetti effect
function createConfetti() {
    const colors = ['#ff6b9d', '#ff8fab', '#ffc3d5', '#ffe6f0'];

    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.opacity = '1';
        confetti.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.zIndex = '9999';
        confetti.style.pointerEvents = 'none';
        document.body.appendChild(confetti);

        const fall = confetti.animate([
            { transform: `translateY(0) rotate(0deg)`, opacity: 1 },
            { transform: `translateY(${window.innerHeight + 20}px) rotate(${Math.random() * 720}deg)`, opacity: 0 }
        ], {
            duration: Math.random() * 2000 + 2000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });

        fall.onfinish = () => confetti.remove();
    }
}

// Close modal when clicking outside
const loveModal = document.getElementById('loveModal');
if (loveModal) {
    loveModal.addEventListener('click', function (e) {
        if (e.target === this) {
            closeModal();
        }
    });
}

// Carousel functionality for "Why I Love You" section
let currentCardIndex = 0;
const cards = document.querySelectorAll('.reason-card');
const dots = document.querySelectorAll('.dot');
const carousel = document.getElementById('reasonCarousel');

function showCard(index) {
    // Remove active class from all cards and dots
    cards.forEach(card => {
        card.classList.remove('active', 'prev');
    });
    dots.forEach(dot => {
        dot.classList.remove('active');
    });

    // Add prev class to previous card for exit animation
    if (currentCardIndex !== index) {
        cards[currentCardIndex].classList.add('prev');
    }

    // Add active class to current card and dot
    cards[index].classList.add('active');
    dots[index].classList.add('active');

    currentCardIndex = index;
}

function nextCard() {
    playSound('audio/click.mp3');
    const nextIndex = (currentCardIndex + 1) % cards.length;
    showCard(nextIndex);
}

// Tap/click on carousel to advance
if (carousel) {
    carousel.addEventListener('click', nextCard);
    carousel.addEventListener('touchend', (e) => {
        e.preventDefault();
        nextCard();
    });
}

// Click on dots to navigate
dots.forEach(dot => {
    dot.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent carousel click
        playSound('audio/click.mp3');
        const index = parseInt(dot.getAttribute('data-index'));
        showCard(index);
    });
});

// Initialize first card
if (cards.length > 0) {
    showCard(0);
}

// Memory carousel functionality
let currentMemoryIndex = 0;
const memoryCards = document.querySelectorAll('.memory-card');
const memoryDots = document.querySelectorAll('#memoryDots .dot');
const memoryCarousel = document.getElementById('memoryCarousel');

function showMemory(index) {
    // Remove active class from all cards and dots
    memoryCards.forEach(card => {
        card.classList.remove('active', 'prev');
    });
    memoryDots.forEach(dot => {
        dot.classList.remove('active');
    });

    // Add prev class to previous card for exit animation
    if (currentMemoryIndex !== index) {
        memoryCards[currentMemoryIndex].classList.add('prev');
    }

    // Add active class to current card and dot
    memoryCards[index].classList.add('active');
    memoryDots[index].classList.add('active');

    currentMemoryIndex = index;
}

function nextMemory() {
    playSound('audio/click.mp3');
    const nextIndex = (currentMemoryIndex + 1) % memoryCards.length;
    showMemory(nextIndex);
}

// Tap/click on memory carousel to advance
if (memoryCarousel) {
    memoryCarousel.addEventListener('click', nextMemory);
    memoryCarousel.addEventListener('touchend', (e) => {
        e.preventDefault();
        nextMemory();
    });
}

// Click on memory dots to navigate
memoryDots.forEach(dot => {
    dot.addEventListener('click', (e) => {
        e.stopPropagation();
        playSound('audio/click.mp3');
        const index = parseInt(dot.getAttribute('data-index'));
        showMemory(index);
    });
});

// Initialize first memory
if (memoryCards.length > 0) {
    showMemory(0);
}

// Play sound helper function
function playSound(audioFile) {
    const audio = new Audio(audioFile);
    audio.volume = 0.5;
    audio.play().catch(e => console.log('Audio play failed:', e));
}

// Add click sound to special message button
const loveButton = document.querySelector('.love-button');
if (loveButton) {
    loveButton.addEventListener('click', () => {
        playSound('audio/click.mp3');
    });
}

// Add click sound to modal close button
const closeModalBtn = document.querySelector('.close-modal');
if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => {
        playSound('audio/click.mp3');
    });
}

// Add click sound to replay button
const replayButton = document.querySelector('.replay-button');
if (replayButton) {
    replayButton.addEventListener('click', () => {
        playSound('audio/click.mp3');
    });
}
