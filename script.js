// ===== Custom Cursor =====
const cursor = document.querySelector('.cursor');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

document.querySelectorAll('a, button, .nav-pill, .project-card, .contact-link-pill, .download-btn').forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
});

// ===== Smooth Scroll for Navigation Links =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const targetPosition = target.offsetTop - 20;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Scroll Animations =====
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const animateOnScroll = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Add animation classes to elements
document.querySelectorAll('.section-header, .section-line, .about-container, .about-headline, .about-right, .about-photos, .projects-category, .project-item, .tech-marquee-container, .tech-cards, .tech-card, .cv-simple, .contact-container, .contact-title, .contact-text, .contact-email, .contact-links').forEach(el => {
    el.classList.add('animate-on-scroll');
    animateOnScroll.observe(el);
});

// Section reveal animation
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('section-visible');
        }
    });
}, {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
});

document.querySelectorAll('.section').forEach(section => {
    section.classList.add('section-animate');
    sectionObserver.observe(section);
});

// ===== Stagger animation for project cards =====
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.1}s`;
});

// ===== Page Load Animation =====
document.addEventListener('DOMContentLoaded', () => {
    // Fade in body
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);

    // Animate hero elements on load
    const heroElements = document.querySelectorAll('.hero-name, .hero-build-box, .hero-photo');
    heroElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        setTimeout(() => {
            el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 300 + (index * 150));
    });
});

// ===== Card Hover Effects =====
projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-8px)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});

// ===== Nav Pill Active State =====
const sections = document.querySelectorAll('.section');
const navPills = document.querySelectorAll('.nav-pill');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    navPills.forEach(pill => {
        pill.classList.remove('active');
        if (pill.getAttribute('href') === `#${current}`) {
            pill.classList.add('active');
        }
    });
});

// ===== Typing effect for hero (optional) =====
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.innerHTML = '';

    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    type();
}

// ===== Parallax on scroll for decorative elements =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;

    // Subtle parallax on hero elements
    const buildBox = document.querySelector('.hero-build-box');
    if (buildBox) {
        buildBox.style.transform = `rotate(-3deg) translateY(${scrolled * 0.1}px)`;
    }

    const photoPlaceholder = document.querySelector('.photo-placeholder');
    if (photoPlaceholder) {
        photoPlaceholder.style.transform = `translateY(${scrolled * -0.05}px)`;
    }
});

// ===== Lightbox =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
let currentLightboxImages = [];
let currentLightboxIndex = 0;

document.querySelectorAll('.lightbox-trigger').forEach(img => {
    img.addEventListener('click', (e) => {
        const carousel = e.target.closest('.project-carousel');
        if (carousel) {
            currentLightboxImages = Array.from(carousel.querySelectorAll('.lightbox-trigger')).map(img => img.src);
            currentLightboxIndex = currentLightboxImages.indexOf(e.target.src);
        } else {
            currentLightboxImages = [e.target.src];
            currentLightboxIndex = 0;
        }
        lightboxImg.src = currentLightboxImages[currentLightboxIndex];
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
        cursor.style.display = 'none';
    });
});

document.querySelector('.lightbox-close').addEventListener('click', () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
    cursor.style.display = 'block';
});

document.querySelector('.lightbox-prev').addEventListener('click', () => {
    currentLightboxIndex = (currentLightboxIndex - 1 + currentLightboxImages.length) % currentLightboxImages.length;
    lightboxImg.src = currentLightboxImages[currentLightboxIndex];
});

document.querySelector('.lightbox-next').addEventListener('click', () => {
    currentLightboxIndex = (currentLightboxIndex + 1) % currentLightboxImages.length;
    lightboxImg.src = currentLightboxImages[currentLightboxIndex];
});

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        cursor.style.display = 'block';
    }
});

document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        cursor.style.display = 'block';
    } else if (e.key === 'ArrowLeft') {
        currentLightboxIndex = (currentLightboxIndex - 1 + currentLightboxImages.length) % currentLightboxImages.length;
        lightboxImg.src = currentLightboxImages[currentLightboxIndex];
    } else if (e.key === 'ArrowRight') {
        currentLightboxIndex = (currentLightboxIndex + 1) % currentLightboxImages.length;
        lightboxImg.src = currentLightboxImages[currentLightboxIndex];
    }
});

// ===== Project Tabs =====
document.querySelectorAll('.project-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        // Update active tab
        document.querySelectorAll('.project-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        // Show corresponding panel
        const tabName = tab.dataset.tab;
        document.querySelectorAll('.projects-panel').forEach(panel => panel.classList.remove('active'));
        document.getElementById(`${tabName}-panel`).classList.add('active');
    });
});

// ===== Project Carousel =====
document.querySelectorAll('.project-carousel').forEach(carousel => {
    const slides = carousel.querySelectorAll('.carousel-slide');
    const dots = carousel.querySelectorAll('.dot');
    const prevBtn = carousel.querySelector('.carousel-prev');
    const nextBtn = carousel.querySelector('.carousel-next');

    if (slides.length <= 1) return;

    let currentIndex = 0;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        currentIndex = index;
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            const newIndex = (currentIndex - 1 + slides.length) % slides.length;
            showSlide(newIndex);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            const newIndex = (currentIndex + 1) % slides.length;
            showSlide(newIndex);
        });
    }

    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => showSlide(i));
    });
});

// ===== Add hover sound effect class (for future use) =====
document.querySelectorAll('.nav-pill, .project-card, .contact-link-pill, .download-btn').forEach(el => {
    el.addEventListener('mouseenter', () => {
        el.classList.add('hovering');
    });

    el.addEventListener('mouseleave', () => {
        el.classList.remove('hovering');
    });
});
