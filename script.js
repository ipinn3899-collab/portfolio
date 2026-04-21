// 1. Typing Effect Logic
const texts = ["Flutter Developer", "Mobile App Engineer", "Dart Enthusiast", "Cross-Platform Creator"];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";
let isDeleting = false;

function typeWriterEffect() {
    const typedTextElement = document.getElementById("typed-text");
    if (!typedTextElement) return;

    if (count === texts.length) {
        count = 0;
    }
    currentText = texts[count];

    if (isDeleting) {
        letter = currentText.slice(0, --index);
    } else {
        letter = currentText.slice(0, ++index);
    }

    typedTextElement.textContent = letter;

    let typeSpeed = 100;
    if (isDeleting) {
        typeSpeed /= 2;
    }

    if (!isDeleting && letter.length === currentText.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && letter.length === 0) {
        isDeleting = false;
        count++;
        typeSpeed = 500;
    }

    setTimeout(typeWriterEffect, typeSpeed);
}
typeWriterEffect();

// Theme User Logic
const themeModeBtn = document.getElementById('theme-mode-btn');
const sunIcon = document.getElementById('sun-icon');
const moonIcon = document.getElementById('moon-icon');

function getPrimaryColor() {
    return document.body.classList.contains('light-mode') ? '#0066ff' : '#00ffcc';
}

// Initial Theme Setup based on saving
function applyTheme(isLight) {
    if (isLight) {
        document.body.classList.add('light-mode');
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
    } else {
        document.body.classList.remove('light-mode');
        sunIcon.style.display = 'block';
        moonIcon.style.display = 'none';
    }
}

if(localStorage.getItem('theme') === 'light') {
    applyTheme(true);
} else {
    applyTheme(false);
}

themeModeBtn.addEventListener('click', () => {
    let isLight = !document.body.classList.contains('light-mode');
    applyTheme(isLight);
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
});


// 2. Buttons & Interactions
document.getElementById('scroll-top').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

const emailBtn = document.getElementById('direct-email');
if (emailBtn) {
    emailBtn.addEventListener('click', () => {
        const email = "kafin.adzka@example.com";
        navigator.clipboard.writeText(email).then(() => {
            const originalText = emailBtn.innerHTML;
            emailBtn.innerHTML = "Copied to clipboard!";
            setTimeout(() => {
                emailBtn.innerHTML = originalText;
            }, 2000);
        });
    });
}

// Preloader Logic
window.addEventListener('load', () => {
    setTimeout(() => {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.visibility = 'hidden';
            }, 800);
        }
    }, 1500);
});

// 3. Scroll Reveal Animations (Intersection Observer)
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    const hiddenElements = document.querySelectorAll('.reveal');
    hiddenElements.forEach((el) => observer.observe(el));
});
