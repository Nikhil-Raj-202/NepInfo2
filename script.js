// Animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el);
});

// Add hover effects and interactions
document.addEventListener('DOMContentLoaded', function() {
    // Add click effects to cards
    document.querySelectorAll('.point-card, .challenge-card, .stakeholder-card').forEach(card => {
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });

    // Smooth scrolling for better experience
    document.documentElement.style.scrollBehavior = 'smooth';

    // Add parallax effect to header
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const header = document.querySelector('.header');
        const rate = scrolled * -0.5;
        header.style.transform = `translateY(${rate}px)`;
    });
});

// Interactive timeline dots
document.querySelectorAll('.timeline-dot').forEach(dot => {
    dot.addEventListener('mouseenter', function() {
        this.style.transform = 'translate(-50%, -50%) scale(1.5)';
        this.style.boxShadow = '0 0 25px rgba(78, 205, 196, 0.8)';
    });
    
    dot.addEventListener('mouseleave', function() {
        this.style.transform = 'translate(-50%, -50%) scale(1)';
        this.style.boxShadow = '0 0 15px rgba(78, 205, 196, 0.5)';
    });
});