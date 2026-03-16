// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initHeroVisual();
    initScrollAnimations();
    initSmoothScrolling();
    
    // Mobile menu toggle
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
            if(navLinks.style.display === 'flex') {
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.right = '0';
                navLinks.style.background = 'var(--bg-dark)';
                navLinks.style.padding = '2rem';
                navLinks.style.border = '1px solid var(--glass-border)';
                navLinks.style.borderRadius = '0 0 0 10px';
                navLinks.style.zIndex = '1000';
            }
        });
    }
});

function initParticles() {
    tsParticles.load("tsparticles", {
        preset: "stars",
        background: {
            color: { value: "#0a0a0f" }
        },
        particles: {
            color: { value: "#3b82f6" },
            links: {
                enable: true,
                color: "#8b5cf6",
                distance: 150,
                opacity: 0.2,
                width: 1
            },
            move: {
                enable: true,
                speed: 0.5,
                direction: "none",
                random: true,
                straight: false,
                outModes: "out"
            },
            number: {
                value: 60,
                density: { enable: true, area: 800 }
            },
            opacity: {
                value: { min: 0.1, max: 0.5 }
            },
            shape: { type: "circle" },
            size: { value: { min: 1, max: 3 } }
        },
        interactivity: {
            events: {
                onHover: { enable: true, mode: "grab" },
                onClick: { enable: true, mode: "push" }
            },
            modes: {
                grab: { distance: 140, links: { opacity: 0.5 } },
                push: { quantity: 4 }
            }
        }
    });
}

function initHeroVisual() {
    const skills = [
        { icon: 'fab fa-aws', name: 'AWS' },
        { icon: 'fas fa-dharmachakra', name: 'K8s' },
        { icon: 'fas fa-code', name: 'IaC' },
        { icon: 'fas fa-robot', name: 'AIOps' },
        { icon: 'fas fa-infinity', name: 'CI/CD' },
        { icon: 'fas fa-chart-line', name: 'SRE' }
    ];

    const globe = document.querySelector('.tech-globe');
    if (!globe) return;
    
    // We make the orbit slightly tighter for the new layout
    const radius = window.innerWidth > 968 ? 100 : 0; 
    
    if(radius === 0) return; // Don't animate orbit on small screens where hidden

    skills.forEach((skill, index) => {
        const angle = (index / skills.length) * Math.PI * 2;
        
        const node = document.createElement('div');
        node.className = 'orbit-node glass-panel';
        node.innerHTML = `
            <div class="orbit-content">
                <i class="${skill.icon}"></i>
                <span>${skill.name}</span>
            </div>
        `;
        
        globe.appendChild(node);
        
        // Initial animation
        gsap.set(node, {
            x: Math.cos(angle) * radius,
            y: Math.sin(angle) * radius,
            opacity: 0,
            scale: 0
        });

        gsap.to(node, {
            opacity: 1,
            scale: 1,
            duration: 1,
            delay: 0.8 + (index * 0.1),
            ease: "back.out(1.5)"
        });
        
        // Continuous orbit animation
        gsap.to(node, {
            rotation: 360,
            transformOrigin: `${-Math.cos(angle) * radius}px ${-Math.sin(angle) * radius}px`,
            duration: 25,
            repeat: -1,
            ease: "none",
            delay: 2 // Start after intro
        });
    });
}

function initScrollAnimations() {
    // Reveal sections
    const sections = gsap.utils.toArray('.section-padding');
    sections.forEach(section => {
        gsap.from(section.querySelector('.section-title'), {
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
                toggleActions: "play none none reverse"
            },
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out"
        });
    });

    // Profile Card entrance (LinkedIn Style)
    gsap.from(".profile-info", {
        y: 50,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: "power3.out"
    });
    
    gsap.from(".profile-picture-wrapper", {
        scale: 0,
        opacity: 0,
        duration: 0.8,
        delay: 0.5,
        ease: "back.out(1.7)"
    });

    // About/Skills Reveal
    gsap.from(".about-text", {
        scrollTrigger: {
            trigger: "#about",
            start: "top 75%",
        },
        x: -40,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });

    gsap.from(".skills-container", {
        scrollTrigger: {
            trigger: "#about",
            start: "top 75%",
        },
        x: 40,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });

    // Timeline blocks stagger
    gsap.from(".timeline-item", {
        scrollTrigger: {
            trigger: ".timeline",
            start: "top 80%",
        },
        x: -30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out"
    });

    // Projects stagger
    gsap.from(".project-card", {
        scrollTrigger: {
            trigger: ".project-grid",
            start: "top 80%",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out"
    });

    // Contact items stagger
    gsap.from(".contact-item", {
        scrollTrigger: {
            trigger: ".contact-links",
            start: "top 85%",
        },
        scale: 0.9,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "back.out(1.2)"
    });

    // Navbar glass effect on scroll
    window.addEventListener('scroll', () => {
        const nav = document.querySelector('.navbar');
        // Update active nav link
        const currentScroll = window.scrollY;
        
        if (currentScroll > 50) {
            nav.style.padding = '0.8rem 5%';
            nav.style.background = 'rgba(10, 10, 15, 0.85)';
            nav.style.backdropFilter = 'blur(20px)';
        } else {
            nav.style.padding = '1rem 5%';
            nav.style.background = 'var(--glass-bg)';
            nav.style.backdropFilter = 'blur(12px)';
        }
    });

    // Stats counter animation
    const stats = gsap.utils.toArray('.stat-num');
    stats.forEach(stat => {
        gsap.from(stat, {
            scrollTrigger: {
                trigger: ".stats-container",
                start: "top 85%"
            },
            opacity: 0,
            y: 20,
            duration: 0.5,
            delay: 0.5
        });
    });
}

function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Remove mobile menu if open
                const navLinks = document.querySelector('.nav-links');
                if(window.innerWidth <= 768) {
                    navLinks.style.display = 'none';
                }

                // Smooth scroll via GSAP
                gsap.to(window, {
                    duration: 1,
                    scrollTo: {
                        y: targetElement,
                        offsetY: 80 // Adjust for navbar height
                    },
                    ease: "power3.inOut"
                });
            }
        });
    });
}
