/* ========== DYNAMIC PARTICLES & LOGIC ========== */
document.addEventListener('DOMContentLoaded', () => {

    // 1. Create floating magic particles
    const container = document.getElementById('magic-container');
    function createParticles() {
        if (!container) return;
        for (let i = 0; i < 20; i++) {
            const p = document.createElement('div');
            p.classList.add('particle');
            p.style.left = Math.random() * 100 + 'vw';
            p.style.width = Math.random() * 5 + 2 + 'px';
            p.style.height = p.style.width;
            p.style.animationDuration = Math.random() * 10 + 10 + 's'; // Slower float
            p.style.animationDelay = Math.random() * 5 + 's';
            container.appendChild(p);
        }
    }
    createParticles();
});

// 2. Phase Navigation
window.nextPhase = function (phaseNum) {
    const current = document.querySelector('.phase.active');
    const next = document.getElementById('phase-' + phaseNum);

    if (current) {
        current.classList.remove('active');
        current.classList.add('exit');
    }

    if (next) {
        setTimeout(() => {
            next.classList.add('active');
            createBurst(window.innerWidth / 2, window.innerHeight / 2);
        }, 400); // 400ms delay for exit animation
    } else {
        console.error("Next phase not found:", phaseNum);
    }
}

// 3. Flip Card Logic
let flippedCount = 0;
window.flip = function (card) {
    if (!card.classList.contains('flipped')) {
        card.classList.add('flipped');
        flippedCount++;

        // Add subtle pop effect
        card.style.transform = "scale(1.1)";
        setTimeout(() => card.style.transform = "scale(1)", 200);

        // 5 cards total
        if (flippedCount >= 5) {
            const btn = document.getElementById('p7-btn');
            if (btn) {
                btn.style.opacity = '1';
                btn.style.pointerEvents = 'all';
                btn.classList.remove('hidden-btn');
            }
        }
    }
}

// 4. Confetti Explosion for Finale
window.confettiExplosion = function () {
    const duration = 4000;
    const end = Date.now() + duration;

    (function frame() {
        for (let i = 0; i < 4; i++) {
            createConfettiPiece();
        }

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());

    // Change button text
    const btn = document.querySelector('#phase-8 .btn-magic');
    if (btn) {
        btn.textContent = "Friends Forever! ✨";
        btn.style.background = "#2ed573"; /* Green success */
        btn.disabled = true;
    }
}

function createConfettiPiece() {
    const conf = document.createElement('div');
    conf.style.position = 'fixed';
    conf.style.width = Math.random() * 8 + 4 + 'px';
    conf.style.height = Math.random() * 8 + 4 + 'px';
    const colors = ['#ff4757', '#2ed573', '#70a1ff', '#ffa502', '#ff6b81'];
    conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    conf.style.left = Math.random() * 100 + 'vw';
    conf.style.top = '-10px';
    conf.style.zIndex = '9999';
    conf.style.borderRadius = '50%';

    document.body.appendChild(conf);

    const speed = Math.random() * 2 + 3;
    const angle = Math.random() * 360; // Rotation
    const drift = Math.random() * 200 - 100; // Left/Right drift

    const anim = conf.animate([
        { transform: `translate(0, 0) rotate(0deg)`, opacity: 1 },
        { transform: `translate(${drift}px, 105vh) rotate(${angle * 2}deg)`, opacity: 0 }
    ], {
        duration: speed * 1000,
        easing: 'linear'
    });

    anim.onfinish = () => conf.remove();
}

function createBurst(x, y) {
    // Creating a small burst of sparkle on phase change
    for (let i = 0; i < 10; i++) {
        const sparkle = document.createElement('div');
        sparkle.innerHTML = '✨';
        sparkle.style.position = 'fixed';
        sparkle.style.left = x + 'px';
        sparkle.style.top = y + 'px';
        sparkle.style.fontSize = '1.5rem';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '1000';
        document.body.appendChild(sparkle);

        const destX = (Math.random() - 0.5) * 150;
        const destY = (Math.random() - 0.5) * 150;

        const anim = sparkle.animate([
            { transform: 'translate(0,0) scale(1)', opacity: 1 },
            { transform: `translate(${destX}px, ${destY}px) scale(0)`, opacity: 0 }
        ], {
            duration: 900,
            easing: 'ease-out'
        });

        anim.onfinish = () => sparkle.remove();
    }
}
