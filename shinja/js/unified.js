/* SHINJA Unified Single-Page JavaScript */
document.addEventListener('DOMContentLoaded', function () {
    initSmoothScroll();
    initActiveNavHighlight();
    initMobileMenuClose();
    initVideoCarousel();
});

/* Video Carousel */
function initVideoCarousel() {
    const cards = document.querySelectorAll('.video-card');
    const dots = document.querySelectorAll('.nav-dot');
    if (!cards.length) return;

    let currentIndex = 0;
    const totalCards = cards.length;

    function showCard(index) {
        currentIndex = index;
        cards.forEach((card, i) => {
            card.classList.remove('active');
            const offset = (i - currentIndex + totalCards) % totalCards;
            card.setAttribute('data-index', offset);
            if (offset === 0) card.classList.add('active');
        });
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }

    // Click on dots
    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => showCard(i));
    });

    // Click on active card to go to next
    cards.forEach(card => {
        card.addEventListener('click', () => {
            if (card.classList.contains('active')) {
                showCard((currentIndex + 1) % totalCards);
            }
        });
    });

    // Auto-rotate every 5 seconds
    setInterval(() => {
        showCard((currentIndex + 1) % totalCards);
    }, 5000);
}

/* Smooth Scroll for Anchor Links */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = document.querySelector('.nav').offsetHeight;
                const targetPosition = target.offsetTop - navHeight;
                window.scrollTo({ top: targetPosition, behavior: 'smooth' });
                // Close mobile menu if open
                document.getElementById('mobile-menu').classList.remove('active');
            }
        });
    });
}

/* Highlight Active Nav Link on Scroll */
function initActiveNavHighlight() {
    const sections = document.querySelectorAll('.section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    const observerOptions = { root: null, rootMargin: '-50% 0px', threshold: 0 };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => observer.observe(section));
}

/* Close Mobile Menu on Link Click */
function initMobileMenuClose() {
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            document.getElementById('mobile-menu').classList.remove('active');
        });
    });
}

/* Copy Contract Address */
function copyContract() {
    const address = document.getElementById('ca-text').textContent;
    navigator.clipboard.writeText(address).then(() => {
        const copied = document.getElementById('ca-copied');
        const icon = document.getElementById('ca-icon');
        copied.classList.add('show');
        icon.textContent = 'check_circle';
        setTimeout(() => {
            copied.classList.remove('show');
            icon.textContent = 'content_copy';
        }, 2000);
    });
}
