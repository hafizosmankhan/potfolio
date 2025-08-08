
// NAVBAR ANIMATION (GSAP)
var navbar = gsap.timeline();

navbar.from('.nav-logo, .nav-menu a', {
    y: -20,
    duration: 2,
    opacity: 0,
    delay: 0.5,
    stagger: 0.3,
});

// navbar.from('.nav-menu a', {
//     y: -20,
//     duration: 2,
//     opacity: 0,
//     delay: 0.1,
//     stagger: 0.3,
// });

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 100;
        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});

// navbar js

// TYPING EFFECT IN HERO SECTION (Typed.js)
var typing = new Typed('.hero-sec-typing-txt', {
    strings: [
        "Hello, I'm Usman Khan",
        "I'm a Front-End Developer",
        "I'm a Social Media Manager",
        "I'm a Graphic Designer"
    ],
    typeSpeed: 70,
    backSpeed: 60,
    backDelay: 1000,
    startDelay: 500,
    loop: true,
    smartBackspace: true,
    showCursor: false
});

// HOVER EFFECT ON BUTTON
const heroSecBtn = document.querySelector('.hero-sec-btn');
const arrowRight = document.querySelector('.fa-arrow-right');

if (heroSecBtn && arrowRight) {
    heroSecBtn.addEventListener('mouseenter', () => {
        arrowRight.style.transform = 'translateX(5px)';
    });

    heroSecBtn.addEventListener('mouseleave', () => {
        arrowRight.style.transform = 'translateX(0)';
    });
}

particlesJS("particles-js", {
    "particles": {
        "number": {
            "value": 80,
            "density": { "enable": true, "value_area": 800 }
        },
        "color": { "value": "#ffffff" },
        "shape": { "type": "circle" },
        "opacity": { "value": 0.5 },
        "size": { "value": 3 },
        "line_linked": {
            "enable": true,
            "distance": 150,
            "color": "#ffffff",
            "opacity": 0.4,
            "width": 1
        },
        "move": { "enable": true, "speed": 6 }
    },
    "interactivity": {
        "detect_on": "canvas",
        "events": {
            "onhover": { "enable": true, "mode": "repulse" },
            "onclick": { "enable": true, "mode": "push" }
        },
        "modes": {
            "repulse": { "distance": 100 },
            "push": { "particles_nb": 4 }
        }
    },
    "retina_detect": true
});


