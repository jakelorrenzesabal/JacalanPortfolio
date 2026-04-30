document.addEventListener('DOMContentLoaded', () => {
    // Scroll Reveal Animation using Intersection Observer
    const revealElements = document.querySelectorAll('.reveal');

    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -20px 0px"
    };

    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Stop observing once revealed
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    // Magical Butterfly Cursor Trail
    const trails = [];
    const trailCount = 12; // Adjusted for butterflies
    
    // SVG Butterfly Definition
    const butterflySVG = `
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter: drop-shadow(0px 0px 6px rgba(255, 105, 180, 0.8));">
            <path d="M12 2.5C12 2.5 10.5 5.5 8 5.5C5.5 5.5 2 3.5 2 3.5C2 3.5 3 7 4 9.5C5 12 8 12.5 8 12.5C8 12.5 5 13 4 15.5C3 18 2 21.5 2 21.5C2 21.5 5.5 19.5 8 19.5C10.5 19.5 12 22.5 12 22.5C12 22.5 13.5 19.5 16 19.5C18.5 19.5 22 21.5 22 21.5C22 21.5 21 18 20 15.5C19 13 16 12.5 16 12.5C16 12.5 19 12 20 9.5C21 7 22 3.5 22 3.5C22 3.5 18.5 5.5 16 5.5C13.5 5.5 12 2.5 12 2.5Z" fill="url(#butterflyGrad)"/>
            <defs>
              <linearGradient id="butterflyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style="stop-color:#ffb6c1;stop-opacity:1" />
                <stop offset="100%" style="stop-color:#ff1493;stop-opacity:1" />
              </linearGradient>
            </defs>
        </svg>
    `;

    // Initialize butterfly trail elements
    for (let i = 0; i < trailCount; i++) {
        const dot = document.createElement('div');
        dot.className = 'cursor-trail';
        dot.innerHTML = butterflySVG;
        document.body.appendChild(dot);
        trails.push({ el: dot, x: 0, y: 0, rotation: 0 });
    }

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateTrails() {
        let x = mouseX;
        let y = mouseY;

        trails.forEach((dot, index) => {
            // Move dot towards the previous dot (or mouse for the first one)
            const dx = x - dot.x;
            const dy = y - dot.y;
            
            // Adding a little floating/fluttering math
            const flutterX = Math.sin(Date.now() / 200 + index) * 2;
            const flutterY = Math.cos(Date.now() / 200 + index) * 2;
            
            dot.x += dx * 0.35 + flutterX;
            dot.y += dy * 0.35 + flutterY;
            
            dot.el.style.left = dot.x + 'px';
            dot.el.style.top = dot.y + 'px';

            // Calculate rotation based on movement direction
            if(Math.abs(dx) > 1 || Math.abs(dy) > 1) {
                dot.rotation = Math.atan2(dy, dx) * 180 / Math.PI + 90; // +90 to face "up" relative to path
            }

            // Scale down and fade out towards the tail end
            const scale = (trailCount - index) / trailCount;
            dot.el.style.transform = `translate(-50%, -50%) scale(${scale}) rotate(${dot.rotation}deg)`;
            dot.el.style.opacity = scale * 0.9;
            
            x = dot.x;
            y = dot.y;
        });

        requestAnimationFrame(animateTrails);
    }
    
    animateTrails();
});