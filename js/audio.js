// Audio Management with Howler.js

class AudioController {
    constructor() {
        this.bgMusic = null;
        this.isPlaying = false;
        this.isMuted = false;

        // Initialize Howler.js audio
        if (typeof Howl !== 'undefined') {
            this.bgMusic = new Howl({
                src: ['assets/audio/Песня для жены.mp3'],
                loop: true,
                volume: 0.4,
                autoplay: true,
                html5: true, // Helps with autoplay policies and loading on mobile
                onplay: () => {
                    this.isPlaying = true;
                },
                onpause: () => {
                    this.isPlaying = false;
                }
            });
        }

        // Autoplay on first user interaction (browser policy failsafe)
        this.setupAutoplay();
    }

    setupAutoplay() {
        const handler = () => {
            if (!this.isPlaying && this.bgMusic) {
                this.play();
            }
        };

        // Some browsers require interaction, scroll often works on mobile
        const options = { once: true, passive: true };
        document.addEventListener('click', handler, options);
        document.addEventListener('touchstart', handler, options);
        document.addEventListener('scroll', handler, options);

        // Try on preloader finish as well
        window.addEventListener('preloaderDone', handler, { once: true });

        // Also try aggressive interval checking just in case (cleaned up on play)
        this.autoplayInterval = setInterval(() => {
            if (!this.isPlaying) {
                this.play();
                if (this.isPlaying) clearInterval(this.autoplayInterval);
            } else {
                clearInterval(this.autoplayInterval);
            }
        }, 1000);
    }

    play() {
        if (!this.bgMusic || this.isPlaying) return;

        this.bgMusic.play();
        this.isPlaying = true;
    }

    pause() {
        if (!this.bgMusic || !this.isPlaying) return;

        this.bgMusic.pause();
        this.isPlaying = false;
    }

    setVolume(value) {
        if (this.bgMusic) {
            this.bgMusic.volume(value);
        }
    }
}
