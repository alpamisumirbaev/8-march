# 🎨 Customization Examples

Copy and paste these examples to customize your greeting card further.

## 1. Change Color Theme

### Pink & Gold Theme (Default)
Already set in `css/styles.css`:
```css
.greeting-title {
    color: #d946a6;
}

.greeting-text {
    border: 1px solid rgba(217, 70, 166, 0.3);
    box-shadow: 0 8px 32px rgba(217, 70, 166, 0.15);
}

.audio-btn {
    background: rgba(217, 70, 166, 0.8);
}
```

### Purple & Lavender Theme
Replace in `css/styles.css`:
```css
.greeting-title {
    color: #7c3aed;  /* Purple */
}

.recipient-name {
    color: #a78bfa;  /* Light purple */
    text-decoration: underline wavy #c084fc;
}

.audio-btn {
    background: rgba(124, 58, 237, 0.8);
}
```

### Blue & Cyan Theme
```css
.greeting-title {
    color: #06b6d4;  /* Cyan */
}

.recipient-name {
    color: #0ea5e9;  /* Blue */
    text-decoration: underline wavy #06b6d4;
}

.audio-btn {
    background: rgba(6, 182, 212, 0.8);
}
```

### Red & Crimson Theme
```css
.greeting-title {
    color: #dc2626;  /* Bright red */
}

.recipient-name {
    color: #ef4444;  /* Light red */
    text-decoration: underline wavy #fbbf24;
}

.audio-btn {
    background: rgba(220, 38, 38, 0.8);
}
```

## 2. Change Greeting Messages

Edit in `main.html`:

### Romantic Message
```html
<h1 id="greeting-title" class="greeting-title">
    С 8 Марта,
    <span id="recipient-name" class="recipient-name">Моя любимая!</span>
</h1>

<p id="greeting-message" class="greeting-message">
    На свете ты – волшебство, и красота, и свет,
    С днем женщины желаю – вечно так блистать в ответ! 💖
</p>
```

### Playful & Fun
```html
<h1 id="greeting-title" class="greeting-title">
    Поздравляю,
    <span id="recipient-name" class="recipient-name">королева!</span>
</h1>

<p id="greeting-message" class="greeting-message">
    Ты просто королева красоты, ума и добра!
    Пусть каждый день приносит улыбки и цветы! 🌹✨
</p>
```

### Professional & Elegant
```html
<h1 id="greeting-title" class="greeting-title">
    С днем 8 марта,
    <span id="recipient-name" class="recipient-name">драгоценная!</span>
</h1>

<p id="greeting-message" class="greeting-message">
    Здоровья, счастья и успехов вам в этот чудесный день!
    Спасибо за вашу красоту и вдохновение! 🌸
</p>
```

### Short & Sweet
```html
<h1 id="greeting-title" class="greeting-title">
    Любимая!
</h1>

<p id="greeting-message" class="greeting-message">
    Спасибо, что ты есть. С 8 Марта! 💐
</p>
```

## 3. Custom Fonts

Add to `css/styles.css`:

### Beautiful Cursive
```css
@import url('https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap');

.greeting-title {
    font-family: 'Great Vibes', cursive;
    font-weight: 400;
    font-size: 64px;
    letter-spacing: 2px;
}
```

### Modern Elegant
```css
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&display=swap');

.greeting-title {
    font-family: 'Playfair Display', serif;
    font-weight: 700;
    font-size: 52px;
}
```

### Playful & Fun
```css
@import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@600&display=swap');

.greeting-title {
    font-family: 'Fredoka', sans-serif;
    font-weight: 600;
    font-size: 48px;
}
```

### Romantic Script
```css
@import url('https://fonts.googleapis.com/css2?family=Covered+By+Your+Grace&display=swap');

.greeting-title {
    font-family: 'Covered By Your Grace', cursive;
    font-size: 56px;
    line-height: 1.8;
}
```

**Browse more fonts**: https://fonts.google.com/

## 4. Animation Speed Changes

Edit in `js/animations.js`, function `playIntro()`:

### Faster Animation
```javascript
class AppAnimations {
    playIntro() {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.fromTo(this.greetingContainer,
            { scale: 0.8, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.5 },  // Reduced from 1.2
            0
        )
        .fromTo(this.greetingTitle,
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.3 },  // Reduced from 0.8
            0.1  // Reduced stagger
        );
    }
}
```

### Slower, More Dramatic
```javascript
tl.fromTo(this.greetingContainer,
    { scale: 0.5, opacity: 0 },  // Start smaller
    { scale: 1, opacity: 1, duration: 2.5, ease: "elastic.out(1, 0.5)" },
    0
)
```

### Bounce Effect
```javascript
tl.fromTo(this.greetingTitle,
    { y: 50, opacity: 0 },
    { y: 0, opacity: 1, duration: 1, ease: "bounce.out" },
    0.2
)
```

## 5. Confetti Customization

Edit in `js/confetti.js`:

### More Particles
```javascript
trigger(event = null) {
    confetti({
        particleCount: 200,  // Increased from 80
        angle: 90,
        spread: 100,
        // ... rest of config
    });
}
```

### Different Colors
```javascript
this.themeColors = [
    '#FF1493',  // Deep pink
    '#FFB6C1',  // Light pink
    '#FFC0CB',  // Pink
    '#FF69B4',  // Hot pink
    '#FFFFFF'   // White
];
```

### Falling Snow Effect
```javascript
confetti({
    particleCount: 50,
    angle: 90,
    spread: 180,
    gravity: 0.1,  // Slower fall
    spread: 360,
    origin: { x: Math.random(), y: -0.1 }
});
```

## 6. Add Video Background Variations

### YouTube Embed
```html
<!-- In main.html, replace video element -->
<iframe 
    id="bgVideo" 
    class="bg-video"
    src="https://www.youtube.com/embed/VIDEO_ID?autoplay=1&mute=1&loop=1&playlist=VIDEO_ID" 
    allow="autoplay"
    style="width:100%; height:100%; border:none;">
</iframe>
```

### Gradient Fallback
```css
.bg-video {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### Image Background
```html
<div id="bgVideo" class="bg-video" style="background-image: url('assets/images/background.jpg'); background-size: cover; background-attachment: fixed;"></div>
```

## 7. Add Sound Effects

Add to `js/audio.js`:

```javascript
// Add click sound
this.clickSound = new Howl({
    src: ['assets/audio/click.mp3'],
    volume: 0.3
});

// Play on confetti trigger
document.addEventListener('click', () => {
    this.clickSound.play();
});
```

## 8. Enhanced Text Effects

Add to `js/animations.js`:

### Typewriter Effect
```javascript
typewriterEffect(element, text) {
    if (!element) return;
    
    const letters = text.split('');
    element.innerHTML = '';
    
    letters.forEach((letter, index) => {
        setTimeout(() => {
            element.innerHTML += letter;
        }, index * 100);
    });
}
```

Use it:
```javascript
window.addEventListener('preloaderDone', () => {
    animations.playIntro();
    animations.typewriterEffect(
        document.getElementById('greeting-title'),
        'С 8 Марта! 🌸'
    );
});
```

### Letter Spacing Animation
```javascript
gsap.to('.greeting-title', {
    letterSpacing: 5,
    duration: 2,
    ease: "power2.inOut"
});
```

## 9. Multiple Greetings (Random)

Edit `main.html` and add to greeting container:

```javascript
// In js/main.js
const greetings = [
    { title: 'С 8 Марта,', message: 'Желаю добра и радости!' },
    { title: 'Поздравляю,', message: 'Ты прекрасная и сильная женщина!' },
    { title: 'Мои лучшие пожелания,', message: 'На самый волшебный день в году!' }
];

const random = greetings[Math.floor(Math.random() * greetings.length)];
document.getElementById('greeting-title').textContent = random.title;
document.getElementById('greeting-message').textContent = random.message;
```

## 10. Mobile-Specific Customizations

Add to `css/styles.css`:

### Larger Touch Targets on Mobile
```css
@media (max-width: 768px) {
    .audio-btn,
    .share-btn {
        width: 60px;  /* Increased from 50px */
        height: 60px;
    }
}
```

### Hide Decorative Elements on Small Screens
```css
@media (max-width: 480px) {
    .flower {
        display: none !important;
    }
}
```

### Stack Elements Vertically
```css
@media (max-width: 600px) {
    .greeting-text {
        margin: 0 auto;
        width: 100%;
    }
}
```

## 11. Dark Mode Support

Add to `css/styles.css`:

```css
@media (prefers-color-scheme: dark) {
    body {
        background: #1a1a2e;
        color: #fff;
    }
    
    .greeting-text {
        background: rgba(255, 255, 255, 0.05);
        border-color: rgba(217, 70, 166, 0.2);
    }
    
    .greeting-title {
        color: #ff69b4;
    }
}
```

## 12. Accessibility Improvements

Add to `main.html`:

```html
<!-- Add ARIA labels -->
<button id="audio-btn" class="audio-btn" 
    title="Включить/выключить звук"
    aria-label="Кнопка управления аудио"
    aria-pressed="false">
    <!-- SVG icon -->
</button>

<!-- Add skip to main content -->
<a href="#greeting-container" style="font-size:0; position:absolute;">
    Перейти к основному содержанию
</a>
```

---

## 🎯 Combine Examples

You can combine multiple customizations:

```javascript
// Dark mode + faster animations + custom font
// + larger buttons = unique personalized greeting!
```

**Need more ideas?** Check:
- Google Fonts: https://fonts.google.com
- Color Picker: https://www.colorpicker.com
- GSAP Easing: https://gsap.com/docs/v3/Eases
- Canvas Confetti Options: https://github.com/catdad/canvas-confetti

---

Made with 💖 for creative celebrations!
