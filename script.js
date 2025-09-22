// Dark Romance Page Navigation System

let currentPage = 1;
const totalPages = 5;
let backgroundMusic = document.getElementById('background-music');

// Initialize the website
document.addEventListener('DOMContentLoaded', function() {
    // Start background music
    if (backgroundMusic) {
        backgroundMusic.play().catch(e => {
            console.log('Audio autoplay blocked, user interaction required');
        });
    }

    // Show first page
    showPage(1);

    // Update progress bar
    updateProgress();

    // Add keyboard navigation
    document.addEventListener('keydown', handleKeyboardNavigation);
});

// Page navigation functions
function nextPage() {
    if (currentPage < totalPages) {
        hidePage(currentPage);
        currentPage++;
        showPage(currentPage);
        updateProgress();
    }
}

function prevPage() {
    if (currentPage > 1) {
        hidePage(currentPage);
        currentPage--;
        showPage(currentPage);
        updateProgress();
    }
}

function showPage(pageNumber) {
    const page = document.getElementById(`page-${pageNumber}`);
    if (page) {
        // Add entrance animation
        page.style.display = 'flex';
        page.style.opacity = '0';
        page.style.transform = 'translateY(50px)';

        // Trigger reflow
        page.offsetHeight;

        // Animate in
        setTimeout(() => {
            page.classList.add('active');
        }, 50);
    }
}

function hidePage(pageNumber) {
    const page = document.getElementById(`page-${pageNumber}`);
    if (page) {
        page.classList.remove('active');

        // Add exit animation
        setTimeout(() => {
            page.style.display = 'none';
        }, 1000);
    }
}

function updateProgress() {
    const progressFill = document.querySelector('.progress-fill');
    const progressText = document.querySelector('.progress-text');

    if (progressFill && progressText) {
        const progress = (currentPage / totalPages) * 100;
        progressFill.style.width = progress + '%';
        progressText.textContent = `${currentPage} / ${totalPages}`;
    }
}

// Keyboard navigation
function handleKeyboardNavigation(e) {
    switch(e.key) {
        case 'ArrowRight':
        case ' ':
            e.preventDefault();
            nextPage();
            break;
        case 'ArrowLeft':
            e.preventDefault();
            prevPage();
            break;
        case 'Enter':
            e.preventDefault();
            if (currentPage === 1) {
                nextPage();
            }
            break;
    }
}

// Make functions global for HTML onclick handlers
window.nextPage = nextPage;
window.prevPage = prevPage;
window.showPage = showPage;
window.hidePage = hidePage;
window.updateProgress = updateProgress;
