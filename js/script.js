document.addEventListener('DOMContentLoaded', () => {
    // Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger);

    const btnOpen = document.getElementById('btn-open');
    const musicControl = document.getElementById('music-control');
    const bgMusic = document.getElementById('bg-music');
    const musicToggle = document.getElementById('music-toggle');
    const cursor = document.getElementById('custom-cursor');
    const trailContainer = document.getElementById('heart-trail-container');

    // 1. Custom Cursor & Heart Trail
    document.addEventListener('mousemove', (e) => {
        gsap.to(cursor, {
            x: e.clientX,
            y: e.clientY,
            duration: 0.1
        });

        if (Math.random() > 0.85) {
            createHeart(e.clientX, e.clientY);
        }
    });

    function createHeart(x, y) {
        const heart = document.createElement('div');
        heart.className = 'heart-particle';
        heart.innerHTML = '❤️';
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        heart.style.position = 'fixed';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '9998';
        heart.style.fontSize = (Math.random() * 10 + 10) + 'px';
        trailContainer.appendChild(heart);

        gsap.to(heart, {
            y: y - 100 - Math.random() * 100,
            x: x + (Math.random() - 0.5) * 100,
            opacity: 0,
            duration: 2,
            ease: "power1.out",
            onComplete: () => heart.remove()
        });
    }

    // 2. Music & Content Reveal
    let isPlaying = false;
    btnOpen.addEventListener('click', () => {
        // Start Music
        bgMusic.play().then(() => {
            isPlaying = true;
            musicControl.classList.remove('hidden');
        }).catch(e => {
            console.warn("Audio play blocked by browser. User interaction required.", e);
            // Even if music is blocked, reveal the content
            isPlaying = false;
            musicControl.classList.remove('hidden');
        });

        // Add class to body to reveal main content and hide letter
        document.body.classList.add('content-visible');

        // Scroll to top of intro
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Refresh triggers after transition
        setTimeout(() => {
            ScrollTrigger.refresh();
        }, 1200);
    });

    musicToggle.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            musicToggle.querySelector('.icon').innerText = '🔇';
        } else {
            bgMusic.play();
            musicToggle.querySelector('.icon').innerText = '🎵';
        }
        isPlaying = !isPlaying;
    });

    // 3. Falling Hearts (Continuous Atmosphere)
    function spawnFallingHeart() {
        const x = Math.random() * window.innerWidth;
        const heart = document.createElement('div');
        heart.className = 'heart-particle';
        heart.innerHTML = Math.random() > 0.5 ? '❤️' : '💖';
        heart.style.left = x + 'px';
        heart.style.top = '-50px';
        heart.style.opacity = Math.random() * 0.5 + 0.2;
        document.body.appendChild(heart);

        gsap.to(heart, {
            y: window.innerHeight + 50,
            x: x + (Math.random() - 0.5) * 200,
            rotation: Math.random() * 360,
            duration: Math.random() * 5 + 5,
            ease: "none",
            onComplete: () => heart.remove()
        });
    }

    setInterval(spawnFallingHeart, 1500);

    // 4. Reveal Animations (IntersectionObserver)
    const observerOptions = {
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reason-card, .fade-in, .polaroid').forEach(el => {
        observer.observe(el);
    });

    // 5. Initial Hero Animation
    gsap.from(".letter-envelope", {
        scale: 0.8,
        opacity: 0,
        y: 50,
        duration: 1.5,
        ease: "power3.out"
    });
});
