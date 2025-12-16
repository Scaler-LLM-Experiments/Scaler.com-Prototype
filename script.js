// ==========================================
// SCALER.COM PROTOTYPE - JAVASCRIPT
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavbar();
    initScrollAnimations();
    initJourneyTimeline();
    initStorySection();
    initAlumniFilter();
    initDynamicCTA();
    initFormValidation();
    initCarousels();
    initCommunityCarousel();
    initYouTubeCarousel();
    initColorToggle();
});

// ==========================================
// JOURNEY TIMELINE
// ==========================================
function initJourneyTimeline() {
    const timelinePoints = document.querySelectorAll('.timeline-point');
    const journeySlides = document.querySelectorAll('.journey-slide');
    const timelineProgress = document.querySelector('.timeline-progress');

    if (!timelinePoints.length || !journeySlides.length) return;

    let currentIndex = 0;
    let autoPlayInterval;

    function showSlide(index) {
        // Update slides
        journeySlides.forEach((slide, i) => {
            slide.classList.remove('active');
            if (i === index) {
                slide.classList.add('active');
            }
        });

        // Update timeline points
        timelinePoints.forEach((point, i) => {
            point.classList.remove('active');
            if (i <= index) {
                point.classList.add('active');
            }
        });

        // Update progress bar
        const progressWidth = (index / (timelinePoints.length - 1)) * 100;
        if (timelineProgress) {
            timelineProgress.style.width = `${progressWidth}%`;
        }

        currentIndex = index;
    }

    // Click handlers for timeline points
    timelinePoints.forEach((point, index) => {
        point.addEventListener('click', () => {
            showSlide(index);
            resetAutoPlay();
        });
    });

    // Auto-play functionality
    function autoPlay() {
        autoPlayInterval = setInterval(() => {
            const nextIndex = (currentIndex + 1) % journeySlides.length;
            showSlide(nextIndex);
        }, 5000);
    }

    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        autoPlay();
    }

    // Start auto-play
    autoPlay();

    // Pause on hover
    const journeySection = document.querySelector('.journey-section');
    if (journeySection) {
        journeySection.addEventListener('mouseenter', () => {
            clearInterval(autoPlayInterval);
        });

        journeySection.addEventListener('mouseleave', () => {
            autoPlay();
        });
    }

    // Initialize first slide
    showSlide(0);
}

// ==========================================
// NAVBAR
// ==========================================
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        // Add background on scroll
        if (currentScroll > 50) {
            navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.9)';
        }

        // Hide/show navbar on scroll
        if (currentScroll > lastScroll && currentScroll > 500) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }

        lastScroll = currentScroll;
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ==========================================
// SCROLL ANIMATIONS
// ==========================================
function initScrollAnimations() {
    // Add fade-in class to elements
    const animatedElements = document.querySelectorAll(
        '.section-title, .section-subtitle, .alumni-card, .bento-box, ' +
        '.stat-card, .program-card, .leader-card, .ecosystem-card, ' +
        '.partnership-card, .masterclass-card, .timeline-item'
    );

    animatedElements.forEach(el => {
        el.classList.add('fade-in');
    });

    // Intersection Observer for animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // Parallax effect for hero
    const heroBg = document.querySelector('.hero-bg');
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        if (heroBg && scrolled < window.innerHeight) {
            heroBg.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    });
}

// ==========================================
// STORYTELLING SCROLL SECTION
// ==========================================
function initStorySection() {
    const storySection = document.querySelector('.story-section');
    const slides = document.querySelectorAll('.story-slide');
    const progressBar = document.querySelector('.progress-bar');

    if (!storySection || slides.length === 0) return;

    // Calculate section height based on number of slides
    const sectionHeight = slides.length * window.innerHeight;
    storySection.style.height = `${sectionHeight}px`;

    window.addEventListener('scroll', () => {
        const rect = storySection.getBoundingClientRect();
        const sectionTop = storySection.offsetTop;
        const scrollPosition = window.pageYOffset - sectionTop;
        const maxScroll = sectionHeight - window.innerHeight;

        // Only animate when in the story section
        if (rect.top <= 0 && rect.bottom >= window.innerHeight) {
            const progress = Math.min(Math.max(scrollPosition / maxScroll, 0), 1);
            const currentSlideIndex = Math.min(
                Math.floor(progress * slides.length),
                slides.length - 1
            );

            // Update slides
            slides.forEach((slide, index) => {
                slide.classList.remove('active');
                if (index === currentSlideIndex) {
                    slide.classList.add('active');
                }
            });

            // Update progress bar
            if (progressBar) {
                progressBar.style.width = `${progress * 100}%`;
            }

            // Show progress bar
            const storyProgress = document.querySelector('.story-progress');
            if (storyProgress) {
                storyProgress.style.opacity = '1';
            }
        } else {
            // Hide progress bar when not in section
            const storyProgress = document.querySelector('.story-progress');
            if (storyProgress) {
                storyProgress.style.opacity = '0';
            }
        }
    });

    // Trigger initial animation for fundamentals
    const fundamentalsSlide = document.querySelector('.fundamentals-reveal');
    if (fundamentalsSlide) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const tags = fundamentalsSlide.querySelectorAll('.tag');
                    tags.forEach(tag => {
                        tag.style.animationPlayState = 'running';
                    });
                }
            });
        }, { threshold: 0.5 });

        observer.observe(fundamentalsSlide);
    }
}

// ==========================================
// ALUMNI FILTER
// ==========================================
function initAlumniFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const alumniCards = document.querySelectorAll('.alumni-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.dataset.filter;

            // Filter cards with animation
            alumniCards.forEach(card => {
                const category = card.dataset.category;

                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });

            // Update dynamic CTA based on filter
            updateDynamicCTA(filter);
        });
    });
}

// ==========================================
// DYNAMIC CTA
// ==========================================
function initDynamicCTA() {
    const transitions = [
        { from: 'Service', to: 'Product' },
        { from: 'TCS', to: 'Google' },
        { from: 'Infosys', to: 'Amazon' },
        { from: 'Wipro', to: 'Microsoft' },
        { from: 'Cognizant', to: 'Startup' }
    ];

    let currentIndex = 0;
    const dynamicFrom = document.querySelector('.dynamic-from');
    const dynamicTo = document.querySelector('.dynamic-to');

    if (!dynamicFrom || !dynamicTo) return;

    setInterval(() => {
        currentIndex = (currentIndex + 1) % transitions.length;

        // Fade out
        dynamicFrom.style.opacity = '0';
        dynamicTo.style.opacity = '0';

        setTimeout(() => {
            dynamicFrom.textContent = transitions[currentIndex].from;
            dynamicTo.textContent = transitions[currentIndex].to;

            // Fade in
            dynamicFrom.style.opacity = '1';
            dynamicTo.style.opacity = '1';
        }, 300);
    }, 3000);
}

function updateDynamicCTA(filter) {
    const dynamicFrom = document.querySelector('.dynamic-from');
    const dynamicTo = document.querySelector('.dynamic-to');

    if (!dynamicFrom || !dynamicTo) return;

    const ctaMap = {
        'all': { from: 'Service', to: 'Product' },
        'service-product': { from: 'Service Company', to: 'Product Company' },
        'startup': { from: 'Corporate', to: 'Startup' },
        'faang': { from: 'IT Services', to: 'FAANG' }
    };

    const cta = ctaMap[filter] || ctaMap['all'];

    dynamicFrom.style.opacity = '0';
    dynamicTo.style.opacity = '0';

    setTimeout(() => {
        dynamicFrom.textContent = cta.from;
        dynamicTo.textContent = cta.to;
        dynamicFrom.style.opacity = '1';
        dynamicTo.style.opacity = '1';
    }, 200);
}

// ==========================================
// FORM VALIDATION
// ==========================================
function initFormValidation() {
    const form = document.querySelector('.hero-form form');

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const inputs = form.querySelectorAll('input, select');
        let isValid = true;

        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#ef4444';
                shakeElement(input);
            } else {
                input.style.borderColor = '#2a2a2a';
            }

            // Email validation
            if (input.type === 'email' && input.value) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(input.value)) {
                    isValid = false;
                    input.style.borderColor = '#ef4444';
                    shakeElement(input);
                }
            }

            // Phone validation
            if (input.type === 'tel' && input.value) {
                const phoneRegex = /^[0-9]{10}$/;
                if (!phoneRegex.test(input.value.replace(/\D/g, ''))) {
                    isValid = false;
                    input.style.borderColor = '#ef4444';
                    shakeElement(input);
                }
            }
        });

        if (isValid) {
            // Show success state
            const button = form.querySelector('button');
            const originalText = button.textContent;

            button.textContent = 'Thank you! We\'ll be in touch.';
            button.style.background = 'linear-gradient(135deg, #22c55e 0%, #16a34a 100%)';
            button.disabled = true;

            // Reset form
            setTimeout(() => {
                form.reset();
                button.textContent = originalText;
                button.style.background = '';
                button.disabled = false;
            }, 3000);
        }
    });

    // Clear error state on input
    form.querySelectorAll('input, select').forEach(input => {
        input.addEventListener('input', () => {
            input.style.borderColor = '#2a2a2a';
        });

        input.addEventListener('focus', () => {
            input.style.borderColor = '#5865F2';
        });

        input.addEventListener('blur', () => {
            if (!input.value) {
                input.style.borderColor = '#2a2a2a';
            }
        });
    });
}

function shakeElement(element) {
    element.style.animation = 'shake 0.5s ease';
    setTimeout(() => {
        element.style.animation = '';
    }, 500);
}

// Add shake animation
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
`;
document.head.appendChild(style);

// ==========================================
// TIMELINE ANIMATION
// ==========================================
function initTimelineAnimation() {
    const timelineItems = document.querySelectorAll('.timeline-item');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 150);
            }
        });
    }, { threshold: 0.2 });

    timelineItems.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });
}

// Initialize timeline animation
initTimelineAnimation();

// ==========================================
// COUNTER ANIMATION
// ==========================================
function animateCounter(element, target, duration = 2000) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = formatNumber(target);
            clearInterval(timer);
        } else {
            element.textContent = formatNumber(Math.floor(current));
        }
    }, 16);
}

function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(0) + 'K+';
    }
    return num.toString();
}

// Animate stat numbers when visible
const statNumbers = document.querySelectorAll('.stat-number, .stat-card .stat-number');
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
            entry.target.dataset.animated = 'true';
            const text = entry.target.textContent;

            // Extract number from text
            const match = text.match(/[\d.]+/);
            if (match) {
                const num = parseFloat(match[0]);
                if (!isNaN(num) && num > 10) {
                    animateCounter(entry.target, num);
                }
            }
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(stat => {
    statObserver.observe(stat);
});

// ==========================================
// MASTERCLASS CARD HOVER EFFECTS
// ==========================================
document.querySelectorAll('.masterclass-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.querySelector('.btn').style.transform = 'scale(1.02)';
    });

    card.addEventListener('mouseleave', () => {
        card.querySelector('.btn').style.transform = 'scale(1)';
    });
});

// ==========================================
// PROGRAM CARD INTERACTION
// ==========================================
document.querySelectorAll('.program-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.boxShadow = '0 20px 40px rgba(88, 101, 242, 0.1)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.boxShadow = 'none';
    });
});

// ==========================================
// LAZY LOAD IMAGES
// ==========================================
const lazyImages = document.querySelectorAll('img[data-src]');
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            imageObserver.unobserve(img);
        }
    });
}, { rootMargin: '50px' });

lazyImages.forEach(img => {
    imageObserver.observe(img);
});

// ==========================================
// MOBILE MENU (Basic Toggle)
// ==========================================
function initMobileMenu() {
    const navbar = document.querySelector('.navbar');

    // Create mobile menu button
    const menuBtn = document.createElement('button');
    menuBtn.className = 'mobile-menu-btn';
    menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
    menuBtn.style.cssText = `
        display: none;
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 8px;
    `;

    // Show on mobile
    if (window.innerWidth <= 992) {
        menuBtn.style.display = 'block';
    }

    window.addEventListener('resize', () => {
        menuBtn.style.display = window.innerWidth <= 992 ? 'block' : 'none';
    });

    // Insert before nav-cta
    const navCta = document.querySelector('.nav-cta');
    if (navCta) {
        navCta.parentNode.insertBefore(menuBtn, navCta);
    }

    // Toggle menu (you can expand this for a full mobile menu)
    menuBtn.addEventListener('click', () => {
        const navLinks = document.querySelector('.nav-links');
        if (navLinks) {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.right = '0';
            navLinks.style.flexDirection = 'column';
            navLinks.style.background = 'var(--bg-dark)';
            navLinks.style.padding = '20px';
            navLinks.style.gap = '16px';
            navLinks.style.borderTop = '1px solid var(--border-color)';
        }
    });
}

initMobileMenu();

// ==========================================
// CAROUSEL NAVIGATION
// ==========================================
function initCarousels() {
    // Alumni Carousel
    const alumniCarousel = document.querySelector('.alumni-carousel');
    const alumniPrevBtn = document.querySelector('.alumni-prev');
    const alumniNextBtn = document.querySelector('.alumni-next');

    if (alumniCarousel && alumniPrevBtn && alumniNextBtn) {
        alumniPrevBtn.addEventListener('click', () => {
            alumniCarousel.scrollBy({
                left: -360,
                behavior: 'smooth'
            });
        });

        alumniNextBtn.addEventListener('click', () => {
            alumniCarousel.scrollBy({
                left: 360,
                behavior: 'smooth'
            });
        });
    }

    // Programs Carousel
    const programsCarousel = document.querySelector('.programs-carousel');
    const programsPrevBtn = document.querySelector('.programs-carousel-wrapper .carousel-btn-prev');
    const programsNextBtn = document.querySelector('.programs-carousel-wrapper .carousel-btn-next');

    if (programsCarousel && programsPrevBtn && programsNextBtn) {
        programsPrevBtn.addEventListener('click', () => {
            programsCarousel.scrollBy({
                left: -482,
                behavior: 'smooth'
            });
        });

        programsNextBtn.addEventListener('click', () => {
            programsCarousel.scrollBy({
                left: 482,
                behavior: 'smooth'
            });
        });
    }
}

// ==========================================
// COMMUNITY CAROUSEL
// ==========================================
function initCommunityCarousel() {
    const slides = document.querySelectorAll('.community-slide');
    const indicators = document.querySelectorAll('.community-indicator');
    const prevBtn = document.querySelector('.community-prev');
    const nextBtn = document.querySelector('.community-next');
    const section = document.querySelector('.community-carousel-section');

    if (!slides.length) return;

    let currentIndex = 0;
    let autoPlayInterval;

    function showSlide(index) {
        // Remove active class from all slides and indicators
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));

        // Add active class to current slide and indicator
        slides[index].classList.add('active');
        indicators[index].classList.add('active');

        currentIndex = index;
    }

    function nextSlide() {
        const next = (currentIndex + 1) % slides.length;
        showSlide(next);
    }

    function prevSlide() {
        const prev = (currentIndex - 1 + slides.length) % slides.length;
        showSlide(prev);
    }

    // Auto-play functionality
    function startAutoPlay() {
        autoPlayInterval = setInterval(nextSlide, 6000); // 6 seconds per slide
    }

    function stopAutoPlay() {
        clearInterval(autoPlayInterval);
    }

    function resetAutoPlay() {
        stopAutoPlay();
        startAutoPlay();
    }

    // Navigation button handlers
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoPlay();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoPlay();
        });
    }

    // Indicator click handlers
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            showSlide(index);
            resetAutoPlay();
        });
    });

    // Pause on hover, resume on mouse leave
    if (section) {
        section.addEventListener('mouseenter', stopAutoPlay);
        section.addEventListener('mouseleave', startAutoPlay);
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
            resetAutoPlay();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
            resetAutoPlay();
        }
    });

    // Start auto-play
    startAutoPlay();
}

// ==========================================
// YOUTUBE CAROUSEL
// ==========================================
function initYouTubeCarousel() {
    const carousel = document.querySelector('.youtube-carousel');
    const prevBtn = document.querySelector('.youtube-prev');
    const nextBtn = document.querySelector('.youtube-next');

    if (!carousel || !prevBtn || !nextBtn) return;

    const scrollAmount = 424; // Card width (400px) + gap (24px)

    prevBtn.addEventListener('click', () => {
        carousel.scrollBy({
            left: -scrollAmount,
            behavior: 'smooth'
        });
    });

    nextBtn.addEventListener('click', () => {
        carousel.scrollBy({
            left: scrollAmount,
            behavior: 'smooth'
        });
    });
}

// ==========================================
// COLOR/GRAYSCALE TOGGLE
// ==========================================
function initColorToggle() {
    const toggleBtn = document.getElementById('colorToggle');
    const toggleText = toggleBtn.querySelector('.toggle-text');
    const toggleIcon = toggleBtn.querySelector('.toggle-icon');

    if (!toggleBtn) return;

    // Check localStorage for saved preference, default to grayscale
    const savedMode = localStorage.getItem('colorMode');

    // Apply grayscale by default unless user explicitly chose color
    if (savedMode !== 'color') {
        applyGrayscaleMode();
    }

    // Toggle button click handler
    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('grayscale-mode');

        if (document.body.classList.contains('grayscale-mode')) {
            toggleText.textContent = 'Grayscale';
            toggleIcon.className = 'fas fa-adjust toggle-icon';
            localStorage.setItem('colorMode', 'grayscale');
        } else {
            toggleText.textContent = 'Color';
            toggleIcon.className = 'fas fa-palette toggle-icon';
            localStorage.setItem('colorMode', 'color');
        }
    });

    // Apply grayscale mode
    function applyGrayscaleMode() {
        document.body.classList.add('grayscale-mode');
        toggleText.textContent = 'Grayscale';
        toggleIcon.className = 'fas fa-adjust toggle-icon';
    }
}

// ==========================================
// CONSOLE EASTER EGG
// ==========================================
console.log('%c Welcome to Scaler! ', 'background: #5865F2; color: white; font-size: 20px; padding: 10px; border-radius: 5px;');
console.log('%c We\'re hiring! Check out our careers page. ', 'color: #FF9500; font-size: 14px;');
