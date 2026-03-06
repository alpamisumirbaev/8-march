# 🌸 С 8 Марта! - Interactive Web Greeting Card

An interactive, personalized web greeting card for International Women's Day (March 8th) featuring animated 3D petals, decorative elements, and beautiful interactions.

## Features ✨

- **Preloader Animation**: Beautiful animated flower during resource loading
- **3D Floating Petals**: Dynamic particle system with parallax effect using Three.js
- **Responsive Design**: Perfect on desktop, tablet, and mobile devices
- **Interactive Elements**:
  - Click anywhere for petal confetti effect
  - Hover effects on decorative flowers
  - Parallax effect with mouse/touch movement
- **Audio Control**: Soft background music with play/pause toggle
- **Share Functionality**: Copy greeting link to share with others
- **Personalization**: Add recipient's name via URL parameter
- **Animations**: Smooth GSAP animations for text and elements
- **Performance Optimized**: 60 FPS target on most devices

## Project Structure

```
8-march/
├── main.html                 # Main HTML file
├── css/
│   └── styles.css           # All styling with responsive design
├── js/
│   ├── main.js              # Application initialization
│   ├── preloader.js         # Preloader management
│   ├── threeScene.js        # 3D scene with Three.js
│   ├── animations.js        # GSAP animations
│   ├── audio.js             # Howler.js audio management
│   └── confetti.js          # Canvas confetti effects
└── assets/
    ├── video/               # Background video files
    ├── images/              # Decorative images (watercolor style)
    ├── audio/               # Background music (bgm.mp3)
    └── models/              # 3D models (if needed)
```

## Getting Started

### 1. Setup Resources

You need to prepare and add the following files to make the card fully functional:

**Video Background** (`assets/video/bg-video.mp4`):
- Format: MP4 (H.264) or WebM
- Recommended: Vertical or square aspect ratio
- Size: Optimize for web (2-5MB)
- Content: Warm memories, spring nature, or custom video

**Background Music** (`assets/audio/bgm.mp3`):
- Format: MP3 or OGG
- Duration: 2-3 minutes or looping
- Style: Soft, instrumental, romantic
- Volume: Normalize to -14dB

**Decorative Images** (PNG with transparency):
- `assets/images/flower-left.png` - Watercolor flower (100-150px)
- `assets/images/flower-right.png` - Watercolor flower (80-120px)
- `assets/images/bouquet.png` - Decorative bouquet (120-180px)

### 2. Customize the Greeting

Edit `main.html` to personalize:

```html
<!-- Main greeting text -->
<h1 id="greeting-title" class="greeting-title">
    С 8 Марта, 
    <span id="recipient-name" class="recipient-name">красивая!</span>
</h1>

<!-- Sub-greeting message -->
<p id="greeting-message" class="greeting-message">
    Пусть каждый день дарит тебе улыбку и счастье ✨
</p>
```

### 3. Open in Browser

1. Simply open `main.html` in a modern web browser
2. Works best with:
   - Chrome/Chromium 60+
   - Firefox 55+
   - Safari 12+
   - Edge 79+

### 4. Personalization via URL

Add recipient's name to the URL:
```
file:///path/to/main.html?name=Katerina
```

The greeting will automatically change to:
```
С 8 Марта, Katerina!
```

## Customization Guide

### Change Color Theme

Edit `css/styles.css`:

```css
/* Primary colors */
--primary: #d946a6;      /* Pink */
--secondary: #ec4899;    /* Lighter pink */
--accent: #fbbf24;       /* Gold */
--light: #fff5f8;        /* Light pink background */
```

### Adjust Animation Speed

In `js/animations.js`:
```javascript
duration: 1.2  // Change duration in seconds
stagger: 0.2   // Delay between staggered animations
```

### Modify 3D Petal Count

In `js/threeScene.js`:
```javascript
getOptimalPetalCount() {
    if (window.innerWidth < 768) return 50;   // Mobile
    if (window.innerWidth < 1024) return 100; // Tablet
    return 150; // Desktop
}
```

### Customize Confetti Colors

In `js/confetti.js`:
```javascript
this.themeColors = ['#ffb6d9', '#d946a6', '#fbbf24', '#ec4899', '#ffffff'];
```

### Change Greeting Messages

In `main.html`, update:
- `#greeting-title` - Main greeting text
- `#greeting-message` - Sub-message
- Button titles in control buttons

## Dependencies

All libraries are loaded via CDN, no build process needed:

- **GSAP** 3.12.2 - Animation library
- **Three.js** r128 - 3D graphics
- **Canvas Confetti** 1.9.0 - Confetti effects
- **Howler.js** 2.2.4 - Audio management

## Browser Support

| Browser | Desktop | Mobile |
|---------|---------|--------|
| Chrome  | ✅ 60+  | ✅ Latest |
| Firefox | ✅ 55+  | ✅ Latest |
| Safari  | ✅ 12+  | ✅ 12+ |
| Edge    | ✅ 79+  | ✅ Latest |

## Performance Tips

1. **Optimize Video**: Compress to 2-5MB using ffmpeg:
   ```bash
   ffmpeg -i video.mov -c:v libx264 -crf 23 -preset fast outputs.mp4
   ```

2. **Optimize Audio**: Use bitrate 128kbps:
   ```bash
   ffmpeg -i music.wav -b:a 128k output.mp3
   ```

3. **Image Optimization**: 
   - Convert to WebP format
   - Keep max resolution 1024x1024
   - Use transparent PNG for decorations

4. **Reduce Particles on Mobile**: 
   - System automatically reduces petals on small screens
   - Safe to test with DevTools mobile emulation

## Troubleshooting

### Audio not playing
- Check browser's autoplay policy
- User interaction required (click/touch)
- Verify `bgm.mp3` file exists and is accessible

### 3D petals not showing
- Ensure WebGL is supported (check Chrome DevTools)
- Verify Three.js library loaded
- Check browser console for errors

### Confetti not showing
- Verify canvas-confetti script loaded
- Check for z-index conflicts
- Try different browser

### Video not displaying
- Test video format (MP4/WebM)
- Check resolution and aspect ratio
- Verify file path is correct

## Advanced Customization

### Add Custom Fonts

In `css/styles.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;700&display=swap');

.greeting-title {
    font-family: 'Caveat', cursive;
}
```

### Add Sound Effects

In `js/audio.js`:
```javascript
const clickSound = new Howl({
    src: ['assets/audio/click.mp3'],
    volume: 0.3
});
```

### Extend Animations

In `js/animations.js`:
```javascript
playCustomAnimation() {
    gsap.to(element, {
        duration: 1,
        y: -50,
        opacity: 1,
        ease: "power3.out"
    });
}
```

## Tips for the Perfect Greeting

1. **Choose the Right Video**: 
   - Personal memories warm the heart
   - Spring flowers convey the March 8 spirit
   - Soft-focus backgrounds work better

2. **Select Quality Music**:
   - Choose instrumental or vocal harmony
   - Avoid copyright issues (royalty-free music)
   - Volume should be gentle and not intrusive

3. **Watercolor Aesthetics**:
   - Use soft pastel colors
   - Add slight transparency
   - Blend colors naturally

4. **Personal Touch**:
   - Include inside jokes in the message
   - Use her favorite colors
   - Add meaningful quotes or poems

## License

This project is created for personal use. Please ensure all media (music, images) used comply with copyright laws or are royalty-free.

## Support

For issues or improvements, check:
1. Browser console for error messages
2. Network tab to verify all files load
3. Ensure file paths are correct
4. Test on different devices

---

Made with 💖 for March 8th celebrations!
