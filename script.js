class VanishingPoem {
    constructor() {
        this.poemContainer = document.getElementById('poemContainer');
        this.lastMoveTime = Date.now();
        this.fadeTimeout = null;
        this.isVisible = true;
        this.fadeDelay = 1500; // 1.5 seconds before fading
        this.trailTimeout = null;
        this.trails = [];
        
        this.init();
    }
    
    init() {
        // Track mouse movement
        document.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        
        // Track touch movement for mobile
        document.addEventListener('touchmove', (e) => {
            e.preventDefault();
            this.handleMouseMove(e.touches[0]);
        });
        
        // Create cursor trail effect
        this.createCursorTrail();
        
        // Initialize fade check
        this.startFadeCheck();
    }
    
    handleMouseMove(e) {
        // Update last movement time
        this.lastMoveTime = Date.now();
        
        // Show poem if it's hidden
        if (!this.isVisible) {
            this.showPoem();
        }
        
        // Create visual feedback at cursor position
        this.createTrail(e.clientX, e.clientY);
    }
    
    showPoem() {
        this.poemContainer.classList.remove('fade-out');
        this.isVisible = true;
    }
    
    hidePoem() {
        this.poemContainer.classList.add('fade-out');
        this.isVisible = false;
    }
    
    startFadeCheck() {
        const checkFade = () => {
            const currentTime = Date.now();
            const timeSinceMove = currentTime - this.lastMoveTime;
            
            if (timeSinceMove > this.fadeDelay && this.isVisible) {
                this.hidePoem();
            }
            
            requestAnimationFrame(checkFade);
        };
        
        checkFade();
    }
    
    createCursorTrail() {
        // Create multiple trail elements
        for (let i = 0; i < 5; i++) {
            const trail = document.createElement('div');
            trail.className = 'cursor-trail';
            trail.style.opacity = '0';
            document.body.appendChild(trail);
            this.trails.push({
                element: trail,
                x: 0,
                y: 0,
                timer: null
            });
        }
    }
    
    createTrail(x, y) {
        // Find an available trail element
        const trail = this.trails.find(t => parseFloat(t.element.style.opacity) === 0);
        
        if (trail) {
            // Position the trail
            trail.element.style.left = `${x - 3}px`;
            trail.element.style.top = `${y - 3}px`;
            trail.element.style.opacity = '0.8';
            
            // Fade out the trail
            clearTimeout(trail.timer);
            trail.timer = setTimeout(() => {
                trail.element.style.opacity = '0';
            }, 300);
        }
    }
    
    // Add some random poem lines for variety
    static getRandomPoemLines() {
        const poemLines = [
            "The silent whisper of the night,",
            "A fleeting shadow in the light,",
            "Where dreams and waking moments meet,",
            "And heartbeats find their rhythm's beat.",
            
            "Beneath the moon's pale silver gaze,",
            "Through autumn's mist and summer haze,",
            "The stories that the stars have known,",
            "In whispered winds are softly sown.",
            
            "Each tear that falls from heaven's eyes,",
            "A secret that the cloud belies,",
            "On petals of the morning dew,",
            "A world begins, completely new.",
            
            "The ocean's deep and restless sigh,",
            "As waves beneath the seagulls fly,",
            "Carries echoes of the shore,",
            "And promises of evermore.",
            
            "In stillness, movement finds its birth,",
            "The quietest voice upon the earth,",
            "Speaks volumes in the space between,",
            "What is heard and what is seen."
        ];
        
        return poemLines;
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    const poem = new VanishingPoem();
    
    // Optional: Change poem text randomly on click
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('stanza') || e.target.tagName === 'P') {
            const stanzas = document.querySelectorAll('.stanza p');
            const lines = VanishingPoem.getRandomPoemLines();
            
            stanzas.forEach((p, index) => {
                if (lines[index]) {
                    p.textContent = lines[index];
                }
            });
        }
    });
    
    // Add page load animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 2s';
        document.body.style.opacity = '1';
    }, 100);
});

// Prevent right-click menu
document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    return false;
});