/* ========================================
   SHINJA - Main JavaScript
   ======================================== */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all modules
    initThemeToggle();
    initMobileMenu();
    initNavbarScroll();
    initSakuraAnimation();
    
    // Add page loaded class for animations
    document.body.classList.add('page-loaded');
});

/* ========================================
   Theme Toggle (Dark/Light Mode)
   ======================================== */
function initThemeToggle() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    
    // Check for saved preference or default to dark
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        htmlElement.classList.add('dark');
    } else if (savedTheme === 'light') {
        htmlElement.classList.remove('dark');
    } else {
        // Default to dark for this themed site
        htmlElement.classList.add('dark');
    }
    
    // Toggle theme on button click
    themeToggleBtn.addEventListener('click', function() {
        htmlElement.classList.toggle('dark');
        
        if (htmlElement.classList.contains('dark')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }
    });
}

/* ========================================
   Mobile Menu
   ======================================== */
function initMobileMenu() {
    const menuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (!menuBtn || !mobileMenu) return;
    
    menuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('active');
        
        // Update button icon
        const icon = menuBtn.querySelector('.material-icons-outlined');
        if (mobileMenu.classList.contains('active')) {
            icon.textContent = 'close';
            document.body.style.overflow = 'hidden';
        } else {
            icon.textContent = 'menu';
            document.body.style.overflow = '';
        }
    });
    
    // Close menu when clicking on a link
    const mobileLinks = mobileMenu.querySelectorAll('.mobile-nav-link');
    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            menuBtn.querySelector('.material-icons-outlined').textContent = 'menu';
            document.body.style.overflow = '';
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!mobileMenu.contains(e.target) && !menuBtn.contains(e.target) && mobileMenu.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            menuBtn.querySelector('.material-icons-outlined').textContent = 'menu';
            document.body.style.overflow = '';
        }
    });
}

/* ========================================
   Navbar Scroll Effect
   ======================================== */
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    let lastScrollY = window.scrollY;
    let ticking = false;
    
    function updateNavbar() {
        const scrollY = window.scrollY;
        
        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Optional: Hide navbar on scroll down, show on scroll up
        // if (scrollY > lastScrollY && scrollY > 100) {
        //     navbar.style.transform = 'translateY(-100%)';
        // } else {
        //     navbar.style.transform = 'translateY(0)';
        // }
        
        lastScrollY = scrollY;
        ticking = false;
    }
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateNavbar);
            ticking = true;
        }
    });
}

/* ========================================
   Sakura Falling Animation
   ======================================== */
function initSakuraAnimation() {
    const container = document.getElementById('sakura-container');
    if (!container) return;
    
    const MAX_SAKURA = 40;
    let sakuraCount = 0;
    
    function createSakura() {
        if (sakuraCount >= MAX_SAKURA) return;
        
        const sakura = document.createElement('div');
        sakura.classList.add('sakura');
        
        // Randomize properties
        const startLeft = Math.random() * 100;
        const size = Math.random() * 10 + 5;
        const duration = Math.random() * 8 + 6;
        const delay = Math.random() * 5;
        const hue = Math.random() * 20 - 10; // Slight color variation
        
        sakura.style.cssText = `
            left: ${startLeft}vw;
            width: ${size}px;
            height: ${size}px;
            animation: falling-sakura ${duration}s linear ${delay}s infinite;
            filter: hue-rotate(${hue}deg);
        `;
        
        container.appendChild(sakura);
        sakuraCount++;
    }
    
    // Create initial batch
    for (let i = 0; i < 25; i++) {
        createSakura();
    }
    
    // Add more sakura periodically
    setInterval(() => {
        if (sakuraCount < MAX_SAKURA) {
            createSakura();
        }
    }, 2000);
}

/* ========================================
   Smooth Scroll for Anchor Links
   ======================================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

/* ========================================
   Utility Functions
   ======================================== */

// Debounce function for performance
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for performance
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Check if element is in viewport
function isInViewport(element, threshold = 0) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top <= (window.innerHeight || document.documentElement.clientHeight) - threshold &&
        rect.bottom >= threshold
    );
}
