// Dark Romance Surprises System

// Mystery Box Surprise
class MysteryBox {
    constructor() {
        this.surpriseBtn = document.getElementById('surprise-btn');
        this.surpriseReveal = document.getElementById('surprise-reveal');
        this.confettiContainer = document.getElementById('confetti-container');
        this.revealed = false;
    }

    init() {
        if (this.surpriseBtn) {
            this.surpriseBtn.addEventListener('click', () => this.revealSurprise());
        }
    }

    revealSurprise() {
        if (this.revealed) return;

        this.revealed = true;
        this.createConfetti();
        this.showMysteryMessage();

        // Add dramatic pause before final reveal
        setTimeout(() => {
            this.showFinalSurprise();
        }, 3000);
    }

    createConfetti() {
        if (!this.confettiContainer) return;

        const colors = ['#8b0000', '#ffd700', '#2d1b69', '#ff69b4', '#c0c0c0'];

        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti-piece';

            const angle = (i / 50) * 2 * Math.PI;
            const distance = 100 + Math.random() * 200;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;

            confetti.style.setProperty('--tx', tx + 'px');
            confetti.style.setProperty('--ty', ty + 'px');
            confetti.style.left = '50%';
            confetti.style.top = '50%';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];

            this.confettiContainer.appendChild(confetti);

            // Remove confetti after animation
            setTimeout(() => {
                if (confetti.parentNode) {
                    this.confettiContainer.removeChild(confetti);
                }
            }, 2000);
        }
    }

    showMysteryMessage() {
        if (!this.surpriseReveal) return;

        const messages = [
            "💀 The shadows whisper secrets...",
            "🖤 Darkness reveals what light cannot see...",
            "🗡️ Your heart has unlocked the mystery...",
            "🌹 A dark romance blooms in the night..."
        ];

        let messageIndex = 0;
        const messageInterval = setInterval(() => {
            if (messageIndex < messages.length) {
                this.surpriseReveal.innerHTML = `
                    <div class="mystery-message">
                        <h3>${messages[messageIndex]}</h3>
                        <p>The darkness holds many secrets...</p>
                    </div>
                `;
                messageIndex++;
            } else {
                clearInterval(messageInterval);
            }
        }, 800);
    }

    showFinalSurprise() {
        if (!this.surpriseReveal) return;

        const finalSurprises = [
            {
                title: "💀 The Eternal Bond",
                message: "In the darkness of eternity, our souls are forever intertwined. You are my shadow, my light, my eternal love.",
                symbol: "🖤"
            },
            {
                title: "🗡️ The Warrior's Heart",
                message: "Like a blade forged in the deepest darkness, our love is unbreakable, unyielding, and eternally sharp.",
                symbol: "⚔️"
            },
            {
                title: "🌹 The Midnight Bloom",
                message: "Even in the darkest night, our love blooms like a black rose - mysterious, beautiful, and intoxicating.",
                symbol: "🌹"
            }
        ];

        const randomSurprise = finalSurprises[Math.floor(Math.random() * finalSurprises.length)];

        this.surpriseReveal.innerHTML = `
            <div class="final-surprise">
                <div class="surprise-symbol">${randomSurprise.symbol}</div>
                <h2>${randomSurprise.title}</h2>
                <p>${randomSurprise.message}</p>
                <div class="love-poem">
                    <p>"In shadows deep where secrets lie,<br>
                    Our hearts beat as one beneath the midnight sky.<br>
                    No light can break what darkness has made,<br>
                    Our love eternal, in twilight arrayed."</p>
                </div>
                <button class="surprise-again" onclick="mysteryBox.reset()">Another Mystery</button>
            </div>
        `;
    }

    reset() {
        this.revealed = false;
        if (this.surpriseReveal) {
            this.surpriseReveal.innerHTML = `
                <div class="mystery-hint">
                    <p>💀 Click the mystery box to unlock secrets of our dark romance...</p>
                </div>
            `;
        }
    }
}

// Timed Surprises
class TimedSurprises {
    constructor() {
        this.surprises = [
            {
                time: 5000,
                message: "💀 A whisper from the shadows: You are my eternal love.",
                duration: 3000
            },
            {
                time: 15000,
                message: "🖤 The darkness calls your name with love in every shadow.",
                duration: 4000
            },
            {
                time: 30000,
                message: "🌹 Like a black rose blooming in moonlight, our love defies the dawn.",
                duration: 5000
            }
        ];
        this.active = false;
    }

    init() {
        this.active = true;
        this.scheduleSurprises();
    }

    scheduleSurprises() {
        this.surprises.forEach(surprise => {
            setTimeout(() => {
                if (this.active) {
                    this.showTimedSurprise(surprise);
                }
            }, surprise.time);
        });
    }

    showTimedSurprise(surprise) {
        const surpriseElement = document.createElement('div');
        surpriseElement.className = 'timed-surprise';
        surpriseElement.innerHTML = `
            <div class="surprise-content">
                <h3>💀 A Dark Romance Surprise 💀</h3>
                <p>${surprise.message}</p>
            </div>
        `;

        // Add to page
        const activePage = document.querySelector('.page.active');
        if (activePage) {
            activePage.appendChild(surpriseElement);

            // Remove after duration
            setTimeout(() => {
                if (surpriseElement.parentNode) {
                    surpriseElement.parentNode.removeChild(surpriseElement);
                }
            }, surprise.duration);
        }
    }

    stop() {
        this.active = false;
    }
}

// Love Messages
class LoveMessages {
    constructor() {
        this.messages = [
            "💀 Every shadow reminds me of you...",
            "🖤 Your love is my favorite darkness...",
            "🗡️ You pierce my heart with beauty...",
            "🌹 Our love blooms in eternal night...",
            "💀 Together we rule the darkness...",
            "🖤 Your soul calls to mine across the void...",
            "🗡️ In your eyes I see forever...",
            "🌹 You are my midnight queen/king..."
        ];
    }

    showRandomMessage() {
        const randomMessage = this.messages[Math.floor(Math.random() * this.messages.length)];

        const messageElement = document.createElement('div');
        messageElement.className = 'floating-love-message';
        messageElement.textContent = randomMessage;

        // Add to random position on screen
        messageElement.style.position = 'fixed';
        messageElement.style.top = Math.random() * 70 + 15 + '%';
        messageElement.style.left = Math.random() * 70 + 15 + '%';
        messageElement.style.zIndex = '1000';
        messageElement.style.background = 'linear-gradient(135deg, rgba(139, 0, 0, 0.9), rgba(45, 27, 105, 0.9))';
        messageElement.style.color = '#ffd700';
        messageElement.style.padding = '10px 20px';
        messageElement.style.borderRadius = '15px';
        messageElement.style.border = '2px solid #c0c0c0';
        messageElement.style.fontFamily = "'Cinzel', serif";
        messageElement.style.fontSize = '1.1em';
        messageElement.style.boxShadow = '0 0 20px rgba(255, 215, 0, 0.5)';
        messageElement.style.animation = 'messageFade 4s ease-in-out forwards';

        document.body.appendChild(messageElement);

        // Remove after animation
        setTimeout(() => {
            if (messageElement.parentNode) {
                messageElement.parentNode.removeChild(messageElement);
            }
        }, 4000);
    }
}

// Initialize surprises
let mysteryBox;
let timedSurprises;
let loveMessages;

function initSurprises() {
    mysteryBox = new MysteryBox();
    mysteryBox.init();

    timedSurprises = new TimedSurprises();
    timedSurprises.init();

    loveMessages = new LoveMessages();

    // Show random love message every 20 seconds
    setInterval(() => {
        loveMessages.showRandomMessage();
    }, 20000);
}

// Make functions global
window.initSurprises = initSurprises;
window.MysteryBox = MysteryBox;
window.TimedSurprises = TimedSurprises;
window.LoveMessages = LoveMessages;
