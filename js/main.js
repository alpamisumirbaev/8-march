// Main Application Initialization

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    const animations = new AppAnimations();
    const audioCtrl = new AudioController();
    const confettiFX = new ConfettiFX();
    const threeEnv = new ThreeEnvironment();

    // Store references globally for easy access
    window.app = {
        animations,
        audioCtrl,
        confettiFX,
        threeEnv
    };

    // Listen for preloader completion to trigger intro animation
    window.addEventListener('preloaderDone', () => {
        console.log('Preloader done, starting intro animation');
        animations.playIntro();

        // Trigger massive confetti explosion!
        if (confettiFX) {
            confettiFX.triggerMassive();
        }

        // Attempt to play music automatically
        if (audioCtrl) {
            audioCtrl.play();
        }
    });

    // Handle personalization (URL parameter "name")
    const urlParams = new URLSearchParams(window.location.search);
    const nameParam = urlParams.get('name');

    if (nameParam) {
        const recipientName = document.getElementById('recipient-name');
        if (recipientName) {
            recipientName.textContent = nameParam + '!';
        }
    }

    // Setup event listeners
    setupComplimentGenerator();
    setupVideoObserver();
    setupSlideshow();

    // Display flowers manually since their old display logic was removed
    const flowers = document.querySelectorAll('.flower');
    flowers.forEach(flower => {
        flower.style.display = 'block';
    });

    console.log('Application initialized');
});

function setupComplimentGenerator() {
    const generateBtn = document.getElementById('generate-btn');
    const complimentDisplay = document.getElementById('compliment-display');
    const compliments = [
        "Твоя улыбка освещает всё вокруг! ☀️",
        "Ты вдохновляешь на великие дела! 🦋",
        "Твоя доброта делает этот мир лучше! 🌸",
        "С тобой каждый день — праздник! 🎉",
        "В тебе столько неповторимого шарма! ✨",
        "Ты — воплощение нежности и красоты! 💖",
        "Твой смех — самая лучшая музыка! 🎵",
        "Ты невероятно талантливая! 🌟",
        "Твои глаза сияют ярче звёзд! ✨",
        "Ты просто потрясающая! 💫",
        "В тебе столько энергии и света! ☀️",
        "Ты делаешь этот мир ярче! 🌈",
        "Твоя искренность обезоруживает! 🤍",
        "Ты — настоящая королева! 👑",
        "С тобой так тепло и уютно! ☕",
        "Твоя интуиция никогда не подводит! 🔮",
        "Ты умна и очаровательна одновременно! 🤓",
        "Твое чувство стиля безупречно! 👗",
        "Ты излучаешь радость! 😊",
        "Ты умеешь находить прекрасное в мелочах! 🌸",
        "С тобой хочется проводить каждую минуту! ⏰",
        "Твое присутствие окрыляет! 🕊️",
        "Ты делаешь людей вокруг счастливее! 🥰",
        "В тебе столько грации и женственности! 💃",
        "Твое сердце полно любви! ❤️",
        "Ты — лучшее, что могло случиться! 🎁",
        "Твоему терпению можно позавидовать! 🧘‍♀️",
        "Ты такая искренняя и настоящая! 🌟",
        "Твое обаяние не знает границ! 😍",
        "Ты заставляешь верить в чудеса! ✨",
        "Ты прекрасна не только снаружи, но и внутри! 💎",
        "Твои идеи всегда гениальны! 💡",
        "Ты умеешь поддержать в любую минуту! 🤝",
        "С тобой все проблемы кажутся пустяками! 🎈",
        "Ты светишься изнутри! 🕯️",
        "Твой голос звучит как музыка! 🎶",
        "Ты умеешь мечтать и заражать этим других! 🌌",
        "Ты непредсказуемая и интересная! 🎢",
        "В тебе идеально всё! 💯",
        "Твоя улыбка может растопить лед! 🧊",
        "Ты вдохновляешь меня быть лучше! 🌱",
        "Твоя забота согревает сердце! 🧣",
        "С тобой невероятно весело! 😂",
        "Ты очень внимательная к деталям! 🔎",
        "Ты умеешь создавать уют! 🏡",
        "Твои объятия — самое безопасное место! 🤗",
        "Ты просто неповторима! 🦄",
        "В тебе гармонично сочетаются сила и нежность! ⚖️",
        "Ты — Муза! 🎨",
        "Твоему вкусу можно только восхищаться! 🥂",
        "Ты умеешь найти правильные слова! 💬",
        "С тобой хочется делиться секретами! 🤫",
        "Ты заставляешь сердце биться чаще! 💓",
        "Ты очень проницательная! 🦅",
        "Ты умеешь ценить момент! ⏳",
        "Твоя красота затмевает всё! 🌺",
        "Твои мысли поражают глубиной! 🌊",
        "С тобой не бывает скучно! 🎪",
        "Ты — лучик солнца в пасмурный день! ⛅",
        "В тебе так много страсти и огня! 🔥",
        "Ты умеешь прощать и понимать! 🕊️",
        "Твоя жизнерадостность заразительна! 😆",
        "Твой смех — лучшее лекарство от грусти! 💊",
        "Ты умеешь слушать как никто другой! 👂",
        "С тобой время летит незаметно! 🚀",
        "Ты такая смелая и решительная! 🦁",
        "В тебе есть тайна, которую хочется разгадывать! 🗝️",
        "Ты прекрасна в любой ситуации! 🎬",
        "Ты вдохновляешь верить в себя! 🧗‍♀️",
        "Ты — само очарование! 🎀",
        "С тобой мир кажется больше и интереснее! 🌍",
        "Твое тепло согревает душу! 🍵",
        "Ты понимаешь меня с полуслова! 💭",
        "Твоя грация достойна восхищения! 🦢",
        "Ты даришь надежду! 🌅",
        "С тобой хочется сворачивать горы! ⛰️",
        "Твоя чуткость поражает! 🌸",
        "Ты умеешь быть сильной, оставаясь нежной! 🛡️",
        "Твоя целеустремленность восхищает! 🎯",
        "Ты — настоящее сокровище! 🏴‍☠️",
        "Твое присутствие приносит умиротворение! 🌿",
        "Ты умеешь превращать обычный день в праздник! 🎊",
        "Ты знаешь, как поддержать и успокоить! 🧸",
        "Ты заставляешь улыбаться даже в трудные моменты! 🙃",
        "Твои кулинарные таланты (и не только) великолепны! 🧁",
        "С тобой каждое мгновение наполнено смыслом! 🌠",
        "Ты — самый светлый человек! 🕊️",
        "Твоя способность сопереживать делает тебя особенной! ❤️‍🩹",
        "Ты умеешь находить выход из любой ситуации! 🧩",
        "Ты — моя лучшая мотивация! 🚀",
        "Твоя мудрость удивляет! 🦉",
        "В твоем обществе хочется забыть обо всем на свете! 🏝️",
        "Ты — идеал во всем! 💎",
        "С тобой даже молчать приятно! 🤫",
        "Твои мечты обязательно сбудутся! 💫",
        "Ты создана для любви и счастья! 💞",
        "Твой взгляд проникает прямо в душу! 👁️",
        "Ты умеешь искренне радоваться за других! 🥂",
        "Ты — лучший пример для подражания! 🌟",
        "Твое сердце бьется в унисон со Вселенной! 🌌",
        "Ты просто КОСМОС! 🚀",
        "Твоя красота спасет мир! 🕊️",
        "Ты умница и красавица! 🎓",
        "Ты — само совершенство! 💐",
        "Твоя энергетика заряжает оптимизмом на весь день! ⚡"
    ];

    if (generateBtn && complimentDisplay) {
        generateBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const randomIndex = Math.floor(Math.random() * compliments.length);

            if (typeof gsap !== 'undefined') {
                gsap.to(complimentDisplay, {
                    opacity: 0,
                    y: -10,
                    duration: 0.2,
                    onComplete: () => {
                        complimentDisplay.textContent = compliments[randomIndex];
                        gsap.to(complimentDisplay, {
                            opacity: 1,
                            y: 0,
                            duration: 0.4,
                            ease: "back.out(1.5)"
                        });
                    }
                });
            } else {
                complimentDisplay.textContent = compliments[randomIndex];
            }

            if (typeof confetti !== 'undefined') {
                const rect = generateBtn.getBoundingClientRect();
                const x = (rect.left + rect.width / 2) / window.innerWidth;
                const y = (rect.top + rect.height / 2) / window.innerHeight;
                confetti({ particleCount: 30, spread: 40, origin: { x, y }, disableForReducedMotion: true, zIndex: 100 });
            }
        });
    }
}

function setupVideoObserver() {
    const video = document.getElementById('feature-video');
    if (!video) return;

    // Synchronize background music with video playback
    video.addEventListener('play', () => {
        if (window.app && window.app.audioCtrl) {
            window.app.audioCtrl.pause();
        }
    });

    video.addEventListener('pause', () => {
        // Resume background music only if we paused it because of the video
        if (window.app && window.app.audioCtrl) {
            window.app.audioCtrl.play();
        }
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Try to play if scrolled into view
                video.play().catch(e => console.log('Autoplay prevented:', e));
            } else {
                video.pause();
            }
        });
    }, { threshold: 0.5 }); // Ensure at least 50% of the video is visible

    observer.observe(document.getElementById('screen-video'));
}

function setupSlideshow() {
    const images = [
        "assets/images/photo_1_2026-02-21_17-02-08.jpg",
        "assets/images/photo_2_2026-02-21_17-02-08.jpg",
        "assets/images/photo_3_2026-02-21_17-02-08.jpg",
        "assets/images/photo_4_2026-02-21_17-02-08.jpg",
        "assets/images/photo_5_2026-02-21_17-02-08.jpg",
        "assets/images/photo_6_2026-02-21_17-02-08.jpg",
        "assets/images/photo_7_2026-02-21_17-02-08.jpg",
        "assets/images/photo_8_2026-02-21_17-02-08.jpg",
        "assets/images/photo_9_2026-02-21_17-02-08.jpg",
        "assets/images/photo_10_2026-02-21_17-02-08.jpg",
        "assets/images/photo_11_2026-02-21_17-02-08.jpg"
    ];

    const slideImg = document.getElementById('slideshow-img');
    const prevBtn = document.getElementById('slide-prev');
    const nextBtn = document.getElementById('slide-next');
    const dotsContainer = document.getElementById('slide-dots');

    if (!slideImg || !prevBtn || !nextBtn || !dotsContainer) return;

    let currentIndex = 0;
    let autoplayInterval;
    const AUTOPLAY_SPEED = 3000; // 3 seconds per slide

    // Create dots
    images.forEach((_, idx) => {
        const dot = document.createElement('div');
        dot.classList.add('dot');
        if (idx === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(idx));
        dotsContainer.appendChild(dot);
    });

    const updateDots = () => {
        document.querySelectorAll('.dot').forEach((dot, idx) => {
            dot.classList.toggle('active', idx === currentIndex);
        });
    };

    const goToSlide = (index) => {
        slideImg.style.opacity = 0;
        setTimeout(() => {
            currentIndex = index;
            slideImg.src = images[currentIndex];
            updateDots();
            slideImg.style.opacity = 1;
        }, 200);
        resetAutoplay();
    };

    const nextSlide = () => {
        let nextIdx = (currentIndex + 1) % images.length;
        goToSlide(nextIdx);
    };

    const prevSlide = () => {
        let nextIdx = currentIndex - 1;
        if (nextIdx < 0) nextIdx = images.length - 1;
        goToSlide(nextIdx);
    };

    const startAutoplay = () => {
        autoplayInterval = setInterval(nextSlide, AUTOPLAY_SPEED);
    };

    const resetAutoplay = () => {
        clearInterval(autoplayInterval);
        startAutoplay();
    };

    prevBtn.addEventListener('click', prevSlide);
    nextBtn.addEventListener('click', nextSlide);

    // Initial start
    startAutoplay();
}
