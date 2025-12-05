// Hamburger Menu Toggle
const hamburger = document.querySelector('.hamburger');
const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');
const mobileMenuClose = document.querySelector('.mobile-menu-close');
const mobileMenuLinks = document.querySelectorAll('.mobile-menu a');

function openMobileMenu() {
    mobileMenuOverlay.classList.remove('opacity-0', 'invisible');
    mobileMenuOverlay.classList.add('opacity-100', 'visible');
    hamburger.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Animate menu items
    const menuItems = document.querySelectorAll('.mobile-menu li');
    menuItems.forEach((item, index) => {
        setTimeout(() => {
            item.classList.remove('opacity-0', 'translate-y-5');
            item.classList.add('opacity-100', 'translate-y-0');
        }, index * 100);
    });
}

function closeMobileMenu() {
    const menuItems = document.querySelectorAll('.mobile-menu li');
    menuItems.forEach(item => {
        item.classList.add('opacity-0', 'translate-y-5');
        item.classList.remove('opacity-100', 'translate-y-0');
    });

    setTimeout(() => {
        mobileMenuOverlay.classList.add('opacity-0', 'invisible');
        mobileMenuOverlay.classList.remove('opacity-100', 'visible');
        hamburger.classList.remove('active');
        document.body.style.overflow = '';
    }, 300);
}

hamburger.addEventListener('click', () => {
    if (mobileMenuOverlay.classList.contains('visible')) {
        closeMobileMenu();
    } else {
        openMobileMenu();
    }
});

if (mobileMenuClose) {
    mobileMenuClose.addEventListener('click', closeMobileMenu);
}

// Close mobile menu when clicking on a link
mobileMenuLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
});

// Close mobile menu when clicking outside
mobileMenuOverlay.addEventListener('click', (e) => {
    if (e.target === mobileMenuOverlay) {
        closeMobileMenu();
    }
});

// Hamburger icon animation
const hamburgerLines = document.querySelectorAll('.hamburger-line');
hamburger.addEventListener('click', () => {
    hamburgerLines[0].classList.toggle('rotate-45');
    hamburgerLines[0].classList.toggle('translate-y-2');
    hamburgerLines[1].classList.toggle('opacity-0');
    hamburgerLines[2].classList.toggle('-rotate-45');
    hamburgerLines[2].classList.toggle('-translate-y-2');
});

// Smooth scroll for navigation links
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

// Navbar background on scroll
const navbar = document.querySelector('nav');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(13, 27, 42, 0.65)';
        navbar.style.borderColor = 'rgba(212, 175, 55, 0.35)';
    } else {
        navbar.style.background = 'transparent';
        navbar.style.borderColor = 'rgba(255, 255, 255, 0.18)';
    }
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.feature-card, .crew-member, .quote').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Button click animations - ripple effect
document.querySelectorAll('button:not(.hamburger)').forEach(button => {
    button.addEventListener('click', function (e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple effect styles dynamically
const style = document.createElement('style');
style.textContent = `
  .ripple {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.6);
    transform: scale(0);
    animation: ripple-animation 0.6s ease-out;
    pointer-events: none;
  }
  
  @keyframes ripple-animation {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// Video autoplay fallback
const videos = document.querySelectorAll('video');
videos.forEach(video => {
    if (video) {
        video.play().catch(error => {
            console.log('Video autoplay failed:', error);
            // Attempt to play on user interaction
            document.addEventListener('click', () => {
                video.play();
            }, { once: true });
        });
    }
});

// Form validation with custom styles
const enquiryForm = document.querySelector('.enquiry-form');
if (enquiryForm) {
    enquiryForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get form values
        const pirateName = document.getElementById('pirate-name').value;
        const email = document.getElementById('email').value;
        const dream = document.getElementById('dream').value;
        const terms = document.getElementById('terms').checked;

        if (!terms) {
            alert('You must accept the Pirate\'s Code to join the crew!');
            return;
        }

        // Show success message
        alert(`Welcome aboard, ${pirateName}! Your journey to achieve "${dream}" begins now! 🏴‍☠️`);

        // Reset form
        this.reset();
    });
}

// Add hover effect for form submit button icon
const formSubmit = document.querySelector('.form-submit');
if (formSubmit) {
    const btnIcon = formSubmit.querySelector('.btn-icon');
    formSubmit.addEventListener('mouseenter', () => {
        if (btnIcon) {
            btnIcon.style.transform = 'rotate(20deg)';
        }
    });
    formSubmit.addEventListener('mouseleave', () => {
        if (btnIcon) {
            btnIcon.style.transform = 'rotate(0deg)';
        }
    });
}

// Parallax effect for character section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const characterSection = document.querySelector('.featured-character');

    if (characterSection) {
        const sectionTop = characterSection.offsetTop;
        const sectionHeight = characterSection.offsetHeight;

        if (scrolled > sectionTop - window.innerHeight && scrolled < sectionTop + sectionHeight) {
            const parallaxValue = (scrolled - sectionTop) * 0.1;
            const characterImage = characterSection.querySelector('.character-image img');
            if (characterImage) {
                characterImage.style.transform = `translateY(${parallaxValue}px)`;
            }
        }
    }
});

// Add entrance animation for sections
const sections = document.querySelectorAll('section');
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.05,
    rootMargin: '0px 0px -100px 0px'
});

sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    sectionObserver.observe(section);
});
