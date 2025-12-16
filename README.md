# Scaler Landing Page Prototype

A static landing page prototype for Scaler, India's tech upskilling platform. Built with vanilla HTML5, CSS3, and JavaScript - no frameworks, no build tools.

## Features

- 13 interactive JavaScript modules
- Grayscale/color mode toggle with localStorage persistence
- Mobile-responsive design (992px breakpoint)
- Auto-playing carousels with keyboard navigation
- Smooth scroll animations with Intersection Observer
- Form validation with real-time feedback
- Community and YouTube content carousels

## Local Development

### Option 1: Direct Browser Opening
```bash
open index.html
```

### Option 2: Python HTTP Server
```bash
python3 -m http.server 8000
# Visit http://localhost:8000
```

### Option 3: Node.js with serve
```bash
npm install
npm run dev
# Visit http://localhost:3000
```

## Deployment

### Railway
This project is configured for Railway deployment:

1. Push to GitHub
2. Connect repository to Railway
3. Railway will auto-detect and deploy using `railway.toml` configuration
4. Environment variables: None required (static site)

The app will be available at your Railway-provided URL.

### Manual Deploy
```bash
npm install
npm start
# Runs on PORT environment variable (default: 3000)
```

## Project Structure

- **index.html** (2,076 lines) - Main HTML with all content
- **styles.css** (3,538 lines) - All styling, animations, and responsive design
- **script.js** (851 lines) - 13 initialization modules
- **CLAUDE.md** - Comprehensive documentation for future development
- **PRD.tex** - Product requirements document

## Architecture

See [CLAUDE.md](CLAUDE.md) for detailed architecture documentation including:
- JavaScript module system (10 DOM modules + 3 standalone)
- Core modules explanation with line references
- Design system and CSS variables
- Modification guidelines

## Browser Compatibility

Requires modern browser support for:
- ES6+ JavaScript
- CSS Grid and Flexbox
- Intersection Observer API
- Smooth scroll behavior

## License

MIT
