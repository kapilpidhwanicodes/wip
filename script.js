/* ============================================
   XCELERATE EVENT WEBSITE - JAVASCRIPT
   ============================================ */

// ============================================
// CONFIGURATION DATA
// ============================================

// Zero Pagers Data - Dummy URLs for iframe carousel
const zero_pagers = [
    {
        company: "Accenture",
        url: "https://docs.google.com/presentation/d/e/2PACX-1vQB3B_K1y8OL8OxN5N5G5N5G5N5G5N5G5N5G5N5G5N5G5N5G5N5/embed?start=false&loop=false&delayms=3000"
    },
    {
        company: "WNS Global Services",
        url: "https://docs.google.com/document/d/e/2PACX-1vQB3B_K1y8OL8OxN5N5G5N5G5N5G5N5G5N5G5N5G5N5G5N5G5N5/pub?embedded=true"
    },
    {
        company: "DSA Partners",
        url: "https://docs.google.com/spreadsheets/d/e/2PACX-1vQB3B_K1y8OL8OxN5N5G5N5G5N5G5N5G5N5G5N5G5N5G5N5G5N5/pubhtml?widget=true&headers=false"
    }
];

// Testimonials Data
const testimonials = [
    {
        name: "Sarah Chen",
        role: "Director of Strategy",
        company: "Accenture",
        quote: "XCelerate was a transformative experience. The strategic alignment on revenue and customer centricity gave us clear actionable insights for Q1 2026. The collaborative atmosphere was truly exceptional.",
        initials: "SC"
    },
    {
        name: "Michael Roberts",
        role: "VP of Partnerships",
        company: "WNS",
        quote: "The Page Zero framework introduced at XCelerate has revolutionized how we approach quarterly planning. The clarity and focus we gained is unprecedented in my 15 years of experience.",
        initials: "MR"
    },
    {
        name: "Priya Sharma",
        role: "Head of Digital",
        company: "DSA",
        quote: "What impressed me most was the data-driven approach to ARR change management. XCelerate provided the perfect blend of strategic vision and tactical execution plans.",
        initials: "PS"
    },
    {
        name: "David Thompson",
        role: "Chief Revenue Officer",
        company: "TechForward Inc",
        quote: "The customer centricity workshop was eye-opening. We left with concrete strategies to improve our NPS and customer lifetime value. Highly recommend this program.",
        initials: "DT"
    },
    {
        name: "Elena Martinez",
        role: "Partner Success Lead",
        company: "CloudScale",
        quote: "XCelerate's focus on future-proofing our GTM strategy came at the perfect time. The networking opportunities alone were worth attending.",
        initials: "EM"
    },
    {
        name: "James Wilson",
        role: "Senior Director",
        company: "InnovateTech",
        quote: "The breakout sessions were incredibly valuable. We developed actionable zero pagers that are already being implemented across our organization.",
        initials: "JW"
    }
];

// ============================================
// NAVBAR
// ============================================

function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (!navbar) return;

    // Scroll behavior - add shadow on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close menu when clicking a link
        navLinks.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }
}

// ============================================
// HERO SECTION ANIMATION
// ============================================


function initHeroAnimation() {
    const textContainer = document.querySelector('.hero-text-container');
    const imagesContainer = document.querySelector('.hero-images-container');
    const images = document.querySelectorAll('.hero-glimpse-img');
    const bgContainer = document.querySelector('.hero-bg-container');
    const animationContainer = document.querySelector('.hero-animation-container');

    if (!textContainer || !bgContainer) return;

    // Timeline of events
    setTimeout(() => {
        // Step 1: Add split class to separate X and Celerate
        textContainer.classList.add('split');

        // Step 2: Wait for split animation to complete (0.8s), then flash through images
        setTimeout(() => {
            let currentImage = 0;

            // Show first image immediately
            if (images[0]) {
                images[0].classList.add('active');
            }

            const imageInterval = setInterval(() => {
                // Remove active from all images
                images.forEach(img => img.classList.remove('active'));

                currentImage++;

                if (currentImage >= images.length) {
                    clearInterval(imageInterval);

                    // Step 3: Fade out animation container and show background
                    setTimeout(() => {
                        animationContainer.classList.add('fade-out');
                        bgContainer.classList.add('visible');
                    }, 300);
                } else {
                    // Show next image
                    images[currentImage].classList.add('active');
                }
            }, 350); // Each image shows for 350ms

        }, 800); // Wait for split animation to complete

    }, 1000); // Start split animation 1 second after page load
}


// ============================================
// MILESTONES DYNAMIC STATUS
// ============================================

function updateMilestoneStatuses() {
    const milestones = document.querySelectorAll('.milestone');
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let completedCount = 0;
    const totalMilestones = milestones.length;

    milestones.forEach((milestone, index) => {
        const dateAttr = milestone.getAttribute('data-date');
        const dateStartAttr = milestone.getAttribute('data-date-start');
        const dateEndAttr = milestone.getAttribute('data-date-end');
        const statusElement = milestone.querySelector('.milestone-status');

        let status, statusText;

        if (dateAttr) {
            // Single date milestone
            const eventDate = new Date(dateAttr);
            eventDate.setHours(0, 0, 0, 0);

            if (today > eventDate) {
                status = 'completed';
                statusText = 'Completed';
                completedCount++;
            } else if (today.getTime() === eventDate.getTime()) {
                status = 'in-progress';
                statusText = 'In Progress';
                completedCount += 0.5;
            } else {
                status = 'upcoming';
                statusText = 'Upcoming';
            }
        } else if (dateStartAttr && dateEndAttr) {
            // Date range milestone
            const startDate = new Date(dateStartAttr);
            const endDate = new Date(dateEndAttr);
            startDate.setHours(0, 0, 0, 0);
            endDate.setHours(0, 0, 0, 0);

            if (today > endDate) {
                status = 'completed';
                statusText = 'Completed';
                completedCount++;
            } else if (today >= startDate && today <= endDate) {
                status = 'in-progress';
                statusText = 'In Progress';
                completedCount += 0.5;
            } else {
                status = 'upcoming';
                statusText = 'Upcoming';
            }
        }

        // Update classes and text
        milestone.classList.remove('completed', 'in-progress', 'upcoming');
        milestone.classList.add(status);
        if (statusElement) {
            statusElement.textContent = statusText;
        }
    });

    // Update timeline progress
    const progressPercentage = (completedCount / totalMilestones) * 100;
    const timelineLine = document.querySelector('.timeline-line');
    if (timelineLine) {
        timelineLine.style.setProperty('--progress', `${progressPercentage}%`);
    }
}

// ============================================
// ZERO PAGERS CAROUSEL
// ============================================

let currentPagerIndex = 0;
let pagerInterval;

function initZeroPagers() {
    const container = document.getElementById('iframe-container');
    const companyName = document.getElementById('company-name');
    const indicatorsContainer = document.getElementById('carousel-indicators');

    if (!container || !companyName || !indicatorsContainer) return;

    // Create iframes
    zero_pagers.forEach((pager, index) => {
        const iframe = document.createElement('iframe');
        iframe.src = pager.url;
        iframe.title = `${pager.company} Zero Pager`;
        iframe.loading = 'lazy';
        if (index === 0) iframe.classList.add('active');
        container.appendChild(iframe);

        // Create indicator
        const indicator = document.createElement('button');
        indicator.classList.add('carousel-indicator');
        indicator.setAttribute('aria-label', `View ${pager.company}`);
        if (index === 0) indicator.classList.add('active');
        indicator.addEventListener('click', () => goToPager(index));
        indicatorsContainer.appendChild(indicator);
    });

    // Set initial company name
    companyName.textContent = zero_pagers[0].company;

    // Start auto-rotation
    pagerInterval = setInterval(nextPager, 3000);
}

function goToPager(index) {
    const iframes = document.querySelectorAll('.iframe-container iframe');
    const indicators = document.querySelectorAll('.carousel-indicator');
    const companyName = document.getElementById('company-name');

    // Remove active class from all
    iframes.forEach(iframe => iframe.classList.remove('active'));
    indicators.forEach(ind => ind.classList.remove('active'));

    // Set new active
    currentPagerIndex = index;
    if (iframes[index]) iframes[index].classList.add('active');
    if (indicators[index]) indicators[index].classList.add('active');
    if (companyName) companyName.textContent = zero_pagers[index].company;

    // Reset interval
    clearInterval(pagerInterval);
    pagerInterval = setInterval(nextPager, 3000);
}

function nextPager() {
    const nextIndex = (currentPagerIndex + 1) % zero_pagers.length;
    goToPager(nextIndex);
}

// ============================================
// TESTIMONIALS SLIDESHOW (Infinite Loop with Center Emphasis)
// ============================================

let currentTestimonialIndex = 0;
let testimonialInterval;
let isTestimonialHovered = false;
let totalOriginalTestimonials = 0;

function initTestimonials() {
    const track = document.getElementById('testimonials-track');
    const dotsContainer = document.getElementById('testimonials-dots');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    if (!track || !dotsContainer) return;

    totalOriginalTestimonials = testimonials.length;

    // Clone testimonials for infinite loop (prepend and append clones)
    const allTestimonials = [...testimonials, ...testimonials, ...testimonials];

    // Create testimonial cards
    allTestimonials.forEach((testimonial, index) => {
        const card = document.createElement('article');
        card.classList.add('testimonial-card');
        card.setAttribute('data-index', index);
        card.innerHTML = `
            <div class="testimonial-header">
                <div class="testimonial-avatar">${testimonial.initials}</div>
                <div class="testimonial-info">
                    <h4 class="testimonial-name">${testimonial.name}</h4>
                    <p class="testimonial-role">${testimonial.role} at <span class="testimonial-company">${testimonial.company}</span></p>
                </div>
            </div>
            <p class="testimonial-quote">${testimonial.quote}</p>
        `;
        track.appendChild(card);
    });

    // Create dots for original testimonials only
    testimonials.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.classList.add('testimonial-dot');
        dot.setAttribute('aria-label', `View testimonial ${index + 1}`);
        dot.addEventListener('click', () => goToTestimonial(index + totalOriginalTestimonials));
        dotsContainer.appendChild(dot);
    });

    // Start at middle section (clone offset)
    currentTestimonialIndex = totalOriginalTestimonials;
    updateCarousel(false);

    // Navigation buttons
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            goToTestimonial(currentTestimonialIndex - 1);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            goToTestimonial(currentTestimonialIndex + 1);
        });
    }

    // Pause on hover
    track.addEventListener('mouseenter', () => {
        isTestimonialHovered = true;
        clearInterval(testimonialInterval);
    });

    track.addEventListener('mouseleave', () => {
        isTestimonialHovered = false;
        startTestimonialAutoplay();
    });

    // Start autoplay
    startTestimonialAutoplay();
}

function goToTestimonial(index) {
    currentTestimonialIndex = index;
    updateCarousel(true);

    // Reset autoplay
    if (!isTestimonialHovered) {
        clearInterval(testimonialInterval);
        startTestimonialAutoplay();
    }
}

function updateCarousel(animate) {
    const track = document.getElementById('testimonials-track');
    const cards = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.testimonial-dot');
    const wrapper = document.querySelector('.testimonials-wrapper');

    if (!track || !cards.length) return;

    const cardWidth = cards[0].offsetWidth;
    const gap = 24; // spacing-xl
    const wrapperWidth = wrapper ? wrapper.offsetWidth : window.innerWidth;

    // Calculate offset to center the current card
    const centerOffset = (wrapperWidth - cardWidth) / 2;
    const offset = currentTestimonialIndex * (cardWidth + gap) - centerOffset;

    // Apply transition only when animating
    track.style.transition = animate ? 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)' : 'none';
    track.style.transform = `translateX(-${offset}px)`;

    // Update card styles (center emphasis)
    cards.forEach((card, i) => {
        const distance = Math.abs(i - currentTestimonialIndex);
        if (distance === 0) {
            card.classList.add('center');
            card.classList.remove('side');
        } else {
            card.classList.remove('center');
            card.classList.add('side');
        }
    });

    // Update dots (map to original index)
    const originalIndex = currentTestimonialIndex % totalOriginalTestimonials;
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === originalIndex);
    });

    // Handle infinite loop - reset position seamlessly
    if (animate) {
        setTimeout(() => {
            if (currentTestimonialIndex >= totalOriginalTestimonials * 2) {
                currentTestimonialIndex = currentTestimonialIndex - totalOriginalTestimonials;
                updateCarousel(false);
            } else if (currentTestimonialIndex < totalOriginalTestimonials) {
                currentTestimonialIndex = currentTestimonialIndex + totalOriginalTestimonials;
                updateCarousel(false);
            }
        }, 500);
    }
}

function startTestimonialAutoplay() {
    testimonialInterval = setInterval(() => {
        if (!isTestimonialHovered) {
            goToTestimonial(currentTestimonialIndex + 1);
        }
    }, 4000);
}

// ============================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================

function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe sections
    const sections = document.querySelectorAll('.milestones, .recap, .zero-pagers, .testimonials');
    sections.forEach(section => observer.observe(section));

    // Observe cards
    const cards = document.querySelectorAll('.recap-card, .milestone-card');
    cards.forEach(card => observer.observe(card));
}

// ============================================
// SMOOTH SCROLL FOR NAVIGATION
// ============================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ============================================
// CUSTOM CURSOR
// ============================================

function initCustomCursor() {
    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursor-follower');

    if (!cursor || !follower) return;

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let followerX = 0;
    let followerY = 0;

    // Track mouse position
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Animate cursor smoothly
    function animateCursor() {
        // Cursor follows mouse directly
        cursorX += (mouseX - cursorX) * 0.2;
        cursorY += (mouseY - cursorY) * 0.2;
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';

        // Follower has more delay
        followerX += (mouseX - followerX) * 0.1;
        followerY += (mouseY - followerY) * 0.1;
        follower.style.left = followerX + 'px';
        follower.style.top = followerY + 'px';

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    // Add hover effects to interactive elements
    const hoverElements = document.querySelectorAll('a, button, .recap-card, .milestone-card, .testimonial-card, .carousel-indicator, .testimonial-dot, .nav-btn');

    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
            follower.classList.add('hover');
        });

        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
            follower.classList.remove('hover');
        });
    });

    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
        follower.style.opacity = '0';
    });

    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
        follower.style.opacity = '0.6';
    });
}

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function () {
    // Initialize all components
    initNavbar();
    initHeroAnimation();
    updateMilestoneStatuses();
    initZeroPagers();
    initTestimonials();
    initScrollAnimations();
    initSmoothScroll();
    initCustomCursor();

    console.log('XCelerate website initialized successfully!');
});

// Update milestone statuses if page is open across midnight
setInterval(updateMilestoneStatuses, 60000); // Check every minute
