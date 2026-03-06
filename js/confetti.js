// Confetti Effect Management

class ConfettiFX {
    constructor() {
        this.enabled = typeof confetti !== 'undefined';
        this.themeColors = ['#ffb6d9', '#d946a6', '#fbbf24', '#ec4899', '#ffffff'];

        if (!this.enabled) {
            console.warn('canvas-confetti is not loaded.');
            return;
        }

        window.confettiInstance = this;

        // Listen for clicks on main document
        document.addEventListener('click', (e) => this.handleClick(e));
    }

    handleClick(event) {
        // Don't fire if clicking control buttons
        if (event.target.closest('.audio-btn') ||
            event.target.closest('.share-btn') ||
            event.target.closest('.wish-btn')) {
            return;
        }

        this.trigger(event);
    }

    trigger(event = null) {
        if (!this.enabled) return;

        let x = 0.5;
        let y = 0.5;

        if (event && event.clientX) {
            x = event.clientX / window.innerWidth;
            y = event.clientY / window.innerHeight;
        }

        confetti({
            particleCount: 80,
            angle: 90,
            spread: 100,
            origin: { x: x, y: y },
            colors: this.themeColors,
            disableForReducedMotion: true,
            zIndex: 4,
            gravity: 0.8
        });
    }

    triggerCentered() {
        if (!this.enabled) return;

        confetti({
            particleCount: 120,
            angle: 90,
            spread: 180,
            origin: { x: 0.5, y: 0.5 },
            colors: this.themeColors,
            disableForReducedMotion: true,
            zIndex: 4,
            gravity: 1
        });
    }

    triggerMassive() {
        if (!this.enabled) return;

        const duration = 3000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100, colors: this.themeColors };

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            confetti(Object.assign({}, defaults, {
                particleCount,
                origin: { x: Math.random(), y: Math.random() - 0.2 }
            }));
        }, 250);
    }
}
