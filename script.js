/* ================================
   MODERN BIRTHDAY WEBSITE - JAVASCRIPT
   Premium Interactive Features
   ================================ */

gsap.registerPlugin(ScrollTrigger);

// ================================
// INITIALIZATION
// ================================

document.addEventListener('DOMContentLoaded', () => {
    setupPageLoad();
    setupScrollAnimations();
    setupNavigation();
    setupCounterAnimation();
    setupFormHandling();
    setupGuestbookLocalStorage();
    setupParallaxEffect();
});

// ================================
// PAGE LOAD ANIMATION
// ================================

function setupPageLoad() {
    triggerConfetti();
    
    // Add loaded state
    document.body.classList.add('loaded');
    
    console.log('✨ Happy Birthday Wiwit Aulia! 🎉');
    console.log('🎂 May your day be filled with joy and wonderful moments!');
}

// ================================
// NAVIGATION
// ================================

function toggleMenu() {
    const menu = document.querySelector('.navbar-menu');
    menu.classList.toggle('active');
}

function closeMenu() {
    const menu = document.querySelector('.navbar-menu');
    menu.classList.remove('active');
}

function scrollToSection(sectionId) {
    closeMenu();
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// ================================
// SCROLL ANIMATIONS WITH GSAP
// ================================

function setupScrollAnimations() {
    // Message section
    gsap.to('.message-paragraph', {
        scrollTrigger: {
            trigger: '.message-section',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        opacity: 1,
        y: 0,
        stagger: 0.2,
        duration: 0.8
    });

    // Gallery cards
    gsap.to('.gallery-card', {
        scrollTrigger: {
            trigger: '.memories-section',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        opacity: 1,
        y: 0,
        stagger: 0.2,
        duration: 0.8
    });

    // Wishes
    gsap.to('.wish-item', {
        scrollTrigger: {
            trigger: '.wishes-section',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        opacity: 1,
        y: 0,
        stagger: 0.15,
        duration: 0.8
    });

    // Guestbook
    gsap.to('.guestbook-form', {
        scrollTrigger: {
            trigger: '.guestbook-section',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        opacity: 1,
        x: 0,
        duration: 0.8
    });

    gsap.to('.guestbook-messages', {
        scrollTrigger: {
            trigger: '.guestbook-section',
            start: 'top 80%',
            toggleActions: 'play none none reverse'
        },
        opacity: 1,
        x: 0,
        duration: 0.8,
        delay: 0.2
    });
}

// ================================
// COUNTER ANIMATION
// ================================

function setupCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                animateCounter(entry.target);
                entry.target.classList.add('counted');
            }
        });
    }, observerOptions);

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element) {
    const target = parseInt(element.dataset.target);
    const duration = 2;
    let current = 0;

    const increment = target / (duration * 60);

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };

    updateCounter();
}

// ================================
// LIGHTBOX
// ================================

const galleryImages = [
    'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="800"%3E%3Cdefs%3E%3ClinearGradient id="grad1" x1="0%25" y1="0%25" x2="100%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:%23FFB4C1;stop-opacity:1" /%3E%3Cstop offset="100%25" style="stop-color:%23FFC2CB;stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width="800" height="800" fill="url(%23grad1)"/%3E%3Ccircle cx="150" cy="150" r="100" fill="%23E63946" opacity="0.3"/%3E%3Ccircle cx="700" cy="700" r="150" fill="%23FFFFFF" opacity="0.2"/%3E%3Ctext x="50%25" y="35%25" font-size="120" text-anchor="middle" fill="%23FFFFFF" font-family="serif" font-weight="bold"%3E💕%3C/text%3E%3Ctext x="50%25" y="60%25" font-size="80" text-anchor="middle" fill="%23E63946" font-family="serif" font-weight="bold"%3EMomen Spesial%3C/text%3E%3Ctext x="50%25" y="85%25" font-size="50" text-anchor="middle" fill="%23FFFFFF" font-family="serif"%3EKetawa Bersama%3C/text%3E%3C/svg%3E',
    'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="800"%3E%3Cdefs%3E%3ClinearGradient id="grad2" x1="0%25" y1="0%25" x2="100%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:%23E63946;stop-opacity:0.9" /%3E%3Cstop offset="100%25" style="stop-color:%23F77F88;stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width="800" height="800" fill="url(%23grad2)"/%3E%3Crect x="80" y="80" width="640" height="640" fill="none" stroke="%23FFFFFF" stroke-width="8" opacity="0.3"/%3E%3Ctext x="50%25" y="35%25" font-size="120" text-anchor="middle" fill="%23FFFFFF" font-family="serif" font-weight="bold"%3E✨%3C/text%3E%3Ctext x="50%25" y="60%25" font-size="80" text-anchor="middle" fill="%23FFFFFF" font-family="serif" font-weight="bold"%3EPetualangan%3C/text%3E%3Ctext x="50%25" y="85%25" font-size="50" text-anchor="middle" fill="%23FFB4C1" font-family="serif"%3EBersama Sahabat%3C/text%3E%3C/svg%3E',
    'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="800"%3E%3Cdefs%3E%3ClinearGradient id="grad3" x1="0%25" y1="0%25" x2="100%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:%23F77F88;stop-opacity:1" /%3E%3Cstop offset="100%25" style="stop-color:%23FDBAD7;stop-opacity:1" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width="800" height="800" fill="url(%23grad3)"/%3E%3Ccircle cx="400" cy="400" r="200" fill="%23FFFFFF" opacity="0.15"/%3E%3Cpath d="M 400 120 Q 480 250 400 380 Q 320 250 400 120" fill="%23FFFFFF" opacity="0.2"/%3E%3Ctext x="50%25" y="30%25" font-size="120" text-anchor="middle" fill="%23E63946" font-family="serif" font-weight="bold"%3E💫%3C/text%3E%3Ctext x="50%25" y="58%25" font-size="80" text-anchor="middle" fill="%23FFFFFF" font-family="serif" font-weight="bold"%3EKepercayaan%3C/text%3E%3Ctext x="50%25" y="82%25" font-size="50" text-anchor="middle" fill="%23E63946" font-family="serif"%3EDan Persahabatan%3C/text%3E%3C/svg%3E'
];

function openLightbox(index) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    
    if (galleryImages[index]) {
        lightboxImage.src = galleryImages[index];
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Animation
        gsap.fromTo('#lightbox', 
            { opacity: 0 },
            { opacity: 1, duration: 0.3 }
        );
    }
}

function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close lightbox with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeLightbox();
    }
});

// ================================
// FORM HANDLING
// ================================

function setupFormHandling() {
    const form = document.querySelector('.guestbook-form');
    if (form) {
        form.addEventListener('submit', addMessage);
    }
}

function addMessage(event) {
    event.preventDefault();
    
    const nameInput = document.getElementById('guestName');
    const messageInput = document.getElementById('guestMessage');
    const messagesContainer = document.getElementById('guestbookMessages');
    
    if (nameInput.value.trim() && messageInput.value.trim()) {
        const messageObj = {
            name: nameInput.value,
            message: messageInput.value,
            timestamp: new Date().toLocaleString('id-ID')
        };
        
        // Save to localStorage
        saveMessageToStorage(messageObj);
        
        // Create message element
        const messageElement = createMessageElement(messageObj);
        messagesContainer.insertBefore(messageElement, messagesContainer.firstChild);
        
        // Animate new message
        gsap.fromTo(messageElement,
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 0.5 }
        );
        
        // Clear form
        nameInput.value = '';
        messageInput.value = '';
        
        // Show success feedback
        showSuccessMessage();
    }
}

function createMessageElement(data) {
    const div = document.createElement('div');
    div.className = 'guestbook-item';
    div.innerHTML = `
        <div class="guest-info">
            <span class="guest-name">${escapeHtml(data.name)} ✨</span>
            <span class="guest-date">${data.timestamp}</span>
        </div>
        <p class="guest-message">${escapeHtml(data.message)}</p>
    `;
    return div;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function showSuccessMessage() {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #E63946, #F77F88);
        color: white;
        padding: 1rem 2rem;
        border-radius: 50px;
        box-shadow: 0 8px 24px rgba(230, 57, 70, 0.3);
        z-index: 1500;
        font-weight: 600;
        animation: slideInUp 0.5s ease-out;
    `;
    notification.textContent = '✨ Pesan terkirim! Terima kasih 💖';
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        gsap.to(notification, {
            opacity: 0,
            y: -20,
            duration: 0.3,
            onComplete: () => notification.remove()
        });
    }, 3000);
}

// ================================
// GUESTBOOK STORAGE
// ================================

function saveMessageToStorage(message) {
    const messages = JSON.parse(localStorage.getItem('birthdayMessages') || '[]');
    messages.unshift(message);
    localStorage.setItem('birthdayMessages', JSON.stringify(messages));
}

function setupGuestbookLocalStorage() {
    const messages = JSON.parse(localStorage.getItem('birthdayMessages') || '[]');
    const container = document.getElementById('guestbookMessages');
    
    messages.forEach((msg, index) => {
        if (index < 10) { // Show only last 10 messages
            const element = createMessageElement(msg);
            container.appendChild(element);
        }
    });
}

// ================================
// CONFETTI
// ================================

function triggerConfetti() {
    const colors = ['#E63946', '#FFB4C1', '#F77F88', '#FDBAD7', '#FFD700'];
    
    confetti({
        particleCount: 80,
        angle: 90,
        spread: 120,
        origin: { x: 0.5, y: 0.3 },
        colors: colors,
        gravity: 0.8,
        decay: 0.94,
        scalar: 1,
        velocity: 50,
        drift: 1
    });
    
    // Additional bursts
    setTimeout(() => {
        confetti({
            particleCount: 50,
            angle: 60,
            spread: 100,
            origin: { x: 0.2, y: 0.5 },
            colors: colors,
            gravity: 0.8
        });
    }, 250);

    setTimeout(() => {
        confetti({
            particleCount: 50,
            angle: 120,
            spread: 100,
            origin: { x: 0.8, y: 0.5 },
            colors: colors,
            gravity: 0.8
        });
    }, 500);
}

function triggerFinalConfetti() {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;

    const interval = setInterval(() => {
        const timeLeft = animationEnd - Date.now();

        confetti({
            particleCount: 60,
            angle: Math.random() * 360,
            spread: 100,
            origin: { x: Math.random(), y: Math.random() - 0.1 },
            colors: ['#E63946', '#FFB4C1', '#F77F88', '#FDBAD7', '#FFD700'],
            gravity: 0.7,
            decay: 0.93,
            scalar: 0.8,
            velocity: 40
        });

        if (timeLeft <= 0) {
            clearInterval(interval);
        }
    }, 200);
}

// ================================
// PARALLAX EFFECT
// ================================

function setupParallaxEffect() {
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const stars = document.querySelectorAll('.star');
        
        stars.forEach((star, index) => {
            const speed = (index + 1) * 0.5;
            star.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// ================================
// SMOOTH PAGE SCROLL
// ================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ================================
// PERFORMANCE
// ================================

// Lazy load images
if ('IntersectionObserver' in window) {
    const images = document.querySelectorAll('img[data-src]');
    images.forEach(img => {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
    });
}

// ================================
// ERROR HANDLING
// ================================

window.addEventListener('error', (e) => {
    console.error('Error:', e.error);
});

// ================================
// ACCESSIBILITY
// ================================

document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-nav');
    }
});

document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-nav');
});

// ================================
// LOG MESSAGE
// ================================

console.log('%c🎉 Selamat Ulang Tahun Wiwit Aulia! 🎉', 'color: #E63946; font-size: 20px; font-weight: bold;');
console.log('%cMay your day be filled with joy, laughter, and beautiful moments! 💖', 'color: #F77F88; font-size: 14px;');
