# 🚀 Quick Start Guide

Get the greeting card running in less than 5 minutes!

## Step 1: Simple Test (No Assets Needed)

The card works perfectly fine without video, audio, and images for testing!

1. **Open `main.html` in your browser**
   - Just double-click the file or drag it into your browser
   - No server needed!

2. **What you'll see**:
   - Beautiful preloader animation (2 seconds)
   - Main greeting appears with personalization
   - 3D floating petals animate
   - Click anywhere for confetti effects
   - Control buttons on the right

3. **Test interactions**:
   - Click on the page → Petal confetti appears
   - Hover over the control buttons → They glow
   - Share button → Copies link to clipboard
   - Audio button → Ready (no sound file added yet)
   - Wish button → Triggers special confetti

## Step 2: Add Placeholder Assets (Optional)

To complete the look, add placeholder files:

### Option A: Use Online Placeholder Services

No need to create files! The code handles missing assets gracefully.

### Option B: Create Simple Placeholder Files

**For video** (`assets/video/bg-video.mp4`):
```bash
# Create minimal valid MP4 using ffmpeg
ffmpeg -f lavfi -i color=c=FFB6D9:s=1080x1920:d=5 -f lavfi -i sine=f=440:d=5 -pix_fmt yuv420p output.mp4
```

**For audio** (`assets/audio/bgm.mp3`):
- Download from Pixabay: https://pixabay.com/music/
- Or use any royalty-free music (minimum 30 seconds)

**For images** (`assets/images/*.png`):
- Use simple colored PNG images
- Any flower-like transparent PNGs work
- Or leave blank - page still displays beautifully

## Step 3: Customize the Greeting

### Quick Edit

1. Open `main.html` in a text editor
2. Find these lines (around line 53):
   ```html
   <h1 id="greeting-title" class="greeting-title">
       С 8 Марта, 
       <span id="recipient-name" class="recipient-name">красивая!</span>
   </h1>
   ```

3. Change "красивая!" to the recipient's name:
   ```html
   <span id="recipient-name" class="recipient-name">Катерина!</span>
   ```

4. Save and refresh browser

### Or Use URL Parameter

No file editing needed!

```
main.html?name=Katerina
```

becomes:

```
С 8 Марта, Katerina!
```

## Step 4: Customize Colors

Edit `css/styles.css` to match any color scheme:

```css
/* Find this section (around line 150) */
.greeting-title {
    color: #d946a6;  /* Change pink to any color */
}

.greeting-text {
    background: rgba(255, 255, 255, 0.1);  /* Adjust transparency */
}
```

### Quick Color Palette Options

**Romantic Pink**:
```css
--primary: #d946a6;
--secondary: #ec4899;
--accent: #fbbf24;
```

**Elegant Purple**:
```css
--primary: #9333ea;
--secondary: #c084fc;
--accent: #fbbf24;
```

**Soft Blue**:
```css
--primary: #0ea5e9;
--secondary: #38bdf8;
--accent: #fbbf24;
```

## Step 5: Share Your Creation

### Local Testing
```bash
cd 8-march
python -m http.server 8000
```
Then open: `http://localhost:8000/main.html`

### Deploy Online
1. **GitHub Pages** (free):
   - Push to GitHub repo
   - Enable Pages in settings
   - Visit `yourusername.github.io/8-march`

2. **Netlify** (free):
   - Drag folder to netlify.com
   - Get instant live URL

3. **Vercel** (free):
   - Deploy from GitHub
   - Automatic updates

4. **Any Web Host**:
   - Upload all files via FTP/SFTP
   - Keep folder structure intact

## 🎨 Personalization Ideas

### Add Her Favorite Color
Change the primary color in `css/styles.css`:
```css
.greeting-title {
    color: #your-color-here;
}
```

Use: https://www.colorpicker.com/

### Change the Message
Edit in `main.html`:
```html
<p id="greeting-message" class="greeting-message">
    Your custom message here ✨
</p>
```

### Add YouTube Video as Background
Replace video src in `main.html`:
```html
<video id="bgVideo" class="bg-video" autoplay muted playsinline loop>
    <source src="https://your-video-url.mp4" type="video/mp4">
</video>
```

### Add Custom Font
In `css/styles.css` top:
```css
@import url('https://fonts.googleapis.com/css2?family=Pacifico&display=swap');

.greeting-title {
    font-family: 'Pacifico', cursive;
}
```

More fonts: https://fonts.google.com/

## 🐛 Common Issues & Fixes

### Issue: Confetti doesn't show
**Fix**: The button might be covering it. Check console for errors.
```javascript
// Open Chrome DevTools (F12) and check Console tab
```

### Issue: Text is too small on phone
**Fix**: Already handled! But if you want to adjust:
```css
@media (max-width: 480px) {
    .greeting-title {
        font-size: 28px;  /* Change this */
    }
}
```

### Issue: Video doesn't load
**Fix**: That's okay! Page still looks great without it.
- Add an MP4 file to `assets/video/bg-video.mp4`
- Or skip it - the white background is clean

### Issue: Audio doesn't play
**Fix**: Browser security requires user interaction first
- Click anywhere on page to enable audio
- Add `bgm.mp3` to `assets/audio/` folder

## 📱 Test on Different Devices

### Desktop Browser
- Just open `main.html`
- Test zoom levels: 80%, 100%, 120%

### iPhone/iPad
- Upload to a service (GitHub, Netlify, or local server)
- Safari support is excellent
- Test landscape and portrait

### Android
- Open in Chrome or new Android browser
- Works smoothly at 60fps
- Test with and without animations

## 📊 Performance Check

Open Chrome DevTools (F12):

1. **Lighthouse Tab**
   - Should show green scores
   - ~90+ performance

2. **Network Tab**
   - Video: 2-5 MB
   - Audio: 1-3 MB
   - Images: < 1 MB total
   - Scripts: < 500 KB total

3. **Performance Tab**
   - Should show 60fps
   - No jank or stuttering

## ✨ Next Steps

After getting comfortable:

1. **Add Real Assets**
   - Follow [ASSETS_GUIDE.md](ASSETS_GUIDE.md)
   - Optimize video and audio

2. **Advanced Customization**
   - Change animation timing
   - Add sound effects
   - Create custom 3D elements

3. **Deploy Production**
   - Use HTTPS
   - Set up CDN
   - Enable caching

4. **Social Sharing**
   - Test Open Graph meta tags
   - Customize preview image
   - Add to social media

## 💡 Pro Tips

- **Keyboard Shortcut**: Press `Shift+C` to trigger confetti (if browser supports)
- **Debug Mode**: Add `?debug=true` to console output
- **Local Server**: Use VS Code Live Server extension for real-time updates
- **Preview**: Share the GitHub/Netlify link with anyone instantly

## 🎁 Send It!

Once personalized:
1. Deploy to GitHub Pages or Netlify
2. Share the live URL
3. Watch her smile! 💕

---

**Questions?** Check:
- README.md - Full documentation
- ASSETS_GUIDE.md - Media optimization
- Browser console (F12) - Error messages

**Happy greeting! 🌸**
