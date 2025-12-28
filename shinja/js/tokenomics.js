/* ========================================
   SHINJA - Tokenomics Page JavaScript
   ======================================== */

document.addEventListener('DOMContentLoaded', function () {
    initPetalAnimation();
    initChartAnimation();
    initPillarAnimations();
});

/* ========================================
   Petal Falling Animation
   ======================================== */
function initPetalAnimation() {
    const container = document.getElementById('petal-container');
    if (!container) return;

    const MAX_PETALS = 20;
    let petalCount = 0;

    function createPetal() {
        if (petalCount >= MAX_PETALS) return;

        const petal = document.createElement('div');
        petal.classList.add('petal');

        // Randomize properties
        const startLeft = Math.random() * 100;
        const size = Math.random() * 8 + 4;
        const duration = Math.random() * 8 + 8;
        const delay = Math.random() * 8;

        petal.style.cssText = `
            left: ${startLeft}vw;
            width: ${size}px;
            height: ${size}px;
            animation: falling-petal ${duration}s linear ${delay}s infinite;
        `;

        container.appendChild(petal);
        petalCount++;
    }

    // Create initial batch
    for (let i = 0; i < 12; i++) {
        createPetal();
    }

    // Add more petals periodically
    setInterval(() => {
        if (petalCount < MAX_PETALS) {
            createPetal();
        }
    }, 3000);
}

/* ========================================
   Chart Animation
   ======================================== */
function initChartAnimation() {
    const chart = document.querySelector('.donut-chart');
    if (!chart) return;

    // Animate chart on scroll into view
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                chart.classList.add('animate-in');

                // Animate center value
                const centerValue = chart.querySelector('.center-value');
                if (centerValue) {
                    animateValue(centerValue, 0, 50, 1500);
                }

                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    observer.observe(chart);
}

function animateValue(element, start, end, duration) {
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease out cubic
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(start + (end - start) * easeProgress);

        element.textContent = current + '%';

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

/* ========================================
   Pillar Card Animations
   ======================================== */
function initPillarAnimations() {
    const cards = document.querySelectorAll('.pillar-card');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Override visibility class for pillar cards
document.head.insertAdjacentHTML('beforeend', `
    <style>
        .pillar-card.visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
        
        .donut-chart {
            opacity: 0;
            transform: scale(0.8) rotate(-90deg);
            transition: all 1s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        
        .donut-chart.animate-in {
            opacity: 1;
            transform: scale(1) rotate(0deg);
        }
    </style>
`);

/* ========================================
   Stats Counter Animation
   ======================================== */
function initStatsAnimation() {
    const statValues = document.querySelectorAll('.stat-value');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-count');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statValues.forEach(stat => observer.observe(stat));
}

/* ========================================
   Smooth Hover Effects for Cards
   ======================================== */
document.querySelectorAll('.pillar-card, .tax-card, .utility-item').forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.willChange = 'transform';
    });

    card.addEventListener('mouseleave', function () {
        this.style.willChange = 'auto';
    });
});

/* ========================================
   Parallax Effect for Hero Background
   ======================================== */
function initHeroParallax() {
    const heroBg = document.querySelector('.hero-bg-image img');
    if (!heroBg || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                heroBg.style.transform = `scale(1.05) translateY(${scrolled * 0.3}px)`;
                ticking = false;
            });
            ticking = true;
        }
    });
}

// Initialize parallax
initHeroParallax();  
