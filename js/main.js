/**
 * Claude Card - Main JavaScript
 * Handles interactions, animations, and dynamic functionality
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all modules
    initHeader();
    initMobileNav();
    initRewardsCalculator();
    initSmoothScroll();
    initAnimations();
    initTickerDuplication();
});

/**
 * Header scroll behavior
 */
function initHeader() {
    const header = document.getElementById('header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        // Add scrolled class for styling
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });
}

/**
 * Mobile navigation toggle
 */
function initMobileNav() {
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu when clicking a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }
}

/**
 * Rewards calculator
 */
function initRewardsCalculator() {
    const spendingInput = document.getElementById('spending-input');
    const yearlyRewards = document.getElementById('yearly-rewards');

    if (spendingInput && yearlyRewards) {
        function calculateRewards() {
            const monthlySpending = parseFloat(spendingInput.value) || 0;

            // Assume average distribution:
            // 20% dining (4%), 25% groceries (3%), 10% gas (2%), 45% other (1%)
            const diningReward = (monthlySpending * 0.20) * 0.04;
            const groceriesReward = (monthlySpending * 0.25) * 0.03;
            const gasReward = (monthlySpending * 0.10) * 0.02;
            const otherReward = (monthlySpending * 0.45) * 0.01;

            const monthlyRewardUsd = diningReward + groceriesReward + gasReward + otherReward;
            const yearlyRewardUsd = monthlyRewardUsd * 12;
            // Show rewards in dollars earned (which equals CC tokens at launch)
            const yearlyTokens = Math.round(yearlyRewardUsd);

            yearlyRewards.textContent = `${yearlyTokens.toLocaleString()} $CLDE`;
        }

        spendingInput.addEventListener('input', calculateRewards);

        // Initial calculation
        calculateRewards();
    }
}

/**
 * Smooth scroll for anchor links
 */
function initSmoothScroll() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    anchorLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerHeight = document.getElementById('header').offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Scroll-triggered animations
 */
function initAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elements to animate
    const animatedElements = document.querySelectorAll(
        '.reward-card, .benefit-card, .cert-card, .utility-item'
    );

    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
        observer.observe(el);
    });

    // Add animate-in styles
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);
}

/**
 * Duplicate ticker content for seamless scrolling
 */
function initTickerDuplication() {
    const tickerTrack = document.querySelector('.ticker-track');
    const tickerContent = document.querySelector('.ticker-content');

    if (tickerTrack && tickerContent) {
        // Clone content for seamless loop
        const clone = tickerContent.cloneNode(true);
        tickerTrack.appendChild(clone);
    }
}

/**
 * Token price animation (simulated live updates)
 */
function initTokenPriceUpdates() {
    const priceElements = document.querySelectorAll('.token-price');
    const changeElements = document.querySelectorAll('.token-change');

    let currentPrice = 2.47;

    setInterval(() => {
        // Simulate small price fluctuations
        const change = (Math.random() - 0.5) * 0.05;
        currentPrice = Math.max(0.01, currentPrice + change);
        const percentChange = (change / currentPrice) * 100;

        priceElements.forEach(el => {
            el.textContent = `$${currentPrice.toFixed(2)}`;
        });

        changeElements.forEach(el => {
            const isPositive = percentChange >= 0;
            el.textContent = `${isPositive ? '+' : ''}${percentChange.toFixed(2)}%`;
            el.className = `token-change ${isPositive ? 'positive' : 'negative'}`;
        });
    }, 5000);
}

/**
 * Card tilt effect on mouse move
 */
function initCardTiltEffect() {
    const card = document.querySelector('.credit-card');
    const cardShowcase = document.querySelector('.card-showcase');

    if (card && cardShowcase) {
        cardShowcase.addEventListener('mousemove', (e) => {
            const rect = cardShowcase.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        cardShowcase.addEventListener('mouseleave', () => {
            card.style.transform = 'rotateX(0) rotateY(0)';
        });
    }
}

/**
 * Form validation for email signup (if added)
 */
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

/**
 * Utility: Debounce function
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Utility: Throttle function
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Initialize additional effects after page load
window.addEventListener('load', () => {
    initCardTiltEffect();
    // Uncomment for live price simulation
    // initTokenPriceUpdates();
});
