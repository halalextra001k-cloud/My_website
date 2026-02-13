// Function to move the "No" button to a random position
function moveButton(event) {
    if (event) {
        event.preventDefault();
    }

    // Play slide sound
    playSound('audio/slide.wav');

    const noButton = document.getElementById('noButton');
    const container = document.getElementById('buttonsContainer');
    const yesButton = document.querySelector('.btn-yes');

    // Make button absolute positioned if not already
    if (noButton.style.position !== 'absolute') {
        const rect = noButton.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();
        noButton.style.position = 'absolute';
        noButton.style.left = (rect.left - containerRect.left) + 'px';
        noButton.style.top = (rect.top - containerRect.top) + 'px';
    }

    // Get button positions and dimensions
    const containerRect = container.getBoundingClientRect();
    const noButtonRect = noButton.getBoundingClientRect();
    const yesButtonRect = yesButton.getBoundingClientRect();

    let newX, newY;
    let attempts = 0;
    const maxAttempts = 50;
    const minDistance = 180; // Minimum distance from Yes button (reduced slightly)

    // Keep trying until we find a position that doesn't overlap with Yes button
    do {
        // Generate random position within viewport bounds
        const maxX = containerRect.width - noButtonRect.width - 20;
        const maxY = 150;

        newX = Math.random() * maxX;
        newY = Math.random() * maxY - 50;

        // Calculate where the No button would be
        const noButtonCenterX = newX + noButtonRect.width / 2;
        const noButtonCenterY = newY + noButtonRect.height / 2;

        // Calculate Yes button center relative to container
        const yesButtonCenterX = yesButtonRect.left - containerRect.left + yesButtonRect.width / 2;
        const yesButtonCenterY = yesButtonRect.top - containerRect.top + yesButtonRect.height / 2;

        // Calculate distance between centers
        const distance = Math.sqrt(
            Math.pow(noButtonCenterX - yesButtonCenterX, 2) +
            Math.pow(noButtonCenterY - yesButtonCenterY, 2)
        );

        // If distance is safe, we found a good position
        if (distance > minDistance) {
            break;
        }

        attempts++;
    } while (attempts < maxAttempts);

    // Apply new position
    noButton.style.left = newX + 'px';
    noButton.style.top = newY + 'px';
    noButton.style.transform = 'none';

    // Random funny messages when they try to click No
    const messages = [
        "Oops! Try again 😊",
        "Not so fast! 💕",
        "Think again! ❤️",
        "Come on, you know you want to say yes! 😘",
        "The button is shy! 🙈",
        "Wrong answer! Try the other one! 💖"
    ];

    const randomMessage = messages[Math.floor(Math.random() * messages.length)];

    // Update button text temporarily
    const originalText = noButton.textContent;
    noButton.textContent = randomMessage;

    setTimeout(() => {
        noButton.textContent = originalText;
    }, 1000);
}

// Play sound helper function
function playSound(audioFile) {
    const audio = new Audio(audioFile);
    audio.volume = 0.5;
    audio.play().catch(e => console.log('Audio play failed:', e));
}

// Function when Yes is clicked
function acceptValentine() {
    // Play yay sound
    playSound('audio/yay.mp3');

    // Create confetti effect
    createConfetti();

    // Wait a moment before redirecting
    setTimeout(() => {
        window.location.href = 'valentine.html';
    }, 1500);
}

// Create confetti effect
function createConfetti() {
    const colors = ['#ff6b9d', '#ff8fab', '#ffc3d5', '#ffe6f0', '#ff1744', '#f50057'];

    for (let i = 0; i < 150; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = Math.random() * 15 + 5 + 'px';
        confetti.style.height = Math.random() * 15 + 5 + 'px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-20px';
        confetti.style.opacity = '1';
        confetti.style.transform = 'rotate(' + Math.random() * 360 + 'deg)';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.zIndex = '9999';
        confetti.style.pointerEvents = 'none';
        document.body.appendChild(confetti);

        const fall = confetti.animate([
            {
                transform: `translateY(0) rotate(0deg)`,
                opacity: 1
            },
            {
                transform: `translateY(${window.innerHeight + 50}px) rotate(${Math.random() * 720 - 360}deg)`,
                opacity: 0
            }
        ], {
            duration: Math.random() * 2000 + 2000,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        });

        fall.onfinish = () => confetti.remove();
    }
}
