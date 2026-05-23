// ======================================================
// COUNTER-STRIKE EVOLUTION
// MAIN JAVASCRIPT
// ======================================================



// ======================================================
// IMAGE COMPARISON SLIDER
// ======================================================

const sliderRange = document.getElementById('slider-range');
const afterImg = document.getElementById('after-img');
const line = document.getElementById('line');
const handle = document.getElementById('handle');

if (sliderRange && afterImg && line && handle) {

    sliderRange.addEventListener('input', (e) => {

        const value = e.target.value + '%';

        afterImg.style.width = value;

        line.style.left = value;
        handle.style.left = value;

    });

}



// ======================================================
// MECHANICS CARDS FLIP
// ======================================================

document.querySelectorAll('.mech-card').forEach(card => {

    card.addEventListener('click', () => {

        card.classList.toggle('active');

    });

});



// ======================================================
// INTERSECTION OBSERVER ANIMATIONS
// ======================================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add('visible');

        }

    });

}, {
    threshold: 0.15
});

document.querySelectorAll('.fade-in-up').forEach(el => {

    observer.observe(el);

});



// ======================================================
// SMOOTH SCROLL
// ======================================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener('click', function (e) {

        const targetId = this.getAttribute('href');

        if (targetId.length > 1) {

            e.preventDefault();

            const target = document.querySelector(targetId);

            if (target) {

                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

            }

        }

    });

});



// ======================================================
// HEADER SCROLL EFFECT
// ======================================================

const header = document.querySelector('header');

window.addEventListener('scroll', () => {

    if (!header) return;

    if (window.scrollY > 40) {

        header.classList.add('scrolled');

    } else {

        header.classList.remove('scrolled');

    }

});



// ======================================================
// ACTIVE NAVIGATION LINKS
// ======================================================

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a');

window.addEventListener('scroll', () => {

    let currentSection = '';

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 200;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute('id');

        }

    });

    navLinks.forEach(link => {

        link.classList.remove('active');

        if (link.getAttribute('href') === `#${currentSection}`) {

            link.classList.add('active');

        }

    });

});



// ======================================================
// PARALLAX HERO EFFECT
// ======================================================

const heroSection = document.querySelector('.hero');

window.addEventListener('scroll', () => {

    if (!heroSection) return;

    const scrollPosition = window.pageYOffset;

    heroSection.style.backgroundPositionY =
        scrollPosition * 0.5 + 'px';

});



// ======================================================
// MEDIA CARDS LIGHT EFFECT
// ======================================================

document.querySelectorAll('.media-card').forEach(card => {

    card.addEventListener('mousemove', (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--x', `${x}px`);
        card.style.setProperty('--y', `${y}px`);

    });

});



// ======================================================
// LEGEND CARDS 3D EFFECT
// ======================================================

document.querySelectorAll('.legend-card').forEach(card => {

    card.addEventListener('mousemove', (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = ((x / rect.width) - 0.5) * 10;
        const rotateX = ((y / rect.height) - 0.5) * -10;

        card.style.transform = `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateY(-6px)
        `;

    });

    card.addEventListener('mouseleave', () => {

        card.style.transform = `
            perspective(1000px)
            rotateX(0deg)
            rotateY(0deg)
            translateY(0px)
        `;

    });

});



// ======================================================
// HISTORY CARDS HOVER EFFECT
// ======================================================

document.querySelectorAll('.history-card').forEach(card => {

    card.addEventListener('mouseenter', () => {

        card.style.transform = 'translateY(-8px)';

    });

    card.addEventListener('mouseleave', () => {

        card.style.transform = 'translateY(0px)';

    });

});



// ======================================================
// BUY MENU CARDS EFFECT
// ======================================================

document.querySelectorAll('.bm-card').forEach(card => {

    card.addEventListener('mouseenter', () => {

        card.style.transform = `
            translateY(-10px)
            scale(1.01)
        `;

    });

    card.addEventListener('mouseleave', () => {

        card.style.transform = `
            translateY(0px)
            scale(1)
        `;

    });

});



// ======================================================
// BUTTON RIPPLE EFFECT
// ======================================================

document.querySelectorAll('.history-back-btn').forEach(button => {

    button.addEventListener('click', function (e) {

        const ripple = document.createElement('span');

        ripple.classList.add('ripple');

        const rect = this.getBoundingClientRect();

        ripple.style.left =
            `${e.clientX - rect.left}px`;

        ripple.style.top =
            `${e.clientY - rect.top}px`;

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});



// ======================================================
// IMAGE LOADING ANIMATION
// ======================================================

document.querySelectorAll('img').forEach(img => {

    img.addEventListener('load', () => {

        img.classList.add('loaded');

    });

});



// ======================================================
// CUSTOM CURSOR GLOW
// ======================================================

const cursorGlow = document.createElement('div');

cursorGlow.classList.add('cursor-glow');

document.body.appendChild(cursorGlow);

document.addEventListener('mousemove', (e) => {

    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';

});



// ======================================================
// PREVENT ANIMATION BUGS
// ======================================================

window.addEventListener('load', () => {

    document.querySelectorAll('.fade-in-up').forEach(el => {

        el.classList.add('visible');

    });

});



// ======================================================
// MOBILE MENU SAFETY
// ======================================================

const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mobileNav = document.querySelector('.mobile-nav');

if (mobileMenuBtn && mobileNav) {

    mobileMenuBtn.addEventListener('click', () => {

        mobileNav.classList.toggle('active');

    });

}



// ======================================================
// CONSOLE SIGNATURE
// ======================================================

console.log(`
========================================
COUNTER-STRIKE EVOLUTION
Interactive Educational Project
Team Spilic
========================================
`);