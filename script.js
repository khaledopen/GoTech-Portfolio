document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. STICKY NAVBAR & BACK TO TOP BUTTON
       ========================================================================== */
    const header = document.querySelector('.navbar-container');
    const backToTopBtn = document.getElementById('backToTop');
    const scrollProgress = document.getElementById('scrollProgress');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        if (window.scrollY > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }

        if (scrollProgress) {
            const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
            const progress = scrollHeight > 0 ? (window.scrollY / scrollHeight) * 100 : 0;
            scrollProgress.style.width = progress + '%';
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    /* ==========================================================================
       2. MOBILE NAVIGATION MENU TOGGLE
       ========================================================================== */
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            // Toggle body scrolling when menu is open
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : 'auto';
        });

        // Close menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });
    }

    /* ==========================================================================
       3. NAVIGATION ACTIVE LINK INTERSECTION OBSERVER
       ========================================================================== */
    const sections = document.querySelectorAll('section[id]');

    const navObserverOptions = {
        threshold: 0.3,
        rootMargin: "-80px 0px 0px 0px"
    };

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, navObserverOptions);

    sections.forEach(section => navObserver.observe(section));

    /* ==========================================================================
       4. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
       ========================================================================== */
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const revealObserverOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Trigger once
            }
        });
    }, revealObserverOptions);

    revealElements.forEach(element => revealObserver.observe(element));

    /* ==========================================================================
       5. PORTFOLIO FILTERING
       ========================================================================== */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectItems = document.querySelectorAll('.project-item');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectItems.forEach(item => {
                const category = item.getAttribute('data-category');

                if (filterValue === 'all' || category === filterValue) {
                    item.classList.remove('hidden');
                    // Small delay for fade-in effect to apply smoothly
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        item.classList.add('hidden');
                    }, 350); // Matches CSS transition duration
                }
            });
        });
    });

    /* ==========================================================================
       6. DYNAMIC STATS COUNTER ANIMATION
       ========================================================================== */
    const statsSection = document.querySelector('.stats-section');
    const statNums = document.querySelectorAll('.stat-num');
    let counted = false;

    const countUp = () => {
        statNums.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-val'));
            let count = 0;
            const speed = target / 50; // duration is constant

            const updateCount = () => {
                count += speed;
                if (count < target) {
                    if (stat.getAttribute('data-val') === '99') {
                        stat.innerText = Math.floor(count) + '%';
                    } else if (stat.innerText.includes('+')) {
                        stat.innerText = Math.floor(count) + '+';
                    } else if (stat.innerText.includes('/')) {
                        stat.innerText = '24/7';
                    } else {
                        stat.innerText = Math.floor(count) + '+';
                    }
                    setTimeout(updateCount, 25);
                } else {
                    if (stat.getAttribute('data-val') === '99') {
                        stat.innerText = target + '%';
                    } else if (stat.getAttribute('data-val') === '24') {
                        stat.innerText = '24/7';
                    } else {
                        stat.innerText = target + '+';
                    }
                }
            };
            updateCount();
        });
    };

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !counted) {
                countUp();
                counted = true;
            }
        });
    }, { threshold: 0.5 });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    /* ==========================================================================
       7. CONTACT FORM SUBMISSION WITH EMAIL REDIRECT
       ========================================================================== */
    const contactForm = document.getElementById('contactForm');
    const formFeedback = document.getElementById('formFeedback');
    const mailShortcut = document.getElementById('mailShortcut');
    const targetEmail = 'ktysizi9@gmail.com';

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Collect form data
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subjectSelect = document.getElementById('subject');
            const subjectText = subjectSelect.options[subjectSelect.selectedIndex].text;
            const message = document.getElementById('message').value;

            // Simple validation check
            if (!name || !email || !subjectSelect.value || !message) {
                alert('Veuillez remplir tous les champs obligatoires.');
                return;
            }

            // Create Mailto Link
            const emailSubject = encodeURIComponent(`[GoTech Demande] - ${subjectText} - de ${name}`);
            const emailBody = encodeURIComponent(
                `Bonjour l'équipe GoTech,\n\n` +
                `Vous avez reçu une demande de projet depuis votre site web.\n\n` +
                `Détails du contact :\n` +
                `- Nom : ${name}\n` +
                `- E-mail : ${email}\n` +
                `- Service souhaité : ${subjectText}\n\n` +
                `Message :\n` +
                `"${message}"\n\n` +
                `---\n` +
                `Message envoyé depuis le formulaire de contact GoTech.`
            );

            const mailtoUrl = `mailto:${targetEmail}?subject=${emailSubject}&body=${emailBody}`;

            // Configure the shortcut button in the success screen
            if (mailShortcut) {
                mailShortcut.setAttribute('href', mailtoUrl);
            }

            // Animate submit button loading state
            const submitBtn = document.getElementById('submitBtn');
            const btnText = submitBtn.querySelector('.btn-text');
            const originalText = btnText.innerText;

            btnText.innerText = 'Envoi en cours...';
            submitBtn.style.pointerEvents = 'none';
            submitBtn.style.opacity = '0.7';

            setTimeout(() => {
                // Reset submit button state
                btnText.innerText = originalText;
                submitBtn.style.pointerEvents = 'auto';
                submitBtn.style.opacity = '1';

                // Display success overlay
                formFeedback.classList.remove('hidden');
                formFeedback.classList.add('visible');

                // Clear the form fields
                contactForm.reset();

                // Automatically trigger the mailto redirect in a safe window/tab redirection
                // This ensures the native email client opens with the pre-filled fields
                window.location.href = mailtoUrl;

            }, 1200);
        });
    }

    /* ==========================================================================
       8. POINTER-DRIVEN EFFECTS (cursor, spotlight, tilt, magnetic buttons)
       Only enabled for precise pointers (mouse/trackpad) that don't prefer
       reduced motion — skipped entirely on touch devices.
       ========================================================================== */
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;

    if (hasFinePointer && !prefersReducedMotion) {

        // --- Custom cursor ---
        const cursorDot = document.querySelector('.cursor-dot');
        const cursorOutline = document.querySelector('.cursor-outline');

        if (cursorDot && cursorOutline) {
            document.body.classList.add('custom-cursor-active');

            let outlineX = 0, outlineY = 0;

            window.addEventListener('mousemove', (e) => {
                cursorDot.style.left = e.clientX + 'px';
                cursorDot.style.top = e.clientY + 'px';
                outlineX = e.clientX;
                outlineY = e.clientY;
            });

            const animateOutline = () => {
                cursorOutline.style.left = outlineX + 'px';
                cursorOutline.style.top = outlineY + 'px';
                requestAnimationFrame(animateOutline);
            };
            requestAnimationFrame(animateOutline);

            const hoverTargets = document.querySelectorAll('a, button, .service-card, .project-card, .filter-btn, input, select, textarea');
            hoverTargets.forEach(el => {
                el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
                el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
            });
        }

        // --- Spotlight glare that follows the cursor on glass cards ---
        const spotlightCards = document.querySelectorAll('.spotlight-card');
        spotlightCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
                card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
            });
        });

        // --- 3D tilt on hero card, service cards & project cards ---
        const tiltElements = document.querySelectorAll('[data-tilt]');
        tiltElements.forEach(el => {
            const maxTilt = 8; // degrees

            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const px = (e.clientX - rect.left) / rect.width;
                const py = (e.clientY - rect.top) / rect.height;
                const rotateY = (px - 0.5) * maxTilt * 2;
                const rotateX = (0.5 - py) * maxTilt * 2;
                el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.015)`;
            });

            el.addEventListener('mouseleave', () => {
                el.style.transform = '';
            });
        });

        // --- Magnetic buttons ---
        const magneticEls = document.querySelectorAll('.hero-ctas .btn, #submitBtn');
        magneticEls.forEach(el => {
            const strength = 0.35;

            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = (e.clientX - rect.left - rect.width / 2) * strength;
                const y = (e.clientY - rect.top - rect.height / 2) * strength;
                el.style.transform = `translate(${x}px, ${y}px)`;
            });

            el.addEventListener('mouseleave', () => {
                el.style.transform = '';
            });
        });

        // --- Mesh background & hero shapes parallax on scroll ---
        // Parallax is applied to the wrapping containers (not the blobs/shapes
        // themselves) since those already have their own CSS drift keyframes.
        const bgMesh = document.querySelector('.bg-mesh');
        const heroBgShapes = document.querySelector('.hero-bg-shapes');

        window.addEventListener('scroll', () => {
            const y = window.scrollY;
            if (bgMesh) {
                bgMesh.style.transform = `translateY(${y * 0.08}px)`;
            }
            if (heroBgShapes) {
                heroBgShapes.style.transform = `translateY(${y * 0.15}px)`;
            }
        });
    }
});
