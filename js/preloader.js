// Preloader Management

class Preloader {
    constructor() {
        this.preloaderElement = document.getElementById('preloader');
        this.mainContainer = document.getElementById('main-container');
        this.loadingText = document.querySelector('.preloader-text');
        this.flowerSpinner = document.querySelector('.preloader-flower');
        this.openBtn = document.getElementById('open-card-btn');
        this.isFirstInteraction = true;
        this.minLoadTime = 1500;
        this.startTime = Date.now();
    }

    show() {
        if (this.preloaderElement) {
            this.preloaderElement.style.display = 'flex';
        }
    }

    hide() {
        const elapsedTime = Date.now() - this.startTime;
        const remainingTime = Math.max(0, this.minLoadTime - elapsedTime);

        setTimeout(() => {
            // Show the "Open" button instead of instantly finishing
            if (this.loadingText) this.loadingText.style.display = 'none';
            if (this.flowerSpinner) this.flowerSpinner.style.display = 'none';

            if (this.openBtn) {
                this.openBtn.style.display = 'inline-block';
                this.openBtn.addEventListener('click', () => this.executeHide());
            } else {
                this.executeHide();
            }
        }, remainingTime);
    }

    executeHide() {
        if (this.mainContainer) {
            this.mainContainer.style.display = 'block';
        }
        if (this.preloaderElement) {
            this.preloaderElement.style.opacity = '0';
            setTimeout(() => {
                this.preloaderElement.style.display = 'none';
            }, 500);
        }

        // Dispatch custom event which triggers audio & animations
        const event = new CustomEvent('preloaderDone');
        window.dispatchEvent(event);
    }

    simulateLoading() {
        // Simulate resource loading
        this.hide();
    }
}

// Initialize preloader on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPreloader);
} else {
    initPreloader();
}

function initPreloader() {
    const preloader = new Preloader();
    preloader.show();

    window.preloaderInstance = preloader;

    // Start loading after a realistic delay
    setTimeout(() => {
        preloader.simulateLoading();
    }, 1000);
}

// Also hide preloader on first user interaction (for faster experience)
document.addEventListener('click', () => {
    if (window.preloaderInstance && document.getElementById('preloader').style.display !== 'none') {
        window.preloaderInstance.simulateLoading();
    }
}, { once: true });

document.addEventListener('touchstart', () => {
    if (window.preloaderInstance && document.getElementById('preloader').style.display !== 'none') {
        window.preloaderInstance.simulateLoading();
    }
}, { once: true });
