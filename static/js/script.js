// Enhanced interactions for AttendX
document.addEventListener('DOMContentLoaded', () => {
    // Scroll Reveal for Feature Cards and Flow Steps
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply reveal styles to elements
    const revealElements = document.querySelectorAll('.feature-card, .flow-step');
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(40px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)';
        revealObserver.observe(el);
    });

    // Handle CSS for revealed state
    const styleTag = document.createElement('style');
    styleTag.textContent = `
        .revealed {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(styleTag);

    console.log('SnapClass Premium Landing Page Active');

    // ATTENDX - WATER TOUCH CURSOR EFFECT
    const hero = document.querySelector('.hero');

    if (hero && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {

        // Creating water effect layer
        const rippleLayer = document.createElement('div');
        rippleLayer.className = 'water-ripple-layer';

        hero.prepend(rippleLayer);

        let lastRippleTime = 0;

        // Create ripple
        function createWaterRipple(x, y, isClick = false) {

            const ripple = document.createElement('span');

            ripple.className = 'water-ripple';

            if (isClick) {
                ripple.classList.add('click-ripple');
            }

            // Position relative to hero
            ripple.style.left = `${x}px`;
            ripple.style.top = `${y}px`;

            // Add ripple
            rippleLayer.appendChild(ripple);

            // Remove after animation
            ripple.addEventListener('animationend', () => {
                ripple.remove();
            }, { once: true });
        }

        // Mouse movement effect
        hero.addEventListener('pointermove', (event) => {

            // Only apply to mouse and pen
            if (event.pointerType === 'touch') return;

            const now = performance.now();

            // Limit ripple creation for smooth performance
            if (now - lastRippleTime < 85) return;

            lastRippleTime = now;

            const rect = hero.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            createWaterRipple(x, y);

        });

        // Bigger ripple on click
        hero.addEventListener('click', (event) => {

            const rect = hero.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            createWaterRipple(x, y, true);

        });

    }

// ATTENDX - INTERACTIVE AI PAGE SCAN

const cameraButton = document.querySelector('.camera-trigger');

if (
    cameraButton &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
) {
    let isScanning = false;

    cameraButton.addEventListener('click', () => {

        // Prevent repeated clicks during scanning
        if (isScanning) return;

        isScanning = true;

        // Activate camera shutter animation
        cameraButton.classList.add('is-capturing');

        // Calculate remaining page height from current scroll
        const scanHeight = Math.max(
            document.documentElement.scrollHeight - window.scrollY,
            window.innerHeight
        );

        // Create page scanning overlay
        const overlay = document.createElement('div');
        overlay.className = 'page-scan-overlay';

        overlay.style.top = `${window.scrollY}px`;
        overlay.style.setProperty('--scan-height', `${scanHeight}px`);
        overlay.style.setProperty(
            '--scan-distance',
            `${scanHeight - 3}px`
        );

        // Create scanning beam
        const beam = document.createElement('div');
        beam.className = 'page-scan-beam';

        overlay.appendChild(beam);
        document.body.appendChild(overlay);

        // Camera flash
        const flash = document.createElement('div');
        flash.className = 'page-capture-flash';
        document.body.appendChild(flash);

        // Clean up after scan finishes
        setTimeout(() => {
            overlay.remove();
            flash.remove();

            cameraButton.classList.remove('is-capturing');

            isScanning = false;

        }, 2700);

    });
}

// ATTENDX - SIMULATED VOICE RECORDING

const voiceButton = document.querySelector('.voice-trigger');

if (voiceButton) {

    let recordingTimer = null;

    voiceButton.addEventListener('click', () => {

        // Stop if already recording
        if (voiceButton.classList.contains('is-recording')) {
            return;
        }

        // Activate recording animation
        voiceButton.classList.add('is-recording');

        voiceButton.setAttribute('aria-pressed', 'true');

        voiceButton.setAttribute(
            'aria-label',
            'Simulated voice recording in progress'
        );

        // Simulate a five-second recording
        recordingTimer = setTimeout(() => {

            // Stop recording animation
            voiceButton.classList.remove('is-recording');

            voiceButton.setAttribute('aria-pressed', 'false');

            voiceButton.setAttribute(
                'aria-label',
                'Start simulated voice recording'
            );

            recordingTimer = null;

        }, 5000);

    });

}

const qrButton = document.querySelector('.qr-trigger');

if (qrButton) {
    qrButton.addEventListener('click', () => {
        if (qrButton.classList.contains('generating')) return;

        qrButton.classList.add('generating');

        setTimeout(() => {
            qrButton.classList.remove('generating');
        }, 1200);
    });
}
/*NINJA BLADE LOADING ANIMATION*/

const pageLoader = document.getElementById('page-loader');
const ninjaBlade = document.getElementById('ninja-blade');

if (pageLoader && ninjaBlade) {

    const launchBlade = () => {
        ninjaBlade.classList.add('throw');

        setTimeout(() => {
            pageLoader.classList.add('loader-hidden');

            setTimeout(() => {
                pageLoader.remove();
            }, 350);

        }, 650);
    };

    if (document.readyState === 'complete') {
        setTimeout(launchBlade, 300);
    } else {
        window.addEventListener('load', () => {
            setTimeout(launchBlade, 300);
        }, { once: true });
    }
}
});