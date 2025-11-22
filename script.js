// Mythos Games - Interactive JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Dynamic background changes on game card hover
    const gameCards = document.querySelectorAll('.game-card');
    const body = document.body;
    
    gameCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const bgClass = this.getAttribute('data-bg');
            // Remove existing game background classes
            body.classList.remove('game1-bg', 'game2-bg', 'game3-bg', 'game4-bg');
            // Add new background class
            if (bgClass) {
                body.classList.add(bgClass + '-bg');
            }
        });
        
        card.addEventListener('mouseleave', function() {
            // Remove all game background classes to return to default
            body.classList.remove('game1-bg', 'game2-bg', 'game3-bg', 'game4-bg');
        });
    });

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Navbar background change on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(45, 27, 78, 0.98)';
            navbar.style.backdropFilter = 'blur(15px)';
        } else {
            navbar.style.background = 'rgba(45, 27, 78, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        }
    });

    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    // Observe all sections for animation
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        observer.observe(section);
    });

    // Game gallery horizontal scroll with mouse wheel
    const gamesGallery = document.querySelector('.games-gallery');
    if (gamesGallery) {
        gamesGallery.addEventListener('wheel', function(e) {
            e.preventDefault();
            this.scrollLeft += e.deltaY;
        });
    }

    // Video autoplay and controls
    const heroVideo = document.querySelector('.hero-video video');
    if (heroVideo) {
        // Ensure video plays on load
        heroVideo.play().catch(function(error) {
            console.log('Video autoplay failed:', error);
        });

        // Pause video when not in viewport to save resources
        const videoObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    heroVideo.play();
                } else {
                    heroVideo.pause();
                }
            });
        }, { threshold: 0.5 });

        videoObserver.observe(heroVideo);
    }

    // Newsletter form submission
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        const submitBtn = newsletterForm.querySelector('.btn');
        
        submitBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const email = emailInput.value.trim();
            
            if (email && isValidEmail(email)) {
                // Simulate newsletter subscription
                showNotification('Thank you for subscribing to our newsletter!', 'success');
                emailInput.value = '';
            } else {
                showNotification('Please enter a valid email address.', 'error');
            }
        });
    }

    // CTA button interactions
    const ctaButtons = document.querySelectorAll('.cta-button, .careers-button');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            // Add ripple effect
            createRippleEffect(this, e);
            
            // Simulate action
            setTimeout(() => {
                showNotification('Redirecting to store...', 'info');
            }, 300);
        });
    });

    // Game card interactions
    gameCards.forEach(card => {
        const learnMoreBtn = card.querySelector('.btn-outline-light');
        if (learnMoreBtn) {
            learnMoreBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                const gameTitle = card.querySelector('h3').textContent;
                showNotification(`Opening details for ${gameTitle}...`, 'info');
            });
        }
    });

    // Developer diary play button interactions
    const playButtons = document.querySelectorAll('.play-button');
    playButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            showNotification('Opening video...', 'info');
        });
    });

    // Community card interactions
    const communityButtons = document.querySelectorAll('.community-card .btn-outline-primary');
    communityButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const action = this.textContent.trim();
            showNotification(`${action} page opening...`, 'info');
        });
    });

    // Role tag interactions
    const roleTags = document.querySelectorAll('.role-tag');
    roleTags.forEach(tag => {
        tag.addEventListener('click', function() {
            const role = this.textContent.trim();
            showNotification(`Viewing details for ${role} position...`, 'info');
        });
    });

    // Social media link interactions
    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const platform = this.querySelector('i').className.split('fa-')[1];
            showNotification(`Opening ${platform}...`, 'info');
        });
    });

    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            const rate = scrolled * -0.5;
            heroSection.style.transform = `translateY(${rate}px)`;
        }
    });

    // Add loading animation
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
    });
});

// Utility Functions

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#D4AF37' : type === 'error' ? '#B22222' : '#2D1B4E'};
        color: ${type === 'success' || type === 'error' ? '#F0E6D2' : '#D4AF37'};
        padding: 15px 25px;
        border-radius: 25px;
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        font-weight: 600;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        border: 2px solid ${type === 'success' ? '#E6C547' : type === 'error' ? '#D4AF37' : '#D4AF37'};
    `;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

function createRippleEffect(element, event) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
    `;
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Add ripple animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .loaded {
        opacity: 1;
    }
    
    body {
        opacity: 0;
        transition: opacity 0.5s ease;
    }
`;
document.head.appendChild(style);
