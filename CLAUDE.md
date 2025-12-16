# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **static landing page prototype** for Scaler, India's tech upskilling platform. Built with vanilla HTML5, CSS3, and JavaScript - no frameworks, no build tools, no npm. The site is a single-page application with sophisticated animations and interactive elements.

## Development Workflow

### Running the Project
```bash
# Option 1: Open directly in browser
open index.html

# Option 2: Use Python's built-in server (recommended for testing)
python3 -m http.server 8000
# Then visit http://localhost:8000

# Option 3: Use PHP's built-in server
php -S localhost:8000
```

### File Structure
- **[index.html](index.html)** - Main HTML document (2,076 lines) with all page content
- **[styles.css](styles.css)** - All styling (3,538 lines) including CSS variables, animations, and responsive design
- **[script.js](script.js)** - All JavaScript functionality (851 lines) with 13 initialization modules
- **[PRD.tex](PRD.tex)** - Product requirements document outlining the original design spec

Backup files (`.backup` extensions) serve as version control.

## Architecture

### JavaScript Module System

The codebase uses a **modular initialization pattern** with 10 main modules initialized on DOM load + 3 standalone features:

```javascript
// Main initialization sequence (script.js:5-18)
document.addEventListener('DOMContentLoaded', function() {
    initNavbar();              // Fixed nav with scroll behavior
    initScrollAnimations();    // Intersection Observer animations
    initJourneyTimeline();     // 2019-2024 timeline carousel
    initStorySection();        // Scrollytelling narrative section
    initAlumniFilter();        // Alumni card filtering
    initDynamicCTA();          // Dynamic call-to-action updates
    initFormValidation();      // Hero form validation
    initCarousels();           // Alumni & programs carousels
    initCommunityCarousel();   // Community stories auto-carousel
    initYouTubeCarousel();     // YouTube video carousel
    initColorToggle();         // Grayscale/color theme toggle
});

// Standalone modules (initialized outside DOMContentLoaded):
initMobileMenu();             // Mobile navigation (line 635)
initTimelineAnimation();      // Timeline item animations (line 483)
// Counter animations for stats (lines 485-535)
```

### Core Modules Explained

1. **`initJourneyTimeline()`** ([script.js:20-94](script.js#L20-L94))
   - Auto-playing carousel showing Scaler's 5-year journey (2019-2024)
   - 5000ms interval with pause-on-hover
   - Progress bar visualization synced to active slide
   - Click handlers for manual navigation

2. **`initStorySection()`** ([script.js:240-330](script.js#L240-L330))
   - Scroll-triggered storytelling section (Section 4 in PRD)
   - Uses Intersection Observer to progress through narrative slides
   - Dynamic "fundamentals" tag animations (JavaScript, System Design, HLD, LLD)
   - Progress bar tracks scroll position through story

3. **`initFormValidation()`** ([script.js:370-450](script.js#L370-L450))
   - Hero form validation with regex patterns
   - Email validation: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`
   - Phone validation: 10-digit requirement
   - Real-time error feedback with shake animations
   - Form does not submit data (client-side only)

4. **`initScrollAnimations()`** ([script.js:120-180](script.js#L120-L180))
   - Intersection Observer-based fade-in animations
   - Parallax effect on hero background
   - Performance-optimized viewport detection
   - Applied to elements with `data-animate` attribute

5. **`initNavbar()`** ([script.js:99-118](script.js#L99-L118))
   - Hide/show navbar on scroll (hides when scrolling down, shows when scrolling up)
   - Smooth anchor link scrolling
   - Active state management for navigation items

6. **`initCarousels()`** ([script.js:460-520](script.js#L460-L520))
   - Two separate carousel implementations:
     - Alumni carousel: 360px scroll distance per click
     - Programs carousel: 482px scroll distance per click
   - Smooth scroll behavior for horizontal navigation

7. **`initAlumniFilter()`** ([script.js:259-298](script.js#L259-L298))
   - Dynamic filtering of alumni success story cards
   - Updates CTA text based on selected filter (e.g., "Looking to transition from Service to Product?")
   - Fade animations for filtered cards

8. **`initDynamicCTA()`** ([script.js:299-360](script.js#L299-L360))
   - Dynamic call-to-action updates based on user interactions
   - Context-aware messaging

9. **`initCommunityCarousel()`** ([script.js:687-777](script.js#L687-L777))
   - Auto-playing community carousel with 6000ms intervals
   - Keyboard navigation (arrow keys left/right)
   - Pause-on-hover functionality
   - Click indicators for manual navigation

10. **`initYouTubeCarousel()`** ([script.js:782-804](script.js#L782-L804))
    - YouTube video carousel with horizontal scrolling
    - 424px scroll distance (400px card + 24px gap)
    - Smooth scroll behavior

11. **`initColorToggle()`** ([script.js:809-845](script.js#L809-L845))
    - Grayscale/color mode toggle (defaults to grayscale on first visit)
    - localStorage persistence for user preference
    - Updates button icon (fa-adjust ↔ fa-palette) and text
    - Critical feature for brand aesthetic control

12. **`initMobileMenu()`** ([script.js:585-635](script.js#L585-L635))
    - Responsive mobile menu for screens ≤992px
    - Dynamically injects hamburger menu button
    - Dropdown navigation with dark background styling

13. **`initTimelineAnimation()`** ([script.js:460-483](script.js#L460-L483))
    - Intersection Observer for timeline item animations
    - Staggered fade-in effect (150ms delay per item)
    - Translates items from Y-offset on scroll into view

**Counter Animations** ([script.js:485-535](script.js#L485-L535)):
- Animates stat numbers when scrolled into viewport
- Smart number formatting (1M+, 15K+)
- 2000ms duration with ~60fps updates (16ms intervals)
- Single-trigger with `data-animated` flag

### Section-Based Layout Architecture

The landing page is organized into 12 major sections:

1. **Hero Section** - Large title with background image overlay + signup form
2. **Stats Bar** - Quick metrics (1200+ partners, 15K+ careers, etc.)
3. **Journey Timeline** - Interactive 2019-2024 milestone carousel
4. **Story Section** - Scrollytelling narrative (focus on fundamentals, not job outcomes)
5. **Alumni Carousel** - 20+ success stories with salary transitions
6. **Career Stories** - Video testimonials grid
7. **Placement Stats** - Key performance metrics with company logos
8. **Methodology (Bento Grid)** - 5 learning approach cards
9. **Programs Carousel** - 7 different educational programs
10. **Mentors/Leaders** - Team showcase with descriptions
11. **Ecosystem** - Offline community, ScalerPod, YouTube (2M+ subscribers), partnerships (Abu Dhabi, Google, OpenAI)
12. **Footer** - Multi-column navigation and social links

### Design System

**CSS Variables** ([styles.css:1-30](styles.css#L1-L30)):
```css
--primary-color: #5865F2    /* Discord-like purple */
--accent-color: #FF9500     /* Orange highlights */
--bg-dark: #0a0a0a          /* Near black background */
--text-primary: #ffffff     /* White text */
--border-color: #2a2a2a     /* Dark gray borders */
```

**Typography**:
- Font family: Plus Jakarta Sans (Google Fonts)
- Weights: 300, 400, 500, 600, 700, 800
- Loaded via CDN: `https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap`

**Responsive Design**:
- Max container width: 1200px
- Standard padding: 0 24px
- Mobile breakpoint: 992px
- Smooth scrolling enabled globally

### External Dependencies

All dependencies loaded via CDN (no package management):

1. **Font Awesome 6.4.0** - Icons throughout the site
2. **Google Fonts** - Plus Jakarta Sans typeface
3. **Unsplash API** - Background images and placeholders
4. **randomuser.me** - User avatars for alumni cards

### Animation Patterns

**Intersection Observer Strategy**:
- Used for lazy-loading animations (fade-in effects)
- Parallax scrolling on hero background
- Story section scroll progression
- Performance-optimized (fires only on viewport intersection)

**CSS Animations**:
- Form shake on validation errors
- Timeline progress bar transitions
- Carousel smooth scrolling
- Hover effects on cards and buttons

## Key Technical Patterns

### Data in HTML
All content (alumni cards, programs, statistics) is hardcoded directly in HTML. There's no separate data layer or JSON files. When updating content:
- Alumni cards: [index.html:700-1200](index.html#L700-L1200)
- Programs: [index.html:1400-1600](index.html#L1400-L1600)
- Statistics: [index.html:66-84](index.html#L66-L84)

### Carousel Implementation
Both carousels use `scrollLeft` manipulation:
```javascript
carousel.scrollLeft += scrollDistance;  // Move right
carousel.scrollLeft -= scrollDistance;  // Move left
```
No third-party libraries - pure vanilla JS with smooth scroll behavior.

### Form Handling
The hero form validation is **client-side only**. On successful validation, the form shows a success message but doesn't POST data anywhere. To implement real submission, you'll need to add server-side handling.

## Modification Guidelines

### Adding New Sections
1. Add HTML markup in [index.html](index.html) following the section pattern (use semantic `<section>` tags)
2. Add corresponding styles in [styles.css](styles.css)
3. If interactive, create a new `init*()` function in [script.js](script.js) and call it in the DOMContentLoaded event

### Updating Content
- Alumni cards: Edit HTML directly in the alumni section
- Statistics: Update values in stats bar and placement stats sections
- Programs: Modify program carousel HTML
- Timeline milestones: Update journey slides (data-index attributes must be sequential)

### Styling Changes
The codebase uses CSS variables for theming. To change the color scheme, update the `:root` variables at the top of [styles.css](styles.css). All colors cascade from these variables.

### JavaScript Debugging
The codebase includes a console Easter egg ([script.js:848-851](script.js#L848-L851)) that logs Scaler branding on page load. Each module has defensive checks (`if (!element) return;`) to prevent errors if DOM elements are missing.

## Browser Compatibility

Requires modern browser support for:
- ES6+ JavaScript (arrow functions, const/let, template literals)
- CSS Grid and Flexbox
- Intersection Observer API
- Smooth scroll behavior (`scroll-behavior: smooth`)

No polyfills included - targets evergreen browsers only.
