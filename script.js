// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background change on scroll with enhanced effects
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const currentScrollY = window.scrollY;
    
    if (currentScrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 4px 32px rgba(0, 0, 0, 0.12)';
        navbar.style.borderBottom = '1px solid rgba(0, 0, 0, 0.08)';
        navbar.style.backdropFilter = 'blur(20px)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.05)';
        navbar.style.borderBottom = '1px solid rgba(0, 0, 0, 0.05)';
        navbar.style.backdropFilter = 'blur(10px)';
    }
    
    // Hide/show navbar on scroll
    if (currentScrollY > lastScrollY && currentScrollY > 100) {
        navbar.style.transform = 'translateY(-100%)';
    } else {
        navbar.style.transform = 'translateY(0)';
    }
    
    lastScrollY = currentScrollY;
});

// Intersection Observer for fade-in animations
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

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.service-card, .portfolio-item, .about-content, .contact-content');
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
});

// Contact form handling
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = contactForm.querySelector('input[type="text"]').value;
        const email = contactForm.querySelector('input[type="email"]').value;
        const subject = contactForm.querySelectorAll('input[type="text"]')[1].value;
        const message = contactForm.querySelector('textarea').value;
        
        // Basic validation
        if (!name || !email || !subject || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // Simulate form submission
        showNotification('Thank you for your message! We\'ll get back to you soon.', 'success');
        contactForm.reset();
    });
}

// Email validation function
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#6366f1'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        max-width: 400px;
        animation: slideIn 0.3s ease;
    `;
    
    // Add to document
    document.body.appendChild(notification);
    
    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.remove();
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

// Add CSS for notification animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .notification-content {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        font-size: 1.5rem;
        cursor: pointer;
        padding: 0;
        line-height: 1;
    }
    
    .notification-close:hover {
        opacity: 0.8;
    }
`;
document.head.appendChild(style);

// Counter animation for stats
function animateCounters() {
    const counters = document.querySelectorAll('.stat h4');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent);
        const increment = target / 100;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current) + '+';
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + '+';
            }
        };
        
        updateCounter();
    });
}

// Trigger counter animation when stats section is visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const statsSection = document.querySelector('.stats');
if (statsSection) {
    statsObserver.observe(statsSection);
}

// Parallax effect for hero section with performance optimization
let ticking = false;

function updateParallax() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        const rate = scrolled * -0.3;
        hero.style.transform = `translateY(${rate}px)`;
    }
    ticking = false;
}

window.addEventListener('scroll', () => {
    if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
    }
});

// Add floating particles animation
function createParticles() {
    const particlesContainer = document.querySelector('.hero-particles');
    if (!particlesContainer) return;
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 4 + 2}px;
            height: ${Math.random() * 4 + 2}px;
            background: rgba(255, 255, 255, ${Math.random() * 0.5 + 0.2});
            border-radius: 50%;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: float ${Math.random() * 3 + 3}s ease-in-out infinite;
            animation-delay: ${Math.random() * 2}s;
        `;
        particlesContainer.appendChild(particle);
    }
}

// Initialize particles on load
document.addEventListener('DOMContentLoaded', createParticles);

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Typing effect for hero title
function typeWriter(element, text, speed = 100) {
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

// Initialize typing effect when page loads
document.addEventListener('DOMContentLoaded', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        typeWriter(heroTitle, originalText, 50);
    }
});

// Add hover effects to service cards
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Add click effects to buttons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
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
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple animation CSS
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Lazy loading for images (if any are added later)
const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.remove('lazy');
            imageObserver.unobserve(img);
        }
    });
});

document.querySelectorAll('img[data-src]').forEach(img => {
    imageObserver.observe(img);
});

// Add scroll progress indicator
function createScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #6366f1, #10b981);
        z-index: 10001;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}

// Initialize scroll progress
createScrollProgress();

// Add smooth reveal animation for sections
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

// Apply reveal animation to sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(section);
});

// Modal functionality
const getStartedBtn = document.getElementById('getStartedBtn');
const projectModal = document.getElementById('projectModal');
const closeModal = document.getElementById('closeModal');
const projectForm = document.getElementById('projectForm');

// Open modal
getStartedBtn.addEventListener('click', () => {
    projectModal.classList.add('active');
    document.body.style.overflow = 'hidden';
});

// Close modal
closeModal.addEventListener('click', () => {
    projectModal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Close modal when clicking outside
projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) {
        projectModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal.classList.contains('active')) {
        projectModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Form submission
projectForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(projectForm);
    const data = {
        fullName: formData.get('fullName'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        company: formData.get('company'),
        currentWebsite: formData.get('currentWebsite'),
        projectDetails: formData.get('projectDetails')
    };
    
    // Validate required fields
    if (!data.fullName || !data.email || !data.phone || !data.projectDetails) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    // Validate email
    if (!isValidEmail(data.email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Validate phone (basic validation)
    if (!/^[\d\s\-\+\(\)]+$/.test(data.phone)) {
        showNotification('Please enter a valid phone number', 'error');
        return;
    }
    
    // Simulate form submission
    const submitBtn = projectForm.querySelector('.btn-modal');
    const originalText = submitBtn.innerHTML;
    
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        showNotification('Thank you! We\'ll contact you within 24 hours to discuss your project.', 'success');
        projectForm.reset();
        projectModal.classList.remove('active');
        document.body.style.overflow = 'auto';
        
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Log form data (in real app, send to server)
        console.log('Project Form Submitted:', data);
    }, 2000);
});

// Phone number formatting
const phoneInput = document.getElementById('phone');
phoneInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 6) {
        value = value.replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3');
    } else if (value.length >= 3) {
        value = value.replace(/(\d{3})(\d{0,3})/, '$1 $2');
    }
    e.target.value = value;
});

// Add smooth scroll to contact section when clicking "Get Started" from hero
document.querySelectorAll('a[href="#contact"]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        projectModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

// Video functionality
const playButton = document.querySelector('.play-button');
const showcaseVideo = document.querySelector('.showcase-video-player');
const videoOverlay = document.querySelector('.video-overlay');

if (playButton && showcaseVideo) {
    playButton.addEventListener('click', () => {
        if (showcaseVideo.paused) {
            showcaseVideo.play();
            videoOverlay.style.opacity = '0';
        } else {
            showcaseVideo.pause();
            videoOverlay.style.opacity = '1';
        }
    });

    showcaseVideo.addEventListener('click', () => {
        if (showcaseVideo.paused) {
            showcaseVideo.play();
            videoOverlay.style.opacity = '0';
        } else {
            showcaseVideo.pause();
            videoOverlay.style.opacity = '1';
        }
    });
}

// Scroll indicator functionality
const scrollArrow = document.querySelector('.scroll-arrow');
if (scrollArrow) {
    scrollArrow.addEventListener('click', () => {
        window.scrollTo({
            top: window.innerHeight,
            behavior: 'smooth'
        });
    });
}

// Enhanced hero animations
function animateHeroElements() {
    const heroElements = document.querySelectorAll('.hero-badges .badge, .hero-title, .hero-description, .hero-buttons, .hero-stats');
    
    heroElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'all 0.6s ease';
        
        setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 200);
    });
}

// Initialize hero animations on load
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(animateHeroElements, 500);
});

// Video background handling
const heroVideo = document.getElementById('hero-video');

if (heroVideo) {
    // Ensure video plays
    heroVideo.play().catch(error => {
        console.log('Video autoplay failed:', error);
    });
    
    // Handle video loading
    heroVideo.addEventListener('loadeddata', () => {
        console.log('Professional office work video loaded successfully');
    });
    
    heroVideo.addEventListener('error', () => {
        console.log('Video failed to load, showing poster image');
    });
}

    // Parallax effect for hero video
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroVideoElement = document.querySelector('.background-video video');

        if (heroVideoElement && scrolled < window.innerHeight) {
            const rate = scrolled * -0.3;
            heroVideoElement.style.transform = `translate(-50%, calc(-50% + ${rate}px))`;
        }
    });

    // Industry Carousel Functionality
    let currentSlide = 0;
    const slides = document.querySelectorAll('.industry-slide');
    const totalSlides = slides.length;
    const track = document.getElementById('carouselTrack');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    function updateCarousel() {
        if (track) {
            track.style.transform = `translateX(-${currentSlide * 100}%)`;
        }
        
        // Update dots
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        updateCarousel();
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        updateCarousel();
    }

    function goToSlide(slideIndex) {
        currentSlide = slideIndex;
        updateCarousel();
    }

    // Event listeners
    if (nextBtn) {
        nextBtn.addEventListener('click', nextSlide);
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', prevSlide);
    }

    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => goToSlide(index));
    });

    // Auto-play carousel
    let autoPlayInterval = setInterval(nextSlide, 5000);

    // Pause auto-play on hover
    const carouselContainer = document.querySelector('.carousel-container');
    if (carouselContainer) {
        carouselContainer.addEventListener('mouseenter', () => {
            clearInterval(autoPlayInterval);
        });

        carouselContainer.addEventListener('mouseleave', () => {
            autoPlayInterval = setInterval(nextSlide, 5000);
        });
    }

    // Touch/Swipe support for mobile
    let startX = 0;
    let isDragging = false;

    if (track) {
        track.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            isDragging = true;
        });

        track.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            e.preventDefault();
        });

        track.addEventListener('touchend', (e) => {
            if (!isDragging) return;
            isDragging = false;
            
            const endX = e.changedTouches[0].clientX;
            const diffX = startX - endX;
            
            if (Math.abs(diffX) > 50) {
                if (diffX > 0) {
                    nextSlide();
                } else {
                    prevSlide();
                }
            }
        });

        // Mouse drag support
        track.addEventListener('mousedown', (e) => {
            startX = e.clientX;
            isDragging = true;
            track.style.cursor = 'grabbing';
        });

        track.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            e.preventDefault();
        });

        track.addEventListener('mouseup', (e) => {
            if (!isDragging) return;
            isDragging = false;
            track.style.cursor = 'grab';
            
            const endX = e.clientX;
            const diffX = startX - endX;
            
            if (Math.abs(diffX) > 50) {
                if (diffX > 0) {
                    nextSlide();
                } else {
                    prevSlide();
                }
            }
        });

        track.addEventListener('mouseleave', () => {
            if (isDragging) {
                isDragging = false;
                track.style.cursor = 'grab';
            }
        });
    }

    // Our Work Carousel - Horizontal Scrolling like Testimonials
    let currentWorkPosition = 0;
    let isWorkPaused = false;
    const workTrack = document.getElementById('workCarouselTrack');
    const workSlides = document.querySelectorAll('.work-slide');

    function duplicateWorkCards() {
        if (workTrack && workSlides.length > 0) {
            workSlides.forEach(slide => {
                const clone = slide.cloneNode(true);
                workTrack.appendChild(clone);
            });
        }
    }

    function updateWorkPosition() {
        if (workTrack) {
            const cardWidth = 280 + 16; // 280px width + 16px gap
            const totalWidth = cardWidth * workSlides.length;
            
            if (currentWorkPosition >= totalWidth) {
                currentWorkPosition = 0;
            }
            
            workTrack.style.transform = `translateX(-${currentWorkPosition}px)`;
        }
    }

    function moveWorkCards() {
        if (!isWorkPaused) {
            const randomSpeed = Math.random() * 1.5 + 0.5; // Random speed between 0.5 and 2
            currentWorkPosition += randomSpeed;
            updateWorkPosition();
            console.log('Moving work cards, position:', currentWorkPosition);
        }
        requestAnimationFrame(moveWorkCards);
    }

    // Initialize work carousel
    if (workTrack && workSlides.length > 0) {
        console.log('Work carousel initializing...');
        console.log('Work slides found:', workSlides.length);
        duplicateWorkCards();
        updateWorkPosition();
        moveWorkCards();
        
        // Pause on hover
        workTrack.addEventListener('mouseenter', () => {
            isWorkPaused = true;
        });
        
        workTrack.addEventListener('mouseleave', () => {
            isWorkPaused = false;
        });
    } else {
        console.log('Work carousel elements not found');
    }

    // Revenue Loss Calculator Functionality
    const revenueCalculatorBtn = document.getElementById('revenueCalculatorBtn');
    const calculatorModalOverlay = document.getElementById('calculatorModalOverlay');
    const calculatorModalClose = document.getElementById('calculatorModalClose');
    
    // Input elements
    const monthlyRevenueInput = document.getElementById('monthlyRevenue');
    const conversionRateInput = document.getElementById('conversionRate');
    const monthlyVisitorsInput = document.getElementById('monthlyVisitors');
    
    // Result elements
    const monthlyLossEl = document.getElementById('monthlyLoss');
    const yearlyLossEl = document.getElementById('yearlyLoss');
    const improvedConversionsEl = document.getElementById('improvedConversions');
    const currentConversionsEl = document.getElementById('currentConversions');
    const improvedRateEl = document.getElementById('improvedRate');
    const currentRateEl = document.getElementById('currentRate');
    const potentialRevenueEl = document.getElementById('potentialRevenue');
    const warningAmountEl = document.getElementById('warningAmount');

    function openCalculatorModal() {
        calculatorModalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        calculateRevenueLoss();
    }

    function closeCalculatorModal() {
        calculatorModalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    function calculateRevenueLoss() {
        const monthlyRevenue = parseFloat(monthlyRevenueInput.value) || 4996;
        const currentRate = parseFloat(conversionRateInput.value) || 2;
        const monthlyVisitors = parseFloat(monthlyVisitorsInput.value) || 1000;
        
        // Calculate current conversions
        const currentConversions = Math.round((monthlyVisitors * currentRate) / 100);
        
        // Assume professional website doubles conversion rate (minimum 4%)
        const improvedRate = Math.max(currentRate * 2, 4);
        const improvedConversions = Math.round((monthlyVisitors * improvedRate) / 100);
        
        // Calculate revenue per conversion
        const revenuePerConversion = monthlyRevenue / currentConversions;
        
        // Calculate potential revenue with improved website
        const potentialRevenue = Math.round(improvedConversions * revenuePerConversion);
        
        // Calculate loss (difference between potential and current)
        const monthlyLoss = potentialRevenue - monthlyRevenue;
        const yearlyLoss = monthlyLoss * 12;
        
        // Update display elements
        monthlyLossEl.textContent = `£${monthlyLoss.toLocaleString()}`;
        yearlyLossEl.textContent = `£${yearlyLoss.toLocaleString()}`;
        improvedConversionsEl.textContent = improvedConversions;
        currentConversionsEl.textContent = currentConversions;
        improvedRateEl.textContent = `${improvedRate}%`;
        currentRateEl.textContent = `${currentRate}%`;
        potentialRevenueEl.textContent = potentialRevenue.toLocaleString();
        warningAmountEl.textContent = monthlyLoss.toLocaleString();
    }

    // Event listeners for calculator
    if (revenueCalculatorBtn) {
        revenueCalculatorBtn.addEventListener('click', openCalculatorModal);
    }

    if (calculatorModalClose) {
        calculatorModalClose.addEventListener('click', closeCalculatorModal);
    }

    if (calculatorModalOverlay) {
        calculatorModalOverlay.addEventListener('click', (e) => {
            if (e.target === calculatorModalOverlay) {
                closeCalculatorModal();
            }
        });
    }

    // Real-time calculation when inputs change
    [monthlyRevenueInput, conversionRateInput, monthlyVisitorsInput].forEach(input => {
        if (input) {
            input.addEventListener('input', calculateRevenueLoss);
        }
    });

    // Close calculator with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && calculatorModalOverlay.classList.contains('active')) {
            closeCalculatorModal();
        }
    });

    // Pricing Form Modals Functionality
    const essentialBtn = document.getElementById('essentialBtn');
    const professionalBtn = document.getElementById('professionalBtn');
    const businessBtn = document.getElementById('businessBtn');
    const viewWorkBtn = document.getElementById('viewWorkBtn');
    
    const essentialModal = document.getElementById('essentialModalOverlay');
    const professionalModal = document.getElementById('professionalModalOverlay');
    const businessModal = document.getElementById('businessModalOverlay');
    
    const essentialModalClose = document.getElementById('essentialModalClose');
    const professionalModalClose = document.getElementById('professionalModalClose');
    const businessModalClose = document.getElementById('businessModalClose');

    function openPricingModal(modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closePricingModal(modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Essential Package Modal
    if (essentialBtn) {
        essentialBtn.addEventListener('click', () => openPricingModal(essentialModal));
    }

    if (essentialModalClose) {
        essentialModalClose.addEventListener('click', () => closePricingModal(essentialModal));
    }

    if (essentialModal) {
        essentialModal.addEventListener('click', (e) => {
            if (e.target === essentialModal) {
                closePricingModal(essentialModal);
            }
        });
    }

    // Professional Package Modal
    if (professionalBtn) {
        professionalBtn.addEventListener('click', () => openPricingModal(professionalModal));
    }

    if (professionalModalClose) {
        professionalModalClose.addEventListener('click', () => closePricingModal(professionalModal));
    }

    if (professionalModal) {
        professionalModal.addEventListener('click', (e) => {
            if (e.target === professionalModal) {
                closePricingModal(professionalModal);
            }
        });
    }

    // Business Package Modal
    if (businessBtn) {
        businessBtn.addEventListener('click', () => openPricingModal(businessModal));
    }

    if (businessModalClose) {
        businessModalClose.addEventListener('click', () => closePricingModal(businessModal));
    }

    if (businessModal) {
        businessModal.addEventListener('click', (e) => {
            if (e.target === businessModal) {
                closePricingModal(businessModal);
            }
        });
    }

    // View Work Button - Scroll to Our Work section
    if (viewWorkBtn) {
        viewWorkBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const ourWorkSection = document.getElementById('portfolio');
            if (ourWorkSection) {
                ourWorkSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Form Submission Handling
    const essentialForm = document.getElementById('essentialForm');
    const professionalForm = document.getElementById('professionalForm');
    const businessForm = document.getElementById('businessForm');

    function handlePricingFormSubmit(form, packageName) {
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                
                // Get form data
                const formData = new FormData(form);
                const data = Object.fromEntries(formData);
                
                // Show loading state
                const submitBtn = form.querySelector('.pricing-submit-btn');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
                submitBtn.disabled = true;
                
                // Simulate form submission
                setTimeout(() => {
                    // Show success message
                    alert(`Thank you for your interest in the ${packageName} package! We'll contact you within 24 hours.`);
                    
                    // Reset form
                    form.reset();
                    
                    // Reset button
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    
                    // Close modal
                    const modal = form.closest('.pricing-modal-overlay');
                    closePricingModal(modal);
                }, 2000);
            });
        }
    }

    // Initialize form handlers
    handlePricingFormSubmit(essentialForm, 'Essential');
    handlePricingFormSubmit(professionalForm, 'Professional');
    handlePricingFormSubmit(businessForm, 'Business');

    // Close all modals with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (essentialModal.classList.contains('active')) {
                closePricingModal(essentialModal);
            } else if (professionalModal.classList.contains('active')) {
                closePricingModal(professionalModal);
            } else if (businessModal.classList.contains('active')) {
                closePricingModal(businessModal);
            } else if (calculatorModalOverlay.classList.contains('active')) {
                closeCalculatorModal();
            }
        }
    });

    // Success Stories Testimonials Carousel - Continuous Motion
    const testimonialsTrack = document.getElementById('testimonialsTrack');
    
    let currentPosition = 0;
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const cardWidth = 280; // min-width from CSS
    const gap = 16; // 1rem gap
    const cardWidthWithGap = cardWidth + gap;
    
    // Calculate total width needed for seamless loop
    const totalWidth = testimonialCards.length * cardWidthWithGap;
    
    // Duplicate cards for seamless loop
    function duplicateCards() {
        if (testimonialsTrack && testimonialCards.length > 0) {
            // Clone all cards and append them
            const clonedCards = Array.from(testimonialCards).map(card => card.cloneNode(true));
            clonedCards.forEach(clonedCard => {
                testimonialsTrack.appendChild(clonedCard);
            });
        }
    }
    
    // Duplicate cards on load
    duplicateCards();
    
    function updateTestimonialsPosition() {
        if (testimonialsTrack) {
            // Reset position when we've moved one full set of cards
            if (currentPosition >= totalWidth) {
                currentPosition = 0;
            }
            const translateX = -currentPosition;
            testimonialsTrack.style.transform = `translateX(${translateX}px)`;
        }
    }
    
    function moveTestimonials() {
        // Random speed between 0.5 and 2 pixels per frame
        const randomSpeed = Math.random() * 1.5 + 0.5;
        currentPosition += randomSpeed;
        updateTestimonialsPosition();
    }
    
    // Initialize position
    updateTestimonialsPosition();
    
    // Start continuous motion animation
    let animationId;
    let isPaused = false;
    
    function animateTestimonials() {
        if (!isPaused) {
            moveTestimonials();
        }
        animationId = requestAnimationFrame(animateTestimonials);
    }
    
    // Start the animation
    animateTestimonials();
    
    // Pause on hover
    if (testimonialsTrack) {
        testimonialsTrack.addEventListener('mouseenter', () => {
            isPaused = true;
        });
        
        testimonialsTrack.addEventListener('mouseleave', () => {
            isPaused = false;
        });
    }
    
    // Clean up animation on page unload
    window.addEventListener('beforeunload', () => {
        if (animationId) {
            cancelAnimationFrame(animationId);
        }
    });

    // FAQ Accordion Functionality
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
    
    // Project Modal Functions
    function openProjectModal() {
        const modal = document.getElementById('projectModal');
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeProjectModal() {
        const modal = document.getElementById('projectModal');
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }

    // Close modal when clicking outside
    const modal = document.getElementById('projectModal');
    if (modal) {
        modal.addEventListener('click', function(event) {
            if (event.target === modal) {
                closeProjectModal();
            }
        });
    }

    // Form submission
    const projectForm = document.getElementById('projectForm');
    
    if (projectForm) {
        projectForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(projectForm);
            const data = Object.fromEntries(formData);
            
            // Simulate form submission
            const submitBtn = projectForm.querySelector('.btn-modal');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                alert('Thank you! We\'ll get back to you within 24 hours.');
                projectForm.reset();
                closeProjectModal();
                
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 2000);
        });
    }
    
    // Success CTA buttons functionality
    const primarySuccessBtn = document.querySelector('.primary-success-btn');
    const secondarySuccessBtn = document.querySelector('.secondary-success-btn');
    
    if (primarySuccessBtn) {
        primarySuccessBtn.addEventListener('click', () => {
            // Open Essential package modal
            if (essentialModal) {
                openPricingModal(essentialModal);
            }
        });
    }
    
    if (secondarySuccessBtn) {
        secondarySuccessBtn.addEventListener('click', () => {
            // Scroll to Our Work section
            const ourWorkSection = document.getElementById('portfolio');
            if (ourWorkSection) {
                ourWorkSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

console.log('SoftSprint website loaded successfully! 🚀');
