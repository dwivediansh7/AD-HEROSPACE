// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    // Variables
    const header = document.querySelector('header');
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    const navItems = document.querySelectorAll('.nav-links a');
    const cursorEffect = document.querySelector('.cursor-effect');
    const toggleProjectsBtn = document.querySelector('#toggleProjects');
    const otherProjectsGrid = document.querySelector('#other-projects-grid');
    const contactForm = document.querySelector('#contactForm');
    
    // Scroll event for header
    window.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY;
        if (scrollPosition > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    let menuOpen = false;
    const toggleMenu = () => {
        menuOpen = !menuOpen;
        mobileMenuBtn.classList.toggle('active', menuOpen);
        navLinks.classList.toggle('active', menuOpen);
        document.body.classList.toggle('menu-open', menuOpen);
    };

    mobileMenuBtn.addEventListener('click', toggleMenu);

    // Close mobile menu when clicking a link
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            if (menuOpen) {
                toggleMenu();
            }
        });
    });

    // Smooth scroll and active navigation
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = item.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
                // Update active state
                navItems.forEach(navItem => {
                    navItem.classList.remove('active');
                });
                item.classList.add('active');
            }
        });
    });

    // Update active navigation on scroll
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('section');
        let currentSection = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const scrollPosition = window.scrollY;

            if (scrollPosition >= sectionTop - 100 && scrollPosition < sectionTop + sectionHeight - 100) {
                currentSection = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === `#${currentSection}`) {
                item.classList.add('active');
            }
        });
    });

    // Projects toggle functionality
    let projectsExpanded = false;
    toggleProjectsBtn.addEventListener('click', () => {
        projectsExpanded = !projectsExpanded;
        otherProjectsGrid.style.display = projectsExpanded ? 'grid' : 'none';
        toggleProjectsBtn.textContent = projectsExpanded ? 'View Less Projects' : 'View More Projects';
        
        // Add animation class
        otherProjectsGrid.classList.add('fade-in');
        setTimeout(() => {
            otherProjectsGrid.classList.remove('fade-in');
        }, 500);
    });

    // Contact form submission
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            subject: formData.get('subject'),
            message: formData.get('message')
        };

        // Here you would typically send the form data to a server
        console.log('Form submitted:', data);
        
        // Show success message
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Message Sent!';
        submitBtn.style.backgroundColor = 'var(--green)';
        submitBtn.style.color = 'var(--white)';
        
        // Reset form after 2 seconds
        setTimeout(() => {
            contactForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.style.backgroundColor = '';
            submitBtn.style.color = '';
        }, 2000);
    });

    // Cursor effect
    document.addEventListener('mousemove', (e) => {
        cursorEffect.style.left = `${e.clientX}px`;
        cursorEffect.style.top = `${e.clientY}px`;
    });

    // Add hover effect to interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .project-card, .skill-category');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursorEffect.classList.add('active');
        });
        element.addEventListener('mouseleave', () => {
            cursorEffect.classList.remove('active');
        });
    });

    // Experience tabs functionality
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            tabBtns.forEach(button => {
                button.classList.remove('active');
            });
            
            // Add active class to clicked button
            btn.classList.add('active');
            
            // Get the data attribute
            const target = btn.getAttribute('data-tab');
            
            // Hide all job elements
            const jobs = document.querySelectorAll('.job');
            jobs.forEach(job => {
                job.classList.remove('active');
            });
            
            // Show the selected job
            const targetJob = document.querySelector(`[data-job="${target}"]`);
            if (targetJob) {
                targetJob.classList.add('active');
            }
        });
    });

    // Add hover effect to project cards
    const projectCards = document.querySelectorAll('.other-project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.classList.add('hovered');
        });
        
        card.addEventListener('mouseleave', () => {
            card.classList.remove('hovered');
        });
    });
    
    // Enhanced smooth scrolling functionality
    function scrollToSection(sectionId) {
        const targetElement = document.querySelector(sectionId);
        if (targetElement) {
            // Force scroll with both methods for better browser compatibility
            try {
                // Modern method
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            } catch (error) {
                // Fallback for older browsers
                window.scrollTo(0, targetElement.offsetTop - 80);
            }
            
            // Additional fallback using scrollIntoView
            setTimeout(() => {
                targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        }
    }
    
    // Add click handlers to all navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            scrollToSection(targetId);
        });
    });
    
    // Handle scroll down indicator click
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            scrollToSection('#about');
        });
    }
    
    // Add keyboard navigation support
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            const sections = ['#home', '#about', '#experience', '#projects', '#contact'];
            const currentSection = sections.findIndex(section => {
                const el = document.querySelector(section);
                if (!el) return false;
                const rect = el.getBoundingClientRect();
                return rect.top <= 100 && rect.bottom > 0;
            });
            
            if (currentSection >= 0 && currentSection < sections.length - 1) {
                scrollToSection(sections[currentSection + 1]);
            }
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            const sections = ['#home', '#about', '#experience', '#projects', '#contact'];
            const currentSection = sections.findIndex(section => {
                const el = document.querySelector(section);
                if (!el) return false;
                const rect = el.getBoundingClientRect();
                return rect.top <= 100 && rect.bottom > 0;
            });
            
            if (currentSection > 0) {
                scrollToSection(sections[currentSection - 1]);
            }
        }
    });
    
    // Reveal animations on scroll
    const revealElements = document.querySelectorAll('.section-header, .about-content, .project-card, .other-project-card');
    
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 150;
        
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            
            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('revealed');
            }
        });
    };
    
    window.addEventListener('scroll', revealOnScroll);
    
    // Initial check for elements in view
    revealOnScroll();
    
    // Add animation classes to elements
    const addAnimationClasses = () => {
        // Hero section animations
        const heroElements = document.querySelectorAll('.intro, .name, .tagline, .description, .cta-buttons');
        heroElements.forEach((element, index) => {
            element.style.animationDelay = `${index * 0.2}s`;
            element.classList.add('fade-in-up');
        });
        
        // Add animation classes to section headers
        document.querySelectorAll('.section-header').forEach(header => {
            header.classList.add('fade-in');
        });
    };
    
    // Run animations after page load
    window.addEventListener('load', addAnimationClasses);
});

// Add custom CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
    
    .fade-in-up {
        opacity: 0;
        animation: fadeInUp 0.6s ease forwards;
    }
    
    .fade-in {
        opacity: 0;
        animation: fadeIn 0.8s ease forwards;
    }
    
    .cursor-effect {
        position: fixed;
        width: 50px;
        height: 50px;
        border: 2px solid var(--green);
        border-radius: 50%;
        transform: translate(-50%, -50%);
        pointer-events: none;
        opacity: 0.5;
        transition: width 0.3s, height 0.3s, border-color 0.3s;
        z-index: 9999;
        mix-blend-mode: difference;
    }
    
    /* Mobile Menu Styles */
    .mobile-menu-btn.open span:first-child {
        transform: rotate(45deg) translate(5px, 5px);
    }
    
    .mobile-menu-btn.open span:nth-child(2) {
        opacity: 0;
    }
    
    .mobile-menu-btn.open span:last-child {
        transform: rotate(-45deg) translate(7px, -6px);
    }
    
    .nav-links.active {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        position: fixed;
        top: 0;
        right: 0;
        bottom: 0;
        width: 75%;
        height: 100vh;
        background-color: var(--light-navy);
        box-shadow: -10px 0px 30px -15px rgba(2, 12, 27, 0.7);
        z-index: 9;
        padding: 50px;
        transform: translateX(0);
        transition: var(--transition);
    }
    
    .nav-links:not(.active) {
        transform: translateX(100%);
        position: fixed;
        right: 0;
        top: 0;
        height: 100vh;
    }
    
    @media (max-width: 768px) {
        .nav-links {
            display: none;
        }
        
        .nav-links.active {
            display: flex;
        }
        
        .nav-links.active li {
            margin: 10px 0;
        }
        
        .nav-links.active a {
            font-size: var(--fz-lg);
        }
        
        body.menu-open {
            overflow: hidden;
        }
    }
    
    /* Reveal Animation */
    .section-header, .about-content, .project-card, .other-project-card {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .section-header.revealed, .about-content.revealed, .project-card.revealed, .other-project-card.revealed {
        opacity: 1;
        transform: translateY(0);
    }
    
    .other-project-card.hovered {
        transform: translateY(-10px);
    }
`;

document.head.appendChild(style);
