/**
 * Main JavaScript File
 * Enhanced functionality with animations
 */

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll behavior for anchor links
    initializeSmoothScroll();
    
    // Set active navigation link based on current page
    setActiveNavLink();
    
    // Initialize scroll animations
    initializeScrollAnimations();
    
    // Add enhanced button interactions
    initializeButtonEffects();
});

/**
 * Initialize scroll animations using Intersection Observer
 */
function initializeScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add animation class when element comes into view
                entry.target.style.animation = 'slideInUp 0.8s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    // Observe all major content sections
    document.querySelectorAll('.section, .skill-category, .project-card, .education-item').forEach(el => {
        observer.observe(el);
    });
}

/**
 * Initialize enhanced button effects with ripple animation
 */
function initializeButtonEffects() {
    document.querySelectorAll('.btn').forEach(button => {
        button.addEventListener('click', function(e) {
            // Create ripple effect
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            // Remove ripple after animation
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

/**
 * Initialize smooth scroll behavior for internal links
 */
function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * Set active navigation link based on current page URL
 */
function setActiveNavLink() {
    const currentLocation = location.pathname.split('/').pop() || 'index.html';
    const menuItems = document.querySelectorAll('.nav-link');
    
    menuItems.forEach(item => {
        const href = item.getAttribute('href');
        if (href === currentLocation || (currentLocation === '' && href === 'index.html')) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

/**
 * Utility function to show notifications with animations
 * @param {string} message - The message to display
 * @param {string} type - The type of notification (success, error, info)
 */
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.animation = 'slideInDown 0.5s ease-out';
    
    document.body.appendChild(notification);
    
    // Auto-remove after 5 seconds with fade out
    setTimeout(() => {
        notification.style.animation = 'fadeOut 0.5s ease-out forwards';
        setTimeout(() => notification.remove(), 500);
    }, 4500);
}

/**
 * Add scroll reveal animation to elements
 * @param {Element} element - The element to animate
 * @param {string} animationType - The type of animation (slideInLeft, slideInRight, etc.)
 */
function revealOnScroll(element, animationType = 'slideInUp') {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = `${animationType} 0.8s ease-out forwards`;
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    observer.observe(element);
}