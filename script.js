// Shared Utility Functions

// Function to create floating sparkles
function createSparkles() {
    const container = document.getElementById('sparkle-container');
    if (!container) return;

    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            const size = Math.random() * 5 + 2 + 'px';
            sparkle.style.width = size;
            sparkle.style.height = size;
            sparkle.style.left = Math.random() * 100 + 'vw';
            sparkle.style.top = Math.random() * 100 + 'vh';
            sparkle.style.setProperty('--duration', Math.random() * 3 + 2 + 's');
            
            container.appendChild(sparkle);
            
            // Remove after animation
            setTimeout(() => sparkle.remove(), 5000);
        }, i * 300);
    }
}

// Initialize sparkles on both pages
window.addEventListener('DOMContentLoaded', () => {
    setInterval(createSparkles, 3000);
    createSparkles();
});

// Smooth scroll utility
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}
