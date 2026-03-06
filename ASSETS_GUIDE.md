# Asset Preparation Guide

This guide helps you prepare and optimize all resources for the greeting card.

## 📹 Video Background

### Specifications
- **Format**: MP4 (H.264 codec) or WebM
- **Resolution**: 1080p (1920×1080) or higher
- **Aspect Ratio**: 9:16 (vertical) or 16:9 (horizontal)
- **Frame Rate**: 30fps
- **File Size**: 2-5 MB (optimized)
- **Duration**: 15-60 seconds (will loop)

### Content Ideas
- Personal video montage of memories
- Spring flowers and nature scenes
- Sunrise/sunset over blossoms
- Custom animation with title
- Soft-focus romantic scenes

### Preparation Steps

**Using FFmpeg** (command line):
```bash
# Convert MOV to MP4 with optimization
ffmpeg -i input.mov -c:v libx264 -preset fast -crf 23 -c:a aac -b:a 128k output.mp4

# Resize to 1920×1080
ffmpeg -i input.mp4 -vf scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:\(ow-iw\)/2:\(oh-ih\)/2 output.mp4

# Create WebM version (better compression)
ffmpeg -i input.mp4 -c:v libvpx-vp9 -crf 30 -b:v 0 -c:a libopus -b:a 128k output.webm
```

**Using Online Tools**:
- cloudconvert.com - Video format conversion
- bigstorage.tools - Video compression
- ezgif.com - GIF/video tools

**Quality Check**:
- Play in browser to verify playback
- Check file size (should be < 5MB)
- Ensure all browsers load correctly

## 🎵 Background Music

### Specifications
- **Format**: MP3 or OGG (Vorbis)
- **Bitrate**: 128-192 kbps
- **Sample Rate**: 44.1 kHz
- **Duration**: 2-3 minutes (can loop)
- **Style**: Soft, instrumental, romantic
- **File Size**: 1-3 MB

### Content Sources
**Royalty-Free Sites**:
- Pixabay (pixabay.com/music)
- Pexels Music (pexels.com/music)
- Free Music Archive (freemusicarchive.org)
- Incompetech (incompetech.com)
- YouTube Audio Library (youtube.com/audiolibrary)

### Preparation Steps

**Using Audacity** (free audio editor):
1. Open music file
2. Select > All
3. Effect > Normalize (set to -14dB)
4. Export > as MP3

**Using FFmpeg**:
```bash
# Convert to MP3 with normalization
ffmpeg -i input.wav -af "loudnorm" -b:a 128k output.mp3

# Extract audio from video
ffmpeg -i input.mp4 -q:a 9 -n output.mp3
```

**Quality Check**:
- Play in browser using audio controls
- Check for pops/clicks
- Verify volume levels
- Ensure smooth loop point (if looping)

## 🖼️ Decorative Watercolor Images

### Specifications
- **Format**: PNG with transparency
- **Resolution**: 300-500 PPI for web
- **Color Mode**: RGBA (with alpha/transparency)
- **Max Dimensions**: 1024×1024 pixels
- **File Size**: < 500KB per image

### Image Requirements

#### 1. **Left Flower** (`flower-left.png`)
- Size: 120-150 px
- Style: Single watercolor flower
- Placement: Bottom-left area
- Transparency: Edges should fade

#### 2. **Right Flower** (`flower-right.png`)
- Size: 100-120 px
- Style: Different flower variety
- Placement: Top-right area
- Transparency: Soft blended edges

#### 3. **Bouquet** (`bouquet.png`)
- Size: 150-200 px
- Style: Multiple flowers with stems
- Placement: Bottom-right area
- Transparency: Graceful arrangement

### Watercolor Style Tips
- Use soft brush splashes
- Blend colors smoothly
- Add paper texture (subtle)
- Keep transparency gradients
- Avoid hard edges

### Creation Tools

**Photoshop**:
1. Create new transparent document (500×500px, 300 PPI)
2. Use watercolor brush presets
3. Paint with soft colors and blends
4. Export as PNG-24 with transparency

**Procreate** (iPad):
1. Set canvas to RGB, transparency enabled
2. Use watercolor brushes
3. Export directly as PNG

**GIMP** (free):
1. File > New (transparent background)
2. Use Gfig or paintbrush with reduced opacity
3. Layer > Transparency > Remove Alpha Channel (inverted)
4. File > Export As (PNG)

**Online Watercolor**:
- Pixlr (pixlr.com) - Free browser-based editor
- Photopea (photopea.com) - Photoshop-like editor
- Autodesk Sketchbook (mobile/desktop)

### Optimization

**Using ImageOptim** (Mac):
1. Open image
2. Auto-compress with quality slider

**Using TinyPNG** (online):
```
tinypng.com/upload -> Select file -> Download
```

**Using ImageMagick**:
```bash
convert flower.png -quality 85 -colors 256 -alpha on flower-optimized.png
```

**Convert to WebP** (better compression):
```bash
cwebp -q 80 flower.png -o flower.webp
```

Then update HTML to use WebP with PNG fallback:
```html
<picture>
    <source srcset="flower.webp" type="image/webp">
    <img src="flower.png" alt="Flower">
</picture>
```

## 📋 File Organization

After preparation, organize files like this:

```
assets/
├── video/
│   ├── bg-video.mp4        [2-5 MB]
│   └── bg-video.webm       [1-3 MB, optional]
├── audio/
│   └── bgm.mp3             [1-3 MB]
├── images/
│   ├── flower-left.png     [< 200 KB]
│   ├── flower-right.png    [< 200 KB]
│   └── bouquet.png         [< 200 KB]
└── models/
    └── (3D models if adding later)
```

## ✅ Pre-Launch Checklist

- [ ] Video plays smoothly in Chrome, Firefox, Safari
- [ ] Audio plays after user interaction
- [ ] All PNG images visible with transparency
- [ ] Total file size < 12 MB
- [ ] Mobile preview works on phone
- [ ] Sound doesn't auto-play before user action
- [ ] Greeting text personalizes correctly
- [ ] Confetti effect works on click
- [ ] 3D petals animate smoothly
- [ ] Share button functions properly

## 🔧 Troubleshooting Assets

### Video Issues
**Problem**: Video doesn't load
- **Solution**: Check file format, try MP4 format
- **Check**: Open video directly in browser tab

**Problem**: Video stutters/lags
- **Solution**: Reduce bitrate, check file size
- **Optimize**: Use lower resolution or reduce frame rate

### Audio Issues
**Problem**: Sound won't play
- **Solution**: Ensure user interaction before play
- **Check**: Verify browser autoplay policies

**Problem**: Audio has clicks/pops
- **Solution**: Use audio editor to normalize and smooth
- **Re-export**: Save as 44.1kHz MP3

### Image Issues
**Problem**: Transparency not working
- **Solution**: Ensure PNG format with alpha channel
- **Check**: File mode should be RGBA not RGB

**Problem**: Images look pixelated
- **Solution**: Export at higher resolution
- **Resize**: Use CSS to scale proportionally

## 💡 Performance Tips

1. **Video Format**: Provide both MP4 and WebM
   - Chrome prefers WebM (smaller)
   - Safari requires MP4

2. **Progressive Loading**:
   - Video loads in background
   - Audio loads lazily
   - Images display immediately

3. **Network Optimization**:
   - GZIP compression enabled
   - CDN recommended for production
   - Consider caching headers

4. **Device Optimization**:
   - Mobile: Smaller video resolution
   - Tablet: Medium quality
   - Desktop: High quality

## 📱 Mobile Considerations

- Video should work on both iOS and Android
- Audio requires `playsinline` attribute
- Tap gestures work instead of hover
- Reduced particle count on mobile (automatic)

---

**Need help?** Check the main README.md for additional guidance.
