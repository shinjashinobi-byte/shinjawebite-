/* SHINJA NFT Page JavaScript */
document.addEventListener('DOMContentLoaded', function () {
    initRankCardAnimations();
    initNFTCardHover();
    initProgressAnimation();
});

/* Rank Card Animations */
function initRankCardAnimations() {
    const cards = document.querySelectorAll('.rank-card');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
}

/* NFT Card Hover Effect */
function initNFTCardHover() {
    const card = document.querySelector('.nft-card-wrapper');
    if (!card) return;

    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    });
}

/* Progress Bar Animation */
function initProgressAnimation() {
    const progressFill = document.querySelector('.progress-fill');
    if (!progressFill) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                progressFill.style.width = '75%';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    progressFill.style.width = '0%';
    progressFill.style.transition = 'width 1.5s ease-out';
    observer.observe(progressFill);
}
