// JavaScript untuk animasi interaktif di desain web

// Fungsi untuk animasi scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.project-card, .skill-badge, .about-visual, .stat-item');

    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;

        if (elementTop < window.innerHeight - 100 && elementBottom > 0) {
            element.classList.add('animate-in');
        }
    });
}

// Fungsi untuk animasi hover pada project cards
function addHoverEffects() {
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-10px) scale(1.05)';
            card.style.boxShadow = '0 20px 40px rgba(0,0,0,0.2)';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
            card.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
        });
    });
}

// Fungsi untuk animasi klik pada tombol
function addButtonAnimations() {
    const buttons = document.querySelectorAll('.btn, .project-link');

    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            // Efek ripple
            const ripple = document.createElement('span');
            ripple.classList.add('ripple-effect');
            button.appendChild(ripple);

            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = e.clientX - rect.left - size / 2 + 'px';
            ripple.style.top = e.clientY - rect.top - size / 2 + 'px';

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// Fungsi untuk animasi navbar saat scroll
function animateNavbar() {
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > lastScrollTop) {
            // Scroll down
            navbar.style.transform = 'translateY(-100%)';
        } else {
            // Scroll up
            navbar.style.transform = 'translateY(0)';
        }

        if (scrollTop > 100) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }

        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });
}

// Fungsi untuk animasi floating elements
function animateFloatingElements() {
    const floatingElements = document.querySelectorAll('.floating-elements i');

    floatingElements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.5}s`;
        element.classList.add('floating-animation');
    });
}

// Fungsi untuk smooth scroll pada navigasi
function smoothScroll() {
    const navLinks = document.querySelectorAll('nav a');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Inisialisasi semua animasi saat DOM loaded
document.addEventListener('DOMContentLoaded', () => {
    animateOnScroll();
    addHoverEffects();
    addButtonAnimations();
    animateNavbar();
    animateFloatingElements();
    smoothScroll();

    // Event listener untuk scroll
    window.addEventListener('scroll', animateOnScroll);
});

// Fungsi untuk animasi loading (opsional)
function addLoadingAnimation() {
    const body = document.body;
    body.classList.add('loading');

    window.addEventListener('load', () => {
        setTimeout(() => {
            body.classList.remove('loading');
            body.classList.add('loaded');
        }, 500);
    });
}

// Panggil fungsi loading
addLoadingAnimation();