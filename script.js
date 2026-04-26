document.addEventListener('DOMContentLoaded', () => {
    // 1. Fade-in on load
    document.body.classList.remove('fade-out');

    // 2. Cursor interaction tracking
    const cursorGlow = document.createElement('div');
    cursorGlow.classList.add('cursor-glow');
    document.body.appendChild(cursorGlow);

    let currentX = window.innerWidth / 2;
    let currentY = window.innerHeight / 2;

    document.addEventListener('mousemove', (e) => {
        // Update glow position
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;

        // Update CSS variables for radial gradient background
        const xPercent = (e.clientX / window.innerWidth) * 100;
        const yPercent = (e.clientY / window.innerHeight) * 100;
        document.documentElement.style.setProperty('--cursor-x', `${xPercent}%`);
        document.documentElement.style.setProperty('--cursor-y', `${yPercent}%`);

        // Interactive asymmetry for specific elements (like cards)
        const interactives = document.querySelectorAll('.interactive-element');
        interactives.forEach(el => {
            const rect = el.getBoundingClientRect();
            const elCenterX = rect.left + rect.width / 2;
            const elCenterY = rect.top + rect.height / 2;
            
            // Calculate distance between cursor and element center
            const deltaX = (e.clientX - elCenterX);
            const deltaY = (e.clientY - elCenterY);
            
            // Apply a slight tilt based on distance
            const maxTilt = 4; // degrees
            const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
            
            if (distance < 400) {
                const tiltX = (deltaY / 400) * maxTilt * -1;
                const tiltY = (deltaX / 400) * maxTilt;
                el.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(${el.dataset.offset || 0}px)`;
            } else {
                el.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(${el.dataset.offset || 0}px)`;
            }

            // Also update local mouse coordinates for CSS hover effect on cards
            el.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
            el.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
        });
    });

    // Handle initial static asymmetry offset for layout
    const interactives = document.querySelectorAll('.interactive-element');
    interactives.forEach((el, index) => {
        if (el.classList.contains('card')) {
            // Give every second card an initial offset
            if (index % 2 !== 0 && window.innerWidth > 768) {
                el.dataset.offset = 15;
                el.style.transform = `translateY(15px)`;
            }
        }
    });

    // 3. Page transition handling
    const links = document.querySelectorAll('a');
    links.forEach(link => {
        // Only target internal links
        if (link.hostname === window.location.hostname && !link.hash && link.target !== '_blank') {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = link.href;
                document.body.classList.add('fade-out');
                setTimeout(() => {
                    window.location.href = target;
                }, 400); // Wait for transition
            });
        }
    });

    // 4. Set active nav link
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('active');
        }
    });

    // 5. Typewriter effect for roles
    const roleTextElement = document.getElementById('roleText');
    if (roleTextElement) {
        const roles = [
            "Software Development",
            "Web Developer",
            "Python Developer",
            "AI/ML Enthusiast"
        ];
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function typeRole() {
            const currentRole = roles[roleIndex];
            
            if (isDeleting) {
                roleTextElement.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
            } else {
                roleTextElement.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeSpeed = isDeleting ? 40 : 100;

            if (!isDeleting && charIndex === currentRole.length) {
                typeSpeed = 2000; // Pause at the end
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                typeSpeed = 400; // Pause before typing the next one
            }

            setTimeout(typeRole, typeSpeed);
        }

        setTimeout(typeRole, 500); // Start the typing effect
    }

    // 6. Theme Toggle Logic
    const navLinksContainer = document.querySelector('.nav-links');
    if (navLinksContainer) {
        const themeToggleBtn = document.createElement('button');
        themeToggleBtn.className = 'theme-toggle interactive-element';
        themeToggleBtn.style.padding = '0';
        themeToggleBtn.style.border = 'none';
        themeToggleBtn.style.background = 'transparent';
        themeToggleBtn.style.fontSize = '1.2rem';
        themeToggleBtn.style.cursor = 'pointer';
        themeToggleBtn.style.marginLeft = '1rem';
        themeToggleBtn.style.display = 'flex';
        themeToggleBtn.style.alignItems = 'center';
        
        // Check local storage for theme
        const currentTheme = localStorage.getItem('theme') || 'dark';
        if (currentTheme === 'light') {
            document.documentElement.setAttribute('data-theme', 'light');
            themeToggleBtn.innerHTML = '🌙';
        } else {
            themeToggleBtn.innerHTML = '🌞';
        }

        navLinksContainer.appendChild(themeToggleBtn);

        themeToggleBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const theme = document.documentElement.getAttribute('data-theme');
            if (theme === 'light') {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('theme', 'dark');
                themeToggleBtn.innerHTML = '🌞';
            } else {
                document.documentElement.setAttribute('data-theme', 'light');
                localStorage.setItem('theme', 'light');
                themeToggleBtn.innerHTML = '🌙';
            }
        });
    }
});
