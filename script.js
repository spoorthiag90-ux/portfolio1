/* 
 * Portfolio Interactivity 
 * Features: Scroll reveals, Skill bar animations, Smooth scroll, Navbar logic
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Navigation Scrolled Effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Mobile Menu Logic
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinksList = document.querySelector('.nav-links');

    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            navLinksList.classList.toggle('active');
            mobileMenu.classList.toggle('open');
            
            // Simple mobile menu reveal (CSS handles most of it, JS toggles class)
            if (navLinksList.classList.contains('active')) {
                navLinksList.style.display = 'flex';
                navLinksList.style.flexDirection = 'column';
                navLinksList.style.position = 'absolute';
                navLinksList.style.top = '100%';
                navLinksList.style.left = '0';
                navLinksList.style.width = '100%';
                navLinksList.style.background = 'var(--surface)';
                navLinksList.style.padding = '2rem';
                navLinksList.style.textAlign = 'center';
            } else {
                navLinksList.style.display = '';
            }
        });
    }

    // 3. Intersection Observer for Reveal Animations
    const revealElements = document.querySelectorAll('.reveal');
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target); // Animation happens only once
            }
        });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    // 4. Smooth Scroll for Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                // Close mobile menu if open
                if (navLinksList) {
                    navLinksList.classList.remove('active');
                    navLinksList.style.display = '';
                }
                if (mobileMenu) mobileMenu.classList.remove('open');

                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 5. Active Link Highlight on Scroll
    const sections = document.querySelectorAll('section');
    const navAnchors = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 120)) {
                current = section.getAttribute('id');
            }
        });

        navAnchors.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href').includes(current)) {
                a.classList.add('active');
            }
        });
    });

    // 6. Contact Form Mock Submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Sent Successfully!';
                submitBtn.style.background = '#10b981';
                contactForm.reset();
                
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.background = '';
                }, 3000);
            }, 2000);
        });
    }
});
