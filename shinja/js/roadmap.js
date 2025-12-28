/* SHINJA Roadmap Page JavaScript */
document.addEventListener('DOMContentLoaded', function () {
    initTimelineAnimations();
    initVideoPreview();
});

function initTimelineAnimations() {
    const phases = document.querySelectorAll('.phase-item');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 150);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    phases.forEach(phase => {
        phase.style.opacity = '0';
        phase.style.transform = 'translateY(30px)';
        phase.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(phase);
    });
}

function initVideoPreview() {
    const preview = document.querySelector('.video-preview');
    if (!preview) return;
    preview.addEventListener('click', () => {
        alert('Video player would open here. This is a demo.');
    });
}
