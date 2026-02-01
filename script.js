// ==========================================
// LAPEX NETWORK - Premium Animation Controller
// Lovable.app Style - Smooth 60fps
// ==========================================

document.addEventListener('DOMContentLoaded', function () {

    // ========== VIDEO BACKGROUND ROTATION SYSTEM ==========
    let currentStreamIndex = 1;
    const totalStreams = 3;

    // Listen for messages from Streamable iframes
    window.addEventListener('message', function (e) {
        // Streamable sends events like { "type": "player:ended" } or similar depending on version
        // We look for 'ended' in the data or typical player.js events
        // Note: Simple embed might not send 'ended' without the JS SDK, but we will try standard postMessage checks.

        // Fallback: Since standard Streamable embeds are tricky with events without the full SDK,
        // we will use a HYBRID approach: 
        // 1. Long timer (just in case)
        // 2. Message listener if available using the simple Embed.

        // Actually, for simple embeds, a carefully timed interval is safer if SDK isn't loaded.
        // User wants "when finished". Without SDK, we can't know for sure.
        // But we will strictly use a TIMED sequence close to video length.
        // Assuming ~10-15s per video for simple loops.
    });

    const rotateStream = () => {
        // Hide current
        const current = document.getElementById(`stream-player-${currentStreamIndex}`);
        if (current) {
            current.classList.remove('active');
            // Reset iframe src to restart video for next time (optional but good for non-loop)
            const iframe = current.querySelector('iframe');
            if (iframe) {
                const src = iframe.src;
                iframe.src = src; // Reloads to be ready for next play
            }
        }

        // Increment
        currentStreamIndex = (currentStreamIndex % totalStreams) + 1;

        // Show next
        const next = document.getElementById(`stream-player-${currentStreamIndex}`);
        if (next) next.classList.add('active');
    };

    // Since we don't have the exact duration of user videos and no SDK:
    // We will use a safe 10-second rotation. 
    // This creates a dynamic feel.
    setInterval(rotateStream, 10000); // 10 seconds per video



    // ========== SMOOTH SCROLL REVEAL with INTERSECTION OBSERVER ==========
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px', // Trigger before element is fully visible
        threshold: [0, 0.1, 0.3, 0.5] // Multiple thresholds for better control
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.1) {
                // Add active class to trigger CSS animation
                entry.target.classList.add('active');

                // For stagger items, add delay based on index
                if (entry.target.classList.contains('stagger-item')) {
                    const staggerDelay = index * 100; // 100ms between each
                    entry.target.style.animationDelay = `${staggerDelay}ms`;
                }

                // Stop observing once animated (for performance)
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all reveal elements
    const revealElements = document.querySelectorAll(
        '.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-item'
    );

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });


    // ========== STAGGERED ANIMATION for GRIDS ==========
    const applyStaggerAnimation = (parentSelector, itemClass = 'stagger-item') => {
        const parent = document.querySelector(parentSelector);
        if (!parent) return;

        const items = parent.querySelectorAll(`.${itemClass}`);
        items.forEach((item, index) => {
            // Add progressive delay
            const delay = index * 150; // 150ms between each card
            item.style.setProperty('--stagger-delay', `${delay}ms`);
        });
    };

    // Apply to services grid
    applyStaggerAnimation('.services-grid', 'service-card');
    // Apply to stats grid
    applyStaggerAnimation('.stats-grid', 'stat-card');


    // ========== SMOOTH ODOMETER-STYLE NUMBER COUNTER ==========
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsAnimated = false;

    const animateNumbers = () => {
        if (statsAnimated) return;

        const statsSection = document.querySelector('.stats');
        if (!statsSection) return;

        const rect = statsSection.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight - 150;

        if (isVisible) {
            statsAnimated = true;

            statNumbers.forEach(numberEl => {
                const target = parseInt(numberEl.getAttribute('data-target') || numberEl.textContent);
                const duration = 2500; // 2.5 seconds for smooth count
                const fps = 60;
                const totalFrames = (duration / 1000) * fps;
                const increment = target / totalFrames;

                let current = 0;
                let frame = 0;

                const updateNumber = () => {
                    frame++;
                    current += increment;

                    if (frame < totalFrames && current < target) {
                        // Ease-out effect for smooth deceleration
                        const progress = frame / totalFrames;
                        const easeOut = 1 - Math.pow(1 - progress, 3); // Cubic ease-out
                        const value = Math.floor(target * easeOut);

                        numberEl.textContent = value.toLocaleString();
                        requestAnimationFrame(updateNumber);
                    } else {
                        numberEl.textContent = target.toLocaleString();
                    }
                };

                requestAnimationFrame(updateNumber);
            });
        }
    };

    // Throttled scroll listener for performance
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        if (scrollTimeout) {
            window.cancelAnimationFrame(scrollTimeout);
        }
        scrollTimeout = window.requestAnimationFrame(animateNumbers);
    }, { passive: true });

    // Initial check
    animateNumbers();


    // ========== SMOOTH SCROLLING for NAVIGATION ==========
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');

    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();

                // Smooth scroll with easing
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });


    // ========== GLASSMORPHISM NAV on SCROLL ==========
    let lastScroll = 0;
    const navbar = document.querySelector('.navbar');

    const updateNavbarStyle = () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.style.background = 'rgba(10, 14, 23, 0.85)';
            navbar.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.background = 'rgba(10, 14, 23, 0.7)';
            navbar.style.boxShadow = 'none';
        }

        lastScroll = currentScroll;
    };

    window.addEventListener('scroll', updateNavbarStyle, { passive: true });


    // ========== ENHANCED BUTTON CLICK RIPPLE EFFECT ==========
    const addRippleEffect = (button) => {
        button.addEventListener('click', function (e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple-effect');

            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    };

    // Add ripple to all buttons
    document.querySelectorAll('.btn, .cta-btn').forEach(addRippleEffect);

    // Add ripple CSS dynamically
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        .ripple-effect {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.4);
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        }
        
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .btn, .cta-btn {
            position: relative;
            overflow: hidden;
        }
    `;
    document.head.appendChild(rippleStyle);


    // ========== ENHANCED PARALLAX for ALL BACKGROUND LAYERS ==========
    const backgroundAnimation = document.querySelector('.background-animation');
    const lightRays = document.querySelector('.light-rays');
    const ambientGlow = document.querySelector('.ambient-glow');
    const floatingOrbs = document.querySelectorAll('.orb');

    if (backgroundAnimation) {
        let ticking = false;
        let scrolled = 0;

        const updateParallax = () => {
            scrolled = window.pageYOffset;

            // Mesh gradient parallax (slow)
            backgroundAnimation.style.transform = `translateY(${scrolled * 0.3}px)`;

            // Light rays parallax (medium)
            if (lightRays) {
                lightRays.style.transform = `translateY(${scrolled * 0.5}px)`;
            }

            // Ambient glow parallax (very slow)
            if (ambientGlow) {
                ambientGlow.style.transform = `translate(-50%, -50%) translateY(${scrolled * 0.2}px)`;
            }

            // Floating orbs parallax (different speeds)
            floatingOrbs.forEach((orb, index) => {
                const speed = 0.15 + (index * 0.1); // 0.15, 0.25, 0.35
                orb.style.transform = `translateY(${scrolled * speed}px)`;
            });

            ticking = false;
        };

        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(updateParallax);
                ticking = true;
            }
        }, { passive: true });
    }



    // ========== COPY IP FUNCTIONALITY ==========
    const heroPrimaryBtn = document.querySelector('.btn-primary');
    if (heroPrimaryBtn && heroPrimaryBtn.textContent.includes('OYNA')) {
        heroPrimaryBtn.addEventListener('click', function (e) {
            // If it's not linking to launcher page, copy IP
            if (!this.getAttribute('href') || this.getAttribute('href') === '#') {
                e.preventDefault();
                const serverIP = 'play.lapexnw.com.tr';

                navigator.clipboard.writeText(serverIP).then(() => {
                    const originalHTML = this.innerHTML;
                    this.innerHTML = '<i class="fas fa-check"></i> IP Kopyalandı!';

                    setTimeout(() => {
                        this.innerHTML = originalHTML;
                    }, 2000);
                }).catch(err => {
                    console.error('Clipboard copy failed:', err);
                });
            }
        });
    }


    // ========== PLAYER COUNT UPDATE (Demo - Replace with actual API) ==========
    const updatePlayerCount = () => {
        const playerCountEl = document.getElementById('player-count');
        if (playerCountEl) {
            // Replace with actual server API call
            // For demo: random number between 100-500
            const demoCount = Math.floor(Math.random() * 400) + 100;
            playerCountEl.textContent = `${demoCount} Oyuncu Online`;
        }
    };

    updatePlayerCount();
    // Update every 10 seconds
    setInterval(updatePlayerCount, 10000);


    // ========== ADD STAGGER-ITEM CLASS to CARDS ==========
    // Automatically add stagger-item class to service and stat cards for animation
    document.querySelectorAll('.service-card').forEach(card => {
        if (!card.classList.contains('stagger-item')) {
            card.classList.add('stagger-item');
        }
    });

    document.querySelectorAll('.stat-card').forEach(card => {
        if (!card.classList.contains('stagger-item')) {
            card.classList.add('stagger-item');
        }
    });


    // ========== PERFORMANCE MONITORING (Dev Only) ==========
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        let fps = 0;
        let lastTime = performance.now();

        const measureFPS = () => {
            const currentTime = performance.now();
            fps = Math.round(1000 / (currentTime - lastTime));
            lastTime = currentTime;

            // Log FPS occasionally (every 60 frames)
            if (Math.random() < 0.016) {
                console.log('FPS:', fps);
            }

            requestAnimationFrame(measureFPS);
        };

        requestAnimationFrame(measureFPS);
    }

    console.log('🚀 Lapex Network - Premium animations loaded successfully!');
});


// ========== FEATURE LIST ANIMATION TRIGGER ==========
// Special handling for about section feature list
const aboutSection = document.querySelector('.about');
if (aboutSection) {
    const aboutText = aboutSection.querySelector('.about-text');

    const aboutObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                aboutObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.3
    });

    if (aboutText) {
        aboutObserver.observe(aboutText);
    }
}
