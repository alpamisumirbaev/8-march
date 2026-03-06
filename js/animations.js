// GSAP Animations Management

class AppAnimations {
    constructor() {
        this.mainContainer = document.getElementById('main-container');
        this.greetingContainer = document.getElementById('greeting-container');
        this.greetingTitle = document.getElementById('greeting-title');
        this.greetingMessage = document.getElementById('greeting-message');
        this.gratitudeMessage = document.getElementById('gratitude-message');
        this.flowers = document.querySelectorAll('.flower');

        if (typeof gsap === 'undefined') {
            console.warn('GSAP is not loaded. Animations will not play.');
            return;
        }
    }

    playIntro() {
        if (!this.mainContainer) return;

        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        // Fade in greeting with scale
        tl.fromTo(this.greetingContainer,
            { scale: 0.8, opacity: 0 },
            { scale: 1, opacity: 1, duration: 1.2 },
            0
        )

            // Animate text
            .fromTo(this.greetingTitle,
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8 },
                0.2
            )

            .fromTo(this.greetingMessage,
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8 },
                0.5
            )

            .fromTo(this.gratitudeMessage,
                { y: 15, opacity: 0, scale: 0.95 },
                { y: 0, opacity: 1, scale: 1, duration: 1.5, ease: "power2.out" },
                1.5
            )

            // Animate flowers
            .fromTo(this.flowers,
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.1 },
                0.3
            );
    }

    playConfetti() {
        // Trigger confetti effect
        if (window.confettiInstance) {
            window.confettiInstance.trigger();
        }
    }

    showWishButton() {
        if (this.wishBtnRect) {
            gsap.to(this.wishBtnRect, {
                display: 'block',
                opacity: 1,
                duration: 0.5,
                ease: "back.out(1.5)"
            });
        }
    }

    playHeartbeat() {
        // Subtle heartbeat animation
        gsap.to(this.greetingContainer, {
            scale: 1.05,
            duration: 0.3,
            yoyo: true,
            repeat: 1,
            ease: "power1.inOut"
        });
    }

    typewriterEffect(element, text) {
        if (!element || typeof gsap === 'undefined') return;

        const letters = text.split('');
        element.innerHTML = '';

        const tl = gsap.timeline();

        letters.forEach((letter, index) => {
            tl.to({}, {
                duration: 0.05,
                onComplete: () => {
                    element.innerHTML += letter;
                }
            }, index * 0.05);
        });

        return tl;
    }
}
