class VanishingPoem {
    constructor() {
        this.poemContainer = document.getElementById('poemContainer');
        this.lastMoveTime = Date.now();
        this.fadeTimeout = null;
        this.isVisible = false; // Start invisible
        this.fadeDelay = 800; // Faster response: 0.8 seconds
        this.movementThreshold = 10; // Minimum movement to count
        this.lastX = 0;
        this.lastY = 0;
        
        this.init();
    }
    
    init() {
        // Start with poem hidden
        this.hidePoemImmediately();
        
        // Track mouse movement
        document.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        
        // Track touch movement for mobile
        document.addEventListener('touchmove', (e) => {
            e.preventDefault();
            if (e.touches[0]) {
                this.handleMouseMove(e.touches[0]);
            }
        }, { passive: false });
        
        // Also track on touch start
        document.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.showPoem();
        }, { passive: false });
        
        // Initialize fade check
        this.startFadeCheck();
        
        // Add click to show (for testing)
        document.addEventListener('click', () => this.showPoem());
    }
    
    handleMouseMove(e) {
        const currentX = e.clientX;
        const currentY = e.clientY;
        
        // Check if movement is significant enough
        const distance = Math.sqrt(
            Math.pow(currentX - this.lastX, 2) + 
            Math.pow(currentY - this.lastY, 2)
        );
        
        if (distance > this.movementThreshold) {
            this.lastX = currentX;
            this.lastY = currentY;
            this.lastMoveTime = Date.now();
            
            // Show poem if it's hidden
            if (!this.isVisible) {
                this.showPoem();
            }
            
            // Clear any pending fade timeout
            if (this.fadeTimeout) {
                clearTimeout(this.fadeTimeout);
            }
        }
    }
    
    showPoem() {
        this.poemContainer.classList.add('visible');
        this.poemContainer.classList.remove('fade-out');
        this.isVisible = true;
    }
    
    hidePoem() {
        this.poemContainer.classList.remove('visible');
        this.poemContainer.classList.add('fade-out');
        this.isVisible = false;
    }
    
    hidePoemImmediately() {
        this.poemContainer.classList.remove('visible');
        this.poemContainer.style.opacity = '0';
        this.poemContainer.classList.remove('fade-out');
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
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    const poem = new VanishingPoem();
    
    // Add page load animation
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 1s';
        document.body.style.opacity = '1';
    }, 100);
    
    // Prevent right-click menu
    document.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        return false;
    });
    
    // Add keyboard shortcut to show poem (Spacebar)
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space') {
            poem.showPoem();
            poem.lastMoveTime = Date.now();
        }
    });
});

// Optional: Add a simple cursor dot
document.addEventListener('DOMContentLoaded', () => {
    const cursor = document.createElement('div');
    cursor.className = 'cursor-dot';
    document.body.appendChild(cursor);
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = `${e.clientX - 4}px`;
        cursor.style.top = `${e.clientY - 4}px`;
    });
    
    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
    });
    
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
    });
});