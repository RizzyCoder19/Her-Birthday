// Fighter Jet Battle Game - Dark Romance Version

let gameActive = false;
let hearts = [];
let arrows = [];
let score = 0;
let gameInterval;
let heartSpawnInterval;

// Fighter jet element
const fighterJet = document.getElementById('fighter-jet');
const heartsContainer = document.getElementById('hearts-container');
const arrowsContainer = document.getElementById('arrows-container');
const photoReveal = document.getElementById('photo-reveal');
const confettiContainer = document.getElementById('confetti-container');

// Initialize game
function initGame() {
    if (!fighterJet || !heartsContainer || !arrowsContainer) return;

    gameActive = true;
    score = 0;
    hearts = [];
    arrows = [];

    // Clear containers
    heartsContainer.innerHTML = '';
    arrowsContainer.innerHTML = '';
    confettiContainer.innerHTML = '';

    // Position fighter jet
    fighterJet.style.left = '50%';
    fighterJet.style.bottom = '50px';

    // Start spawning hearts
    startHeartSpawning();

    // Add click listener to fighter jet
    fighterJet.addEventListener('click', shootArrow);

    // Start game loop
    gameInterval = setInterval(gameLoop, 50);
}

// Start spawning hearts
function startHeartSpawning() {
    heartSpawnInterval = setInterval(() => {
        if (gameActive) {
            spawnHeart();
        }
    }, 2000); // Spawn heart every 2 seconds
}

// Spawn a heart
function spawnHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart-star';
    heart.textContent = '❤️';

    // Random horizontal position
    const x = Math.random() * 80 + 10; // 10% to 90% of container width
    heart.style.left = x + '%';
    heart.style.top = '0%';

    // Store heart data
    const heartData = {
        element: heart,
        x: x,
        y: 0,
        speed: 1 + Math.random() * 2, // Random speed between 1-3
        hit: false
    };

    hearts.push(heartData);
    heartsContainer.appendChild(heart);
}

// Shoot arrow from fighter jet
function shootArrow() {
    if (!gameActive) return;

    const arrow = document.createElement('div');
    arrow.className = 'arrow';
    arrow.textContent = '➤';

    // Position arrow at fighter jet
    const jetRect = fighterJet.getBoundingClientRect();
    const containerRect = fighterJet.parentElement.getBoundingClientRect();

    const relativeX = ((jetRect.left + jetRect.width / 2) - containerRect.left) / containerRect.width * 100;
    const relativeY = ((jetRect.top + jetRect.height / 2) - containerRect.top) / containerRect.height * 100;

    arrow.style.left = relativeX + '%';
    arrow.style.bottom = '10%';

    // Store arrow data
    const arrowData = {
        element: arrow,
        x: relativeX,
        y: 10, // Start from bottom
        speed: 5,
        hit: false
    };

    arrows.push(arrowData);
    arrowsContainer.appendChild(arrow);

    // Add shooting sound effect (visual feedback)
    fighterJet.style.transform = 'translateX(-50%) scale(1.2)';
    setTimeout(() => {
        fighterJet.style.transform = 'translateX(-50%) scale(1)';
    }, 100);
}

// Game loop
function gameLoop() {
    if (!gameActive) return;

    // Update hearts
    for (let i = hearts.length - 1; i >= 0; i--) {
        const heart = hearts[i];

        if (!heart.hit) {
            heart.y += heart.speed;
            heart.element.style.top = heart.y + '%';

            // Remove heart if it goes off screen
            if (heart.y > 100) {
                heartsContainer.removeChild(heart.element);
                hearts.splice(i, 1);
            }
        }
    }

    // Update arrows
    for (let i = arrows.length - 1; i >= 0; i--) {
        const arrow = arrows[i];

        if (!arrow.hit) {
            arrow.y -= arrow.speed;
            arrow.element.style.bottom = arrow.y + '%';

            // Remove arrow if it goes off screen
            if (arrow.y < 0) {
                arrowsContainer.removeChild(arrow.element);
                arrows.splice(i, 1);
            } else {
                // Check collision with hearts
                checkArrowHeartCollision(arrow, i);
            }
        }
    }
}

// Check collision between arrow and hearts
function checkArrowHeartCollision(arrow, arrowIndex) {
    const arrowRect = arrow.element.getBoundingClientRect();

    for (let i = hearts.length - 1; i >= 0; i--) {
        const heart = hearts[i];

        if (heart.hit) continue;

        const heartRect = heart.element.getBoundingClientRect();

        // Simple collision detection
        if (arrowRect.left < heartRect.right &&
            arrowRect.right > heartRect.left &&
            arrowRect.top < heartRect.bottom &&
            arrowRect.bottom > heartRect.top) {

            // Collision detected!
            hitHeart(heart, i, arrow, arrowIndex);
            break;
        }
    }
}

// Handle heart hit
function hitHeart(heart, heartIndex, arrow, arrowIndex) {
    heart.hit = true;
    arrow.hit = true;

    // Remove elements
    setTimeout(() => {
        if (heart.element.parentNode) {
            heartsContainer.removeChild(heart.element);
        }
        if (arrow.element.parentNode) {
            arrowsContainer.removeChild(arrow.element);
        }
    }, 100);

    // Remove from arrays
    hearts.splice(heartIndex, 1);
    arrows.splice(arrowIndex, 1);

    // Create confetti burst
    createConfettiBurst(heart.x, heart.y);

    // Update score
    score++;

    // Check if all hearts are hit (victory condition)
    if (score >= 5) {
        setTimeout(() => {
            gameVictory();
        }, 500);
    }
}

// Create confetti burst at hit location
function createConfettiBurst(x, y) {
    const colors = ['#8b0000', '#ffd700', '#2d1b69', '#ff69b4', '#c0c0c0'];

    for (let i = 0; i < 15; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';

        const angle = (i / 15) * 2 * Math.PI;
        const distance = 50 + Math.random() * 100;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;

        confetti.style.setProperty('--tx', tx + 'px');
        confetti.style.setProperty('--ty', ty + 'px');
        confetti.style.left = x + '%';
        confetti.style.top = y + '%';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];

        confettiContainer.appendChild(confetti);

        // Remove confetti after animation
        setTimeout(() => {
            if (confetti.parentNode) {
                confettiContainer.removeChild(confetti);
            }
        }, 1500);
    }
}

// Game victory
function gameVictory() {
    gameActive = false;

    // Clear intervals
    clearInterval(gameInterval);
    clearInterval(heartSpawnInterval);

    // Show photo reveal
    if (photoReveal) {
        photoReveal.classList.remove('hidden');

        // Add victory message
        setTimeout(() => {
            const victoryMessage = document.createElement('div');
            victoryMessage.style.cssText = `
                position: absolute;
                top: 10px;
                left: 50%;
                transform: translateX(-50%);
                background: linear-gradient(135deg, #8b0000, #2d1b69);
                color: #ffd700;
                padding: 10px 20px;
                border-radius: 15px;
                border: 2px solid #c0c0c0;
                font-family: 'Cinzel', serif;
                font-size: 1.2em;
                z-index: 25;
                box-shadow: 0 0 20px rgba(255, 215, 0, 0.8);
            `;
            victoryMessage.textContent = '💖 Victory! Your love has conquered all! 💖';
            photoReveal.appendChild(victoryMessage);
        }, 1000);
    }
}

// Restart game
function restartGame() {
    // Hide photo reveal
    if (photoReveal) {
        photoReveal.classList.add('hidden');
        // Remove victory message if exists
        const victoryMessage = photoReveal.querySelector('div');
        if (victoryMessage) {
            photoReveal.removeChild(victoryMessage);
        }
    }

    // Clear containers
    heartsContainer.innerHTML = '';
    arrowsContainer.innerHTML = '';
    confettiContainer.innerHTML = '';

    // Reset game state
    gameActive = false;
    hearts = [];
    arrows = [];
    score = 0;

    // Clear intervals
    if (gameInterval) clearInterval(gameInterval);
    if (heartSpawnInterval) clearInterval(heartSpawnInterval);

    // Remove click listener
    fighterJet.removeEventListener('click', shootArrow);

    // Start new game
    initGame();
}

// Make functions global
window.initGame = initGame;
window.restartGame = restartGame;
window.shootArrow = shootArrow;
