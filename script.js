class VanishingPoem {
    constructor() {
        this.poemContainer = document.getElementById('poemContainer');
        this.lastMoveTime = Date.now();
        this.fadeTimeout = null;
        this.isVisible = false; // Start hidden
        this.fadeDelay = 100; // Show IMMEDIATELY when moving
        this.hideDelay = 300; // Hide after 300ms of no movement
        this.lastX = 0;
        this.lastY = 0;
        this.movementThreshold = 3; // Very sensitive
        
        this.init();
    }
    
    init() {
        // Start completely hidden
        this.hidePoemImmediately();
        
        // Track ALL movement aggressively
        document.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        document.addEventListener('mousemove', (e) => this.handleMouseMove(e), true); // Capture phase
        
        // Touch support
        document.addEventListener('touchmove', (e) => {
            e.preventDefault();
            if (e.touches[0]) {
                this.handleMouseMove(e.touches[0]);
            }
        }, { passive: false });
        
        document.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.showPoem();
            this.lastMoveTime = Date.now();
        }, { passive: false });
        
        // Start monitoring
        this.startHideMonitor();
        
        // Show on any click
        document.addEventListener('click', () => {
            this.showPoem();
            this.lastMoveTime = Date.now();
        });
    }
    
    handleMouseMove(e) {
        const currentX = e.clientX;
        const currentY = e.clientY;
        
        // Always update time on ANY movement
        this.lastMoveTime = Date.now();
        
        // Show poem immediately if not visible
        if (!this.isVisible) {
            this.showPoem();
        }
        
        // Clear any pending hide timeout
        if (this.fadeTimeout) {
            clearTimeout(this.fadeTimeout);
        }
        
        // Set new timeout to hide after stillness
        this.fadeTimeout = setTimeout(() => {
            if (this.isVisible) {
                this.hidePoem();
            }
        }, this.hideDelay);
        
        this.lastX = currentX;
        this.lastY = currentY;
    }
    
    showPoem() {
        this.poemContainer.classList.add('visible');
        this.poemContainer.style.opacity = '1';
        this.isVisible = true;
    }
    
    hidePoem() {
        this.poemContainer.classList.remove('visible');
        this.poemContainer.style.opacity = '0';
        this.isVisible = false;
    }
    
    hidePoemImmediately() {
        this.poemContainer.classList.remove('visible');
        this.poemContainer.style.opacity = '0';
        this.poemContainer.style.transition = 'opacity 0.2s';
        this.isVisible = false;
    }
    
    startHideMonitor() {
        // Continuous check for stillness
        const checkStillness = () => {
            const currentTime = Date.now();
            const timeSinceMove = currentTime - this.lastMoveTime;
            
            // Hide if no movement for hideDelay
            if (timeSinceMove > this.hideDelay && this.isVisible) {
                this.hidePoem();
            }
            
            requestAnimationFrame(checkStillness);
        };
        
        checkStillness();
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    const poem = new VanishingPoem();
    
    // Smooth page load
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s';
        document.body.style.opacity = '1';
    }, 100);
    
    // Add keyboard controls
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space' || e.key === ' ') {
            poem.showPoem();
            poem.lastMoveTime = Date.now();
            setTimeout(() => poem.hidePoem(), 1000);
        }
    });
    
    // Simple cursor dot
    const cursor = document.createElement('div');
    cursor.className = 'cursor-dot';
    document.body.appendChild(cursor);
    
    let cursorVisible = false;
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = `${e.clientX - 3}px`;
        cursor.style.top = `${e.clientY - 3}px`;
        
        if (!cursorVisible) {
            cursor.style.opacity = '1';
            cursorVisible = true;
        }
    });
    
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
        cursorVisible = false;
    });
});

// Prevent context menu
document.addEventListener('contextmenu', (e) => e.preventDefault());