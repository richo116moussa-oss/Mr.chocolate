document.addEventListener('DOMContentLoaded', () => {
    
    // Initial animations for hero section elements
    setTimeout(() => {
        document.querySelector('.tagline').classList.add('visible');
    }, 100);

    setTimeout(() => {
        document.querySelector('.main-title').classList.add('visible');
    }, 300);

    setTimeout(() => {
        document.querySelector('.logo-container').classList.add('visible');
    }, 500);

    setTimeout(() => {
        document.querySelector('.social-contact').classList.add('visible');
    }, 700);


    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    // Observe all scroll-animated elements
    const scrollElements = document.querySelectorAll('.slide-up-scroll');
    scrollElements.forEach(el => {
        observer.observe(el);
    });

});
